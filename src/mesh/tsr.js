// Full 3D from one photo with TripoSR (Tripo AI + Stability AI, MIT): an image encoder turns the
// cut-out photo into a "triplane" (three 64×64 feature planes), and a tiny decoder turns the
// features at any 3D point into density + colour. The mesh is the surface where the density
// crosses a threshold, found on a grid (coarse first, then only near the surface).
// This file is the plain-JS half (no AI runtime): image preparation, triplane sampling, surface
// extraction and clean-up. The networks run in the AI worker.

export const TSR_SIZE = 512;
export const TSR_RADIUS = 0.87;
export const TSR_THRESHOLD = 25;

/**
 * The photo as the encoder wants it: the subject cut out, cropped to a square, framed at 0.85 of
 * the frame, composited onto mid grey, 512×512, RGB 0..1 planar (`input`). Also returns the crop
 * (to find a 512-pixel back in the photo) and the subject's coverage of each 512-pixel (`cover`).
 * @param {ImageData} img @param {{width,height,data:Float32Array}} mask (same size as img)
 */
export function prepareTsrImage(img, mask) {
  const W = img.width, H = img.height, S = TSR_SIZE;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (mask.data[y * W + x] >= 0.5) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) throw new Error('No subject found in the photo (empty cut-out).');
  const side = Math.max(x1 - x0 + 1, y1 - y0 + 1) / 0.85; // the subject fills 85% of the frame
  const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2;
  const out = new Float32Array(3 * S * S), cover = new Float32Array(S * S);
  // area-average resample (the photo is usually bigger than 512 in the crop): a few samples per pixel
  const ss = Math.max(1, Math.min(4, Math.ceil(side / S)));
  for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) {
    let r = 0, g = 0, b = 0, al = 0;
    for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
      const px = cx + ((u + (sx + 0.5) / ss) / S - 0.5) * side, py = cy + ((v + (sy + 0.5) / ss) / S - 0.5) * side;
      const xi = Math.floor(px), yi = Math.floor(py);
      let a = 0, cr = 0.5, cg = 0.5, cb = 0.5;
      if (xi >= 0 && yi >= 0 && xi < W && yi < H) {
        const i = yi * W + xi;
        a = Math.min(1, Math.max(0, mask.data[i]));
        cr = img.data[4 * i] / 255; cg = img.data[4 * i + 1] / 255; cb = img.data[4 * i + 2] / 255;
      }
      al += a;
      r += cr * a + 0.5 * (1 - a); g += cg * a + 0.5 * (1 - a); b += cb * a + 0.5 * (1 - a);
    }
    const n = ss * ss, k = v * S + u;
    out[k] = r / n; out[S * S + k] = g / n; out[2 * S * S + k] = b / n;
    cover[k] = al / n;
  }
  return { input: out, crop: { cx, cy, side }, cover };
}

/**
 * Triplane features (120 per point) for points in [-R, R]³: bilinear on the (x,y), (x,z) and (y,z)
 * planes, as torch grid_sample(align_corners=false, padding zeros).
 * @param {Float32Array} tp triplane [3, 40, 64, 64] @param {Float32Array} pts xyz… @returns {Float32Array} [N,120]
 */
export function triplaneFeatures(tp, pts, out = null) {
  const C = 40, P = 64, N = pts.length / 3, F = new Float32Array(out ? 0 : N * 120);
  const dst = out || F;
  const pairs = [[0, 1], [0, 2], [1, 2]];
  for (let n = 0; n < N; n++) {
    for (let pl = 0; pl < 3; pl++) {
      const [a, b] = pairs[pl];
      // grid x → width (last axis), grid y → height
      const gx = pts[3 * n + a] / TSR_RADIUS, gy = pts[3 * n + b] / TSR_RADIUS;
      const fx = ((gx + 1) * P - 1) / 2, fy = ((gy + 1) * P - 1) / 2;
      const ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
      const base = pl * C * P * P, o = n * 120 + pl * C;
      const w00 = (1 - tx) * (1 - ty), w10 = tx * (1 - ty), w01 = (1 - tx) * ty, w11 = tx * ty;
      const in0x = ix >= 0 && ix < P, in1x = ix + 1 >= 0 && ix + 1 < P, in0y = iy >= 0 && iy < P, in1y = iy + 1 >= 0 && iy + 1 < P;
      for (let c = 0; c < C; c++) {
        const cb = base + c * P * P;
        let v = 0;
        if (in0y) { const r = cb + iy * P; if (in0x) v += w00 * tp[r + ix]; if (in1x) v += w10 * tp[r + ix + 1]; }
        if (in1y) { const r = cb + (iy + 1) * P; if (in0x) v += w01 * tp[r + ix]; if (in1x) v += w11 * tp[r + ix + 1]; }
        dst[o + c] = v;
      }
    }
  }
  return dst;
}

/**
 * Density on an n³ grid over [-R, R]³, evaluated coarse-to-fine: a coarse grid finds where the
 * surface is, and only the fine cells near it are decoded (5–10× fewer points than the full grid).
 * @param {(pts: Float32Array) => Promise<{density: Float32Array}>} decode density at points (xyz…)
 */
export async function densityGrid(decode, n, onProgress, { radius = TSR_RADIUS, level = TSR_THRESHOLD, batch = 65536 } = {}) {
  const R = radius, step = (2 * R) / (n - 1), at = (i) => -R + i * step;
  const grid = new Float32Array(n * n * n).fill(NaN);
  const idx = (i, j, k) => (i * n + j) * n + k;
  const BATCH = batch;
  const run = async (list) => {
    for (let s = 0; s < list.length; s += BATCH) {
      const part = list.subarray(s, Math.min(list.length, s + BATCH));
      const pts = new Float32Array(part.length * 3);
      for (let q = 0; q < part.length; q++) {
        const g = part[q], k = g % n, j = ((g - k) / n) % n, i = (g - k - j * n) / (n * n);
        pts[3 * q] = at(i); pts[3 * q + 1] = at(j); pts[3 * q + 2] = at(k);
      }
      const { density } = await decode(pts);
      for (let q = 0; q < part.length; q++) grid[part[q]] = density[q];
      onProgress?.(s / list.length);
    }
  };
  // coarse pass: every c-th point
  const c = 4;
  const coarse = [];
  for (let i = 0; i < n; i += c) for (let j = 0; j < n; j += c) for (let k = 0; k < n; k += c) coarse.push(idx(i, j, k));
  await run(Uint32Array.from(coarse));
  // fine pass: points in coarse cells (and their neighbours) whose corners straddle the threshold
  const nc = Math.floor((n - 1) / c) + 1;
  const cval = (a, b, d) => grid[idx(Math.min(n - 1, a * c), Math.min(n - 1, b * c), Math.min(n - 1, d * c))];
  const mark = new Uint8Array(nc * nc * nc);
  for (let a = 0; a < nc - 1; a++) for (let b = 0; b < nc - 1; b++) for (let d = 0; d < nc - 1; d++) {
    let lo = false, hi = false;
    for (let q = 0; q < 8; q++) { const v = cval(a + (q & 1), b + ((q >> 1) & 1), d + ((q >> 2) & 1)); if (v > level) hi = true; else lo = true; }
    if (lo && hi) for (let da = -1; da <= 1; da++) for (let db = -1; db <= 1; db++) for (let dd = -1; dd <= 1; dd++) {
      const A = a + da, B = b + db, D = d + dd;
      if (A >= 0 && B >= 0 && D >= 0 && A < nc && B < nc && D < nc) mark[(A * nc + B) * nc + D] = 1;
    }
  }
  const fine = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    const g = idx(i, j, k);
    if (!Number.isNaN(grid[g])) continue;
    const a = Math.min(nc - 1, Math.floor(i / c)), b = Math.min(nc - 1, Math.floor(j / c)), d = Math.min(nc - 1, Math.floor(k / c));
    if (mark[(a * nc + b) * nc + d]) fine.push(g);
  }
  await run(Uint32Array.from(fine));
  // the rest: fill from the coarse cell's corners (well inside or well outside, the sign is all that matters)
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    const g = idx(i, j, k);
    if (!Number.isNaN(grid[g])) continue;
    const a = Math.min(nc - 2, Math.floor(i / c)), b = Math.min(nc - 2, Math.floor(j / c)), d = Math.min(nc - 2, Math.floor(k / c));
    grid[g] = cval(a, b, d);
  }
  return { grid, n, step };
}

/**
 * Closed surface where the field crosses `level` (inside: field > level), by surface nets: one
 * vertex per cell the surface passes through (at the mean of its edge crossings), one quad per
 * grid edge it crosses. Outside the grid counts as empty, so the surface is always closed.
 * Positions are in grid units scaled by `step` and offset by `origin`.
 */
export function surfaceNets(grid, n, level, step, origin) {
  // the grid's own border layer counts as outside too, so every crossing edge lies inside the loops below
  const val = (i, j, k) => (i <= 0 || j <= 0 || k <= 0 || i >= n - 1 || j >= n - 1 || k >= n - 1 ? -1e9 : grid[(i * n + j) * n + k] - level);
  // cells span (i..i+1) over i = -1..n-1 (padded by one so the outer layer closes)
  const m = n + 1, cellId = (i, j, k) => ((i + 1) * m + (j + 1)) * m + (k + 1);
  const vmap = new Int32Array(m * m * m).fill(-1);
  const pos = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cv = new Float64Array(8);
  for (let i = -1; i < n; i++) for (let j = -1; j < n; j++) for (let k = -1; k < n; k++) {
    let mask = 0;
    for (let q = 0; q < 8; q++) { cv[q] = val(i + (q & 1), j + ((q >> 1) & 1), k + ((q >> 2) & 1)); if (cv[q] > 0) mask |= 1 << q; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, cnt = 0;
    for (const [a, b] of E) {
      if ((cv[a] > 0) === (cv[b] > 0)) continue;
      const t = cv[a] / (cv[a] - cv[b]);
      sx += (a & 1) + t * ((b & 1) - (a & 1)); sy += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); sz += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1));
      cnt++;
    }
    vmap[cellId(i, j, k)] = pos.length / 3;
    pos.push(origin + (i + sx / cnt) * step, origin + (j + sy / cnt) * step, origin + (k + sz / cnt) * step);
  }
  const idx = [];
  const quad = (a, b, c, d, flip) => { if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  // each grid edge with a sign change: the four cells around it
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
    const v0 = val(i, j, k) > 0;
    { // x edge (i,j,k)-(i+1,j,k)
      const v1 = val(i + 1, j, k) > 0;
      if (v0 !== v1) quad(vmap[cellId(i, j - 1, k - 1)], vmap[cellId(i, j, k - 1)], vmap[cellId(i, j, k)], vmap[cellId(i, j - 1, k)], v1);
    }
    { const v1 = val(i, j + 1, k) > 0; // y edge
      if (v0 !== v1) quad(vmap[cellId(i - 1, j, k - 1)], vmap[cellId(i - 1, j, k)], vmap[cellId(i, j, k)], vmap[cellId(i, j, k - 1)], v1); }
    { const v1 = val(i, j, k + 1) > 0; // z edge
      if (v0 !== v1) quad(vmap[cellId(i - 1, j - 1, k)], vmap[cellId(i, j - 1, k)], vmap[cellId(i, j, k)], vmap[cellId(i - 1, j, k)], v1); }
  }
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx) };
}

/** keep only the biggest connected pieces (drops floating specks the network leaves around) */
export function keepMainBodies(positions, indices, minShare = 0.08) {
  const nv = positions.length / 3, parent = new Int32Array(nv).map((_, i) => i);
  const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  for (let t = 0; t < indices.length; t += 3) { const a = find(indices[t]), b = find(indices[t + 1]), c = find(indices[t + 2]); parent[b] = a; parent[find(c)] = a; }
  const cnt = new Map();
  for (let t = 0; t < indices.length; t += 3) { const r = find(indices[t]); cnt.set(r, (cnt.get(r) || 0) + 1); }
  const big = Math.max(...cnt.values());
  const keep = new Set([...cnt].filter(([, c]) => c >= big * minShare).map(([r]) => r));
  const remap = new Int32Array(nv).fill(-1), P = [], I = [];
  for (let t = 0; t < indices.length; t += 3) {
    if (!keep.has(find(indices[t]))) continue;
    for (let q = 0; q < 3; q++) {
      const v = indices[t + q];
      if (remap[v] < 0) { remap[v] = P.length / 3; P.push(positions[3 * v], positions[3 * v + 1], positions[3 * v + 2]); }
      I.push(remap[v]);
    }
  }
  return { positions: new Float32Array(P), indices: new Uint32Array(I) };
}

/** Taubin smoothing (shrink-free): takes off the grid's stair-steps without melting detail */
export function smoothMesh(positions, indices, iters = 6) {
  const nv = positions.length / 3, nb = Array.from({ length: nv }, () => new Set());
  for (let t = 0; t < indices.length; t += 3) for (let q = 0; q < 3; q++) { const a = indices[t + q], b = indices[t + (q + 1) % 3]; nb[a].add(b); nb[b].add(a); }
  const P = Float32Array.from(positions), tmp = new Float32Array(P.length);
  const pass = (lam) => {
    for (let v = 0; v < nv; v++) {
      const s = nb[v]; if (!s.size) { tmp[3 * v] = P[3 * v]; tmp[3 * v + 1] = P[3 * v + 1]; tmp[3 * v + 2] = P[3 * v + 2]; continue; }
      let x = 0, y = 0, z = 0; for (const u of s) { x += P[3 * u]; y += P[3 * u + 1]; z += P[3 * u + 2]; }
      x /= s.size; y /= s.size; z /= s.size;
      tmp[3 * v] = P[3 * v] + lam * (x - P[3 * v]); tmp[3 * v + 1] = P[3 * v + 1] + lam * (y - P[3 * v + 1]); tmp[3 * v + 2] = P[3 * v + 2] + lam * (z - P[3 * v + 2]);
    }
    P.set(tmp);
  };
  for (let i = 0; i < iters; i++) { pass(0.5); pass(-0.53); }
  return P;
}

/** separable [1 2 1] blur of the log density (the decoder's raw output scale), `passes` times */
export function smoothDensity(grid, n, passes = 1, linear = false) {
  const g = new Float32Array(grid.length);
  for (let i = 0; i < g.length; i++) g[i] = linear ? grid[i] : Math.log(Math.max(1e-6, grid[i]));
  const t = new Float32Array(g.length);
  const strides = [n * n, n, 1];
  for (let p = 0; p < passes; p++) for (const s of strides) {
    for (let i = 0; i < g.length; i++) {
      const c = Math.floor(i / s) % n;
      const a = c > 0 ? g[i - s] : g[i], b = c < n - 1 ? g[i + s] : g[i];
      t[i] = 0.25 * a + 0.5 * g[i] + 0.25 * b;
    }
    g.set(t);
  }
  if (!linear) for (let i = 0; i < g.length; i++) g[i] = Math.exp(g[i]);
  return g;
}

/**
 * The whole reconstruction after the encoder: density grid → smooth closed surface → colours.
 * Output in the app's frame (millimetres, Z up, the photo's camera looking along +Y at the front,
 * the photo's right = +X), scaled so the largest side is `sizeMm`.
 * With `photo` ({img: ImageData, crop, cover} from prepareTsrImage), the sides the camera saw get
 * the photo itself (sharp), the rest the network's colours matched to the photo's.
 * @param {(pts: Float32Array) => Promise<{density: Float32Array, color: Float32Array}>} decode
 */
export async function tsrMesh(decode, { resolution = 160, smooth = 1, sizeMm = 100, photo = null, onProgress } = {}) {
  const g = await densityGrid(decode, resolution, (f) => onProgress?.(0.9 * f));
  const field = smooth > 0 ? smoothDensity(g.grid, resolution, smooth) : g.grid;
  let m = surfaceNets(field, resolution, TSR_THRESHOLD, g.step, -TSR_RADIUS);
  if (!m.indices.length) throw new Error('The AI found no solid object in the photo.');
  m = keepMainBodies(m.positions, m.indices);
  const P = smoothMesh(m.positions, m.indices, 4);
  const { color } = await decode(P);
  onProgress?.(1);
  return finishMesh(P, m.indices, color, photo, sizeMm);
}

/**
 * Shared by both 3D AIs: a closed mesh in TripoSR's frame (camera on +X, Z up, the photo's right =
 * +Y; about ±0.5 units) → photo colours, the app's frame, stood on its base, scaled to `sizeMm`.
 */
export function finishMesh(P, I, color, photo, sizeMm) {
  const colors = photo ? projectPhoto(P, I, color, photo) : Float32Array.from(color);
  // TripoSR's frame: the camera looks from +x, z up, the photo's right is +y.
  // App frame: front faces −Y (camera at −Y), z up, photo's right = +X.  (x, y, z) → (y, −x, z)
  let mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  const out = new Float32Array(P.length);
  for (let v = 0; v < P.length; v += 3) {
    out[v] = P[v + 1]; out[v + 1] = -P[v]; out[v + 2] = P[v + 2];
    for (let q = 0; q < 3; q++) { mn[q] = Math.min(mn[q], out[v + q]); mx[q] = Math.max(mx[q], out[v + q]); }
  }
  // photos taken from above give a tilted object (the model works in the camera's frame): stand
  // it on its flat bottom if it has one
  const tilt = levelTilt(out, I);
  if (tilt) {
    const c = Math.cos(tilt), sn = Math.sin(tilt);
    mn = [Infinity, Infinity, Infinity]; mx = [-Infinity, -Infinity, -Infinity];
    for (let v = 0; v < out.length; v += 3) {
      const y = out[v + 1], z = out[v + 2];
      out[v + 1] = c * y - sn * z; out[v + 2] = sn * y + c * z;
      for (let q = 0; q < 3; q++) { mn[q] = Math.min(mn[q], out[v + q]); mx[q] = Math.max(mx[q], out[v + q]); }
    }
  }
  const s = sizeMm / Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]);
  for (let v = 0; v < out.length; v += 3) {
    out[v] = (out[v] - (mn[0] + mx[0]) / 2) * s; out[v + 1] = (out[v + 1] - (mn[1] + mx[1]) / 2) * s; out[v + 2] = (out[v + 2] - mn[2]) * s;
  }
  return { positions: out, indices: I, colors, tilt };
}

/**
 * The forward/back tilt (about X, radians) that puts the biggest flat face at the bottom, within
 * the range a photo's camera height gives (looking down up to ~55°, up to ~15°). 0 when no tilt
 * gives a real flat base (round things), or when level is already about as good.
 */
export function levelTilt(P, I) {
  const nT = I.length / 3, nrm = new Float32Array(nT * 3), area = new Float32Array(nT), cen = new Float32Array(nT * 3);
  let total = 0, ext = 0;
  for (let t = 0; t < nT; t++) {
    const a = I[3 * t] * 3, b = I[3 * t + 1] * 3, c = I[3 * t + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, ny, nz);
    if (l < 1e-12) continue;
    nrm[3 * t] = nx / l; nrm[3 * t + 1] = ny / l; nrm[3 * t + 2] = nz / l; area[t] = l / 2; total += l / 2;
    for (let q = 0; q < 3; q++) cen[3 * t + q] = (P[a + q] + P[b + q] + P[c + q]) / 3;
  }
  for (let q = 0; q < 3; q++) { let lo = Infinity, hi = -Infinity; for (let v = q; v < P.length; v += 3) { lo = Math.min(lo, P[v]); hi = Math.max(hi, P[v]); } ext = Math.max(ext, hi - lo); }
  // base area for a tilt: faces pointing down (within ~10°) that lie at the very bottom
  const baseArea = (th) => {
    const c = Math.cos(th), s = Math.sin(th);
    // "down" after rotating by th about X is (0, -sin th, -cos th) in the mesh's own frame
    const dy = -s, dz = -c;
    let lo = Infinity;
    for (let t = 0; t < nT; t++) lo = Math.min(lo, -(cen[3 * t + 1] * dy + cen[3 * t + 2] * dz));
    let a = 0;
    for (let t = 0; t < nT; t++) {
      if (nrm[3 * t + 1] * dy + nrm[3 * t + 2] * dz < 0.985) continue;
      if (-(cen[3 * t + 1] * dy + cen[3 * t + 2] * dz) - lo > 0.02 * ext) continue;
      a += area[t];
    }
    return a;
  };
  let best = 0, bestA = baseArea(0);
  for (let d = -55; d <= 15; d += 2.5) { const th = (d * Math.PI) / 180, a = baseArea(th); if (a > bestA * 1.25) { best = th; bestA = a; } }
  if (bestA < 0.02 * total) return 0;
  // refine around the best
  for (let d = -2; d <= 2; d += 0.5) { const th = best + (d * Math.PI) / 180, a = baseArea(th); if (a > bestA) { best = th; bestA = a; } }
  return Math.abs(best) < 0.03 ? 0 : best;
}

// ---------------------------------------------------------------- photo onto the seen side
// TripoSR's view: a camera on +X looking at the centre, Z up, the photo's right = +Y. Its distance
// is ~2 units; the scale (focal length) varies from photo to photo, so it's fitted to the outline.
const CAM_D = 2;

function rasterDepth(P, I, S, f, du, dv, withDepth) {
  const img = withDepth ? new Float32Array(S * S).fill(Infinity) : new Uint8Array(S * S);
  const k = S / TSR_SIZE;
  const pr = (v) => { const d = CAM_D - P[3 * v], sc = (f * k) / d; return [S / 2 + du * k + sc * P[3 * v + 1], S / 2 + dv * k - sc * P[3 * v + 2], d]; };
  for (let t = 0; t < I.length; t += 3) {
    const A = pr(I[t]), B = pr(I[t + 1]), C = pr(I[t + 2]);
    const area = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]);
    if (Math.abs(area) < 1e-12) continue;
    const y0 = Math.max(0, Math.ceil(Math.min(A[1], B[1], C[1]) - 0.5)), y1 = Math.min(S - 1, Math.floor(Math.max(A[1], B[1], C[1]) - 0.5));
    const x0 = Math.max(0, Math.ceil(Math.min(A[0], B[0], C[0]) - 0.5)), x1 = Math.min(S - 1, Math.floor(Math.max(A[0], B[0], C[0]) - 0.5));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w0 = ((B[0] - px) * (C[1] - py) - (B[1] - py) * (C[0] - px)) / area, w1 = ((C[0] - px) * (A[1] - py) - (C[1] - py) * (A[0] - px)) / area, w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue;
      if (withDepth) { const z = w0 * A[2] + w1 * B[2] + w2 * C[2]; if (z < img[y * S + x]) img[y * S + x] = z; } else img[y * S + x] = 1;
    }
  }
  return img;
}

/** the focal length (512-pixel units at distance CAM_D) and offset that make the outline match the photo's */
export function fitCamera(P, I, cover) {
  const S = 128, k = TSR_SIZE / S;
  const sub = new Uint8Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let a = 0; for (let b = 0; b < k; b++) for (let c = 0; c < k; c++) a += cover[(y * k + b) * TSR_SIZE + x * k + c];
    sub[y * S + x] = a / (k * k) >= 0.5 ? 1 : 0;
  }
  const iou = (f, du, dv) => { const im = rasterDepth(P, I, S, f, du, dv, false); let a = 0, u = 0; for (let q = 0; q < S * S; q++) { if (im[q] && sub[q]) a++; if (im[q] || sub[q]) u++; } return u ? a / u : 0; };
  let best = { f: 900, du: 0, dv: 0, iou: -1 };
  for (let f = 500; f <= 1500; f *= 1.04) { const v = iou(f, 0, 0); if (v > best.iou) best = { f, du: 0, dv: 0, iou: v }; }
  for (let step of [8, 4, 2]) {
    let improved = true;
    while (improved) {
      improved = false;
      for (const [df, ddu, ddv] of [[1.02, 0, 0], [1 / 1.02, 0, 0], [1, step, 0], [1, -step, 0], [1, 0, step], [1, 0, -step]]) {
        const c = { f: best.f * df, du: best.du + ddu, dv: best.dv + ddv };
        const v = iou(c.f, c.du, c.dv);
        if (v > best.iou + 1e-4) { best = { ...c, iou: v }; improved = true; }
      }
    }
  }
  return best;
}

/**
 * Vertex colours: the photo where the camera saw the surface (facing it, not hidden behind another
 * part), the network's colours elsewhere, brightened per channel to match the photo (its colours of
 * the unseen side come out dull), blended over a soft band.
 */
export function projectPhoto(P, I, netColor, { img, crop, cover }) {
  const nv = P.length / 3, S = TSR_SIZE;
  const cam = fitCamera(P, I, cover);
  const zb = rasterDepth(P, I, S, cam.f, cam.du, cam.dv, true);
  // vertex normals (area-weighted)
  const N = new Float32Array(P.length);
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const v of [a, b, c]) { N[v] += nx; N[v + 1] += ny; N[v + 2] += nz; }
  }
  const W = img.width, H = img.height;
  const sample = (u, v) => { // 512-pixel → photo pixel (bilinear)
    const px = Math.min(W - 1, Math.max(0, crop.cx + (u / S - 0.5) * crop.side - 0.5)), py = Math.min(H - 1, Math.max(0, crop.cy + (v / S - 0.5) * crop.side - 0.5));
    const x0 = Math.floor(px), y0 = Math.floor(py), x1 = Math.min(W - 1, x0 + 1), y1 = Math.min(H - 1, y0 + 1), tx = px - x0, ty = py - y0;
    const g = (x, y, c) => img.data[4 * (y * W + x) + c] / 255;
    return [0, 1, 2].map((c) => (g(x0, y0, c) * (1 - tx) + g(x1, y0, c) * tx) * (1 - ty) + (g(x0, y1, c) * (1 - tx) + g(x1, y1, c) * tx) * ty);
  };
  // the photo blurred within the cut-out: colours (not details) for the unseen side, seen
  // "through" the object (most things are about the same colour front and back at one spot)
  const soft = softPhoto(img, crop, cover);
  const w = new Float32Array(nv), ph = new Float32Array(P.length), thru = new Float32Array(P.length), hasThru = new Uint8Array(nv);
  for (let v = 0; v < nv; v++) {
    const x = P[3 * v], y = P[3 * v + 1], z = P[3 * v + 2], d = CAM_D - x, sc = cam.f / d;
    const u = S / 2 + cam.du + sc * y, vv = S / 2 + cam.dv - sc * z;
    { const xi = Math.min(S - 1, Math.max(0, Math.floor(u))), yi = Math.min(S - 1, Math.max(0, Math.floor(vv)));
      if (soft.w[yi * S + xi] > 0.05) { hasThru[v] = 1; for (let c = 0; c < 3; c++) thru[3 * v + c] = soft.rgb[3 * (yi * S + xi) + c]; } }
    // facing the camera: normal · (camera − point)
    const tx = CAM_D - x, ty = -y, tz = -z, tl = Math.hypot(tx, ty, tz), nl = Math.hypot(N[3 * v], N[3 * v + 1], N[3 * v + 2]) || 1;
    const facing = (N[3 * v] * tx + N[3 * v + 1] * ty + N[3 * v + 2] * tz) / (tl * nl);
    const xi = Math.floor(u), yi = Math.floor(vv);
    if (xi < 0 || yi < 0 || xi >= S || yi >= S || facing <= 0.05) continue;
    // not hidden: as near as the nearest surface around that pixel (a little slack for the mesh's facets)
    let zmin = Infinity;
    for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) { const X = xi + c, Y = yi + b; if (X >= 0 && Y >= 0 && X < S && Y < S) zmin = Math.min(zmin, zb[Y * S + X]); }
    if (d > zmin + 0.02) continue;
    if (cover[yi * S + xi] < 0.5) continue; // outside the cut-out (the network grew past the outline)
    w[v] = Math.min(1, Math.max(0, (facing - 0.1) / 0.35));
    ph.set(sample(u, vv), 3 * v);
  }
  // match the network's colours to the photo on the well-seen surface (per channel gain)
  const gain = [0, 1, 2].map((c) => {
    let ab = 0, bb = 0;
    for (let v = 0; v < nv; v++) if (w[v] > 0.8) { ab += ph[3 * v + c] * netColor[3 * v + c]; bb += netColor[3 * v + c] ** 2; }
    return bb > 0 ? Math.min(2, Math.max(0.6, ab / bb)) : 1;
  });
  // soften the seam: blend weights averaged with the neighbours a few times
  const nb = Array.from({ length: nv }, () => []);
  for (let t = 0; t < I.length; t += 3) for (let q = 0; q < 3; q++) { const a = I[t + q], b = I[t + (q + 1) % 3]; nb[a].push(b); nb[b].push(a); }
  let ws = w;
  for (let it = 0; it < 3; it++) {
    const nw = new Float32Array(nv);
    for (let v = 0; v < nv; v++) { let s = ws[v], n = 1; for (const u of nb[v]) { s += ws[u]; n++; } nw[v] = Math.min(ws[v], s / n); }
    ws = nw;
  }
  const out = new Float32Array(P.length);
  for (let v = 0; v < nv; v++) for (let c = 0; c < 3; c++) {
    let net = Math.min(1, netColor[3 * v + c] * gain[c]);
    if (hasThru[v]) net = 0.6 * thru[3 * v + c] + 0.4 * net;
    out[3 * v + c] = ws[v] * ph[3 * v + c] + (1 - ws[v]) * net;
  }
  return out;
}

/** the 512 crop of the photo, blurred inside the cut-out only (background never bleeds in) */
function softPhoto(img, crop, cover) {
  const S = TSR_SIZE, W = img.width, H = img.height;
  const acc = new Float32Array(S * S * 4);
  for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) {
    const k = v * S + u, a = cover[k];
    if (a <= 0) continue;
    const px = Math.min(W - 1, Math.max(0, Math.floor(crop.cx + ((u + 0.5) / S - 0.5) * crop.side))), py = Math.min(H - 1, Math.max(0, Math.floor(crop.cy + ((v + 0.5) / S - 0.5) * crop.side)));
    const i = 4 * (py * W + px);
    acc[4 * k] = (a * img.data[i]) / 255; acc[4 * k + 1] = (a * img.data[i + 1]) / 255; acc[4 * k + 2] = (a * img.data[i + 2]) / 255; acc[4 * k + 3] = a;
  }
  // box blur, radius 8 px, 3 passes each way (≈ Gaussian, ~3% of the frame)
  const r = 8, tmp = new Float32Array(acc.length);
  for (let pass = 0; pass < 3; pass++) for (const horiz of [true, false]) {
    for (let line = 0; line < S; line++) for (let c = 0; c < 4; c++) {
      let sum = 0;
      const at = (q) => (horiz ? 4 * (line * S + q) : 4 * (q * S + line)) + c;
      for (let q = -r; q <= r; q++) sum += acc[at(Math.min(S - 1, Math.max(0, q)))];
      for (let q = 0; q < S; q++) {
        tmp[at(q)] = sum / (2 * r + 1);
        sum += acc[at(Math.min(S - 1, q + r + 1))] - acc[at(Math.max(0, q - r))];
      }
    }
    acc.set(tmp);
  }
  const rgb = new Float32Array(S * S * 3), w = new Float32Array(S * S);
  for (let k = 0; k < S * S; k++) { const a = acc[4 * k + 3]; w[k] = a; if (a > 1e-4) for (let c = 0; c < 3; c++) rgb[3 * k + c] = acc[4 * k + c] / a; }
  return { rgb, w };
}
