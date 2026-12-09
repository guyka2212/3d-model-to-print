// Colours for the generated models: photo colours per vertex, an optional lighting fix
// (so a side in shadow doesn't print darker than it is), and reduction to a few
// filament colours for multi-colour printers (AMS / MMU).
import { blur, makeField, distanceTransform, resample } from '../image/process.js';

/**
 * Photo colours (r, g, b fields 0..1). With a mask, pixels on the subject's edge and
 * outside it take the nearest subject colour, so the model's rim doesn't pick up the backdrop.
 */
export function photoColors(imageData, mask = null) {
  const { width: w, height: h, data } = imageData;
  const ch = [makeField(w, h), makeField(w, h), makeField(w, h)];
  for (let i = 0; i < w * h; i++) {
    const a = data[i * 4 + 3] / 255;
    for (let c = 0; c < 3; c++) ch[c].data[i] = (data[i * 4 + c] * a + 255 * (1 - a)) / 255;
  }
  if (!mask) return ch;
  // trust only pixels a little inside the outline (the edge is a mix of subject and background)
  const dt = distanceTransform(mask, 0.5);
  const e = Math.max(1.5, Math.min(w, h) * 0.006);
  const wt = makeField(w, h);
  let n = 0;
  for (let i = 0; i < w * h; i++) if (dt.data[i] >= e) { wt.data[i] = 1; n++; }
  if (n < w * h * 0.002) for (let i = 0; i < w * h; i++) wt.data[i] = mask.data[i] >= 0.5 ? 1 : 0;
  // fill the rest by normalised convolution at growing radii
  const need = [];
  for (let i = 0; i < w * h; i++) if (!wt.data[i]) need.push(i);
  if (!need.length) return ch;
  const out = ch.map((f) => ({ ...f, data: Float32Array.from(f.data) }));
  const done = new Uint8Array(w * h);
  for (const frac of [0.008, 0.03, 0.12, 0.5]) {
    const r = Math.max(1, Math.min(w, h) * frac);
    const den = blur(wt, r, 2);
    const num = ch.map((f) => { const p = makeField(w, h); for (let i = 0; i < w * h; i++) p.data[i] = f.data[i] * wt.data[i]; return blur(p, r, 2); });
    let left = 0;
    for (const i of need) {
      if (done[i]) continue;
      if (den.data[i] > 0.02) { for (let c = 0; c < 3; c++) out[c].data[i] = num[c].data[i] / den.data[i]; done[i] = 1; } else left++;
    }
    if (!left) break;
  }
  return out;
}

/**
 * Even out the lighting (Retinex guided by the AI depth). Brightness changes that are
 * smooth, or that happen where the surface turns (a box edge), are taken as light and
 * shade; sharp changes on a smooth surface, and any change of hue, are taken as the
 * object's own colours. The kept changes are re-integrated (Poisson), and the result is
 * scaled so the best-lit parts keep the photo's colour.
 */
export function evenLighting(rgb, depth, mask, strength = 1) {
  if (!mask || strength <= 0) return rgb;
  const W = rgb[0].width, H = rgb[0].height;
  const sc = Math.min(1, 256 / Math.max(W, H));
  const w = Math.max(8, Math.round(W * sc)), h = Math.max(8, Math.round(H * sc));
  const pre = Math.max(0, 0.5 / sc - 0.5);
  const lr = rgb.map((f) => resample(pre >= 1 ? blur(f, pre, 1) : f, w, h));
  const m = resample(mask, w, h);
  const dt = distanceTransform(m, 0.5);
  const ins = new Uint8Array(w * h);
  let nIn = 0;
  for (let i = 0; i < w * h; i++) if (dt.data[i] >= 1.5) { ins[i] = 1; nIn++; }
  if (nIn < 100) return rgb;
  const eps = 0.02;
  const l = new Float32Array(w * h), cr = new Float32Array(w * h * 3);
  // hue is read from a slightly blurred copy, so photo noise doesn't look like a colour change
  const lb = lr.map((f) => blur(f, 1, 2));
  for (let i = 0; i < w * h; i++) {
    const r = lr[0].data[i], g = lr[1].data[i], b = lr[2].data[i];
    l[i] = Math.log(0.299 * r + 0.587 * g + 0.114 * b + eps);
    const rb = lb[0].data[i], gb = lb[1].data[i], bb = lb[2].data[i], sum = rb + gb + bb + 3 * eps;
    cr[i * 3] = (rb + eps) / sum; cr[i * 3 + 1] = (gb + eps) / sum; cr[i * 3 + 2] = (bb + eps) / sum;
  }
  // surface normals from the depth (scaled so a typical slope is ~45°)
  let nrm = null;
  if (depth) {
    const d = resample(blur(depth, Math.max(1, Math.min(W, H) * 0.004), 2), w, h);
    const gx = new Float32Array(w * h), gy = new Float32Array(w * h), mags = [];
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (!ins[i]) continue;
      gx[i] = (d.data[i + 1] - d.data[i - 1]) / 2; gy[i] = (d.data[i + w] - d.data[i - w]) / 2; mags.push(Math.hypot(gx[i], gy[i]));
    }
    mags.sort((a, b) => a - b);
    const k = 1 / Math.max(1e-9, mags[Math.floor(mags.length * 0.5)] || 1e-9);
    nrm = new Float32Array(w * h * 3);
    for (let i = 0; i < w * h; i++) { const nx = -k * gx[i], ny = k * gy[i], ln = Math.hypot(nx, ny, 1); nrm[i * 3] = nx / ln; nrm[i * 3 + 1] = ny / ln; nrm[i * 3 + 2] = 1 / ln; }
  }
  const tl = 0.05, tc = 0.03, tn = 0.12;
  // crease strength: how much the surface turns across a few pixels (the AI's depth is soft,
  // so a sharp edge in the photo sits inside a wider band of turning normals)
  let crease = null;
  if (nrm) {
    crease = new Float32Array(w * h);
    const R = 3;
    const nd = (i, j) => Math.abs(nrm[i * 3] - nrm[j * 3]) + Math.abs(nrm[i * 3 + 1] - nrm[j * 3 + 1]) + Math.abs(nrm[i * 3 + 2] - nrm[j * 3 + 2]);
    for (let y = R; y < h - R; y++) for (let x = R; x < w - R; x++) {
      const i = y * w + x; if (!ins[i]) continue;
      let c = 0;
      for (let o = 1; o <= R; o++) {
        if (ins[i - o] && ins[i + o]) c = Math.max(c, nd(i - o, i + o));
        if (ins[i - o * w] && ins[i + o * w]) c = Math.max(c, nd(i - o * w, i + o * w));
      }
      crease[i] = c;
    }
  }
  const keep = (a, b) => {
    const dl = l[b] - l[a];
    const dc = Math.abs(cr[a * 3] - cr[b * 3]) + Math.abs(cr[a * 3 + 1] - cr[b * 3 + 1]) + Math.abs(cr[a * 3 + 2] - cr[b * 3 + 2]);
    if (dc > tc) return dl;
    if (Math.abs(dl) < tl) return 0;
    if (crease && Math.max(crease[a], crease[b]) > tn) return 0;
    return dl;
  };
  // edges between neighbouring inside pixels with their target differences
  const gxT = new Float32Array(w * h), gyT = new Float32Array(w * h); // to the right / down neighbour
  const okX = new Uint8Array(w * h), okY = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!ins[i]) continue;
    if (x + 1 < w && ins[i + 1]) { okX[i] = 1; gxT[i] = keep(i, i + 1); }
    if (y + 1 < h && ins[i + w]) { okY[i] = 1; gyT[i] = keep(i, i + w); }
  }
  // solve min Σ (a_j − a_i − g_ij)² with conjugate gradients, starting from the photo
  // start flat: the kept changes are local, so they converge fast; a start from the photo
  // would carry its large shading steps, which conjugate gradients removes only slowly
  let lm = 0; for (let i = 0; i < w * h; i++) if (ins[i]) lm += l[i];
  lm /= nIn;
  const a = new Float32Array(w * h).fill(lm);
  const Ax = (v, out) => {
    out.fill(0);
    for (let i = 0; i < w * h; i++) {
      if (okX[i]) { const d = v[i + 1] - v[i]; out[i] -= d; out[i + 1] += d; }
      if (okY[i]) { const d = v[i + w] - v[i]; out[i] -= d; out[i + w] += d; }
    }
  };
  const bvec = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    if (okX[i]) { bvec[i] -= gxT[i]; bvec[i + 1] += gxT[i]; }
    if (okY[i]) { bvec[i] -= gyT[i]; bvec[i + w] += gyT[i]; }
  }
  const r = new Float32Array(w * h), pp = new Float32Array(w * h), Ap = new Float32Array(w * h);
  Ax(a, Ap);
  let rr = 0;
  for (let i = 0; i < w * h; i++) { r[i] = ins[i] ? bvec[i] - Ap[i] : 0; pp[i] = r[i]; rr += r[i] * r[i]; }
  const rr0 = rr;
  for (let it = 0; it < 600 && rr > rr0 * 1e-10; it++) {
    Ax(pp, Ap);
    let pAp = 0; for (let i = 0; i < w * h; i++) if (ins[i]) pAp += pp[i] * Ap[i];
    if (!(pAp > 0)) break;
    const al = rr / pAp;
    let rn = 0;
    for (let i = 0; i < w * h; i++) if (ins[i]) { a[i] += al * pp[i]; r[i] -= al * Ap[i]; rn += r[i] * r[i]; }
    const be = rn / rr; rr = rn;
    for (let i = 0; i < w * h; i++) pp[i] = ins[i] ? r[i] + be * pp[i] : 0;
  }
  // shading = photo − colour (log); the best-lit 5 % get shading 1
  const sh = [];
  for (let i = 0; i < w * h; i++) if (ins[i]) sh.push(l[i] - a[i]);
  sh.sort((x, y) => x - y);
  const top = sh[Math.floor(sh.length * 0.95)];
  const ratio = makeField(w, h);
  for (let i = 0; i < w * h; i++) ratio.data[i] = ins[i] ? Math.min(1, Math.exp((l[i] - a[i] - top) * strength)) : 0;
  const filled = fillFrom(ratio.data, { data: ins }, 0.5, w, h);
  const R = resample({ width: w, height: h, data: filled }, W, H);
  return rgb.map((f) => {
    const o = makeField(W, H);
    for (let i = 0; i < W * H; i++) o.data[i] = Math.min(1, f.data[i] / Math.max(0.2, R.data[i]));
    return o;
  });
}

function fillFrom(a, dt, e, w, h) {
  const wt = makeField(w, h), num = makeField(w, h);
  for (let i = 0; i < w * h; i++) if (dt.data[i] >= e) { wt.data[i] = 1; num.data[i] = a[i]; }
  const r = Math.max(2, Math.min(w, h) * 0.02);
  const bw = blur(wt, r, 2), bn = blur(num, r, 2);
  const out = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) out[i] = wt.data[i] ? a[i] : bw.data[i] > 1e-3 ? bn.data[i] / bw.data[i] : 0;
  return out;
}

/** Bilinear sampler over colour fields, addressed in grid units (cols × rows grid laid over the fields). */
export function gridSampler(rgb, cols, rows) {
  const fw = rgb[0].width, fh = rgb[0].height;
  return (i, j, out = [0, 0, 0]) => {
    const fx = Math.min(fw - 1, Math.max(0, (i / Math.max(1, cols - 1)) * (fw - 1)));
    const fy = Math.min(fh - 1, Math.max(0, (j / Math.max(1, rows - 1)) * (fh - 1)));
    const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(fw - 1, x0 + 1), y1 = Math.min(fh - 1, y0 + 1);
    const tx = fx - x0, ty = fy - y0;
    for (let c = 0; c < 3; c++) {
      const d = rgb[c].data;
      out[c] = (d[y0 * fw + x0] * (1 - tx) + d[y0 * fw + x1] * tx) * (1 - ty) + (d[y1 * fw + x0] * (1 - tx) + d[y1 * fw + x1] * tx) * ty;
    }
    return out;
  };
}

/** Per-vertex colours for a height-field mesh: x = i·cell, y = (rows-1-j)·cell. */
export function colorHeightfield(positions, sample, rows, cell) {
  const n = positions.length / 3, out = new Float32Array(n * 3), c = [0, 0, 0];
  for (let v = 0; v < n; v++) {
    sample(positions[v * 3] / cell, rows - 1 - positions[v * 3 + 1] / cell, c);
    out[v * 3] = c[0]; out[v * 3 + 1] = c[1]; out[v * 3 + 2] = c[2];
  }
  return out;
}

// ------------------------------------------------------------------ filament palette

const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
/** sRGB 0..1 → OKLab (perceptual: equal distances look equally different). */
function oklab(r, g, b) {
  r = lin(r); g = lin(g); b = lin(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}

/**
 * Reduce a coloured mesh to `k` filament colours.
 * @param {{vertices: Float32Array, triangles: Uint32Array, colors: Float32Array}} mesh
 * @returns {{palette: number[][], triColor: Uint8Array}} palette in sRGB 0..1, sorted by area (biggest first)
 */
export function filamentPalette(mesh, k) {
  const { vertices: v, triangles: t, colors } = mesh;
  const nt = t.length / 3;
  const pts = new Float32Array(nt * 3), wts = new Float32Array(nt), rgbT = new Float32Array(nt * 3);
  for (let f = 0; f < nt; f++) {
    const a = t[f * 3], b = t[f * 3 + 1], c = t[f * 3 + 2];
    for (let q = 0; q < 3; q++) rgbT[f * 3 + q] = (colors[a * 3 + q] + colors[b * 3 + q] + colors[c * 3 + q]) / 3;
    const L = oklab(rgbT[f * 3], rgbT[f * 3 + 1], rgbT[f * 3 + 2]);
    pts.set(L, f * 3);
    const ux = v[b * 3] - v[a * 3], uy = v[b * 3 + 1] - v[a * 3 + 1], uz = v[b * 3 + 2] - v[a * 3 + 2];
    const wx = v[c * 3] - v[a * 3], wy = v[c * 3 + 1] - v[a * 3 + 1], wz = v[c * 3 + 2] - v[a * 3 + 2];
    wts[f] = Math.hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2;
  }
  k = Math.max(1, Math.min(16, k));
  // colour histogram (OKLab bins), area weighted: seeds and k-means run on the bins (fast)
  const bin = 0.015, bins = new Map();
  for (let f = 0; f < nt; f++) {
    const key = Math.round(pts[f * 3] / bin) + ',' + Math.round(pts[f * 3 + 1] / bin) + ',' + Math.round(pts[f * 3 + 2] / bin);
    let b = bins.get(key);
    if (!b) bins.set(key, (b = [0, 0, 0, 0]));
    b[0] += pts[f * 3] * wts[f]; b[1] += pts[f * 3 + 1] * wts[f]; b[2] += pts[f * 3 + 2] * wts[f]; b[3] += wts[f];
  }
  const B = [...bins.values()].filter((b) => b[3] > 0).map((b) => [b[0] / b[3], b[1] / b[3], b[2] / b[3], b[3]]);
  const totW = B.reduce((a, b) => a + b[3], 0);
  const dd = (a, c) => (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2 + (a[2] - c[2]) ** 2;
  // seeds: the most common colour, then colours far from all chosen ones that cover a real
  // area (so a strip of tape or a logo gets its own filament before shades of the main colour)
  const C = [];
  { let bb = B[0]; for (const b of B) if (b[3] > bb[3]) bb = b; C.push(bb.slice(0, 3)); }
  // local area of similar colour around each bin (how much of the model "looks like" it)
  const near = B.map((b) => { let a = 0; for (const o of B) if (dd(b, o) < 0.03 * 0.03) a += o[3]; return a / totW; });
  while (C.length < k) {
    let best = -1, bs = 0;
    B.forEach((b, q) => { if (near[q] < 0.01) return; const d = Math.min(...C.map((c) => dd(b, c))); const sc = d * Math.sqrt(near[q]); if (sc > bs) { bs = sc; best = q; } });
    if (best < 0) break;
    C.push(B[best].slice(0, 3));
  }
  const lloyd = () => {
    const acc = C.map(() => [0, 0, 0, 0]);
    for (let it = 0; it < 30; it++) {
      for (const a of acc) a.fill(0);
      for (const b of B) { let bi = 0, bv = Infinity; for (let c = 0; c < C.length; c++) { const d = dd(b, C[c]); if (d < bv) { bv = d; bi = c; } } const a = acc[bi]; a[0] += b[0] * b[3]; a[1] += b[1] * b[3]; a[2] += b[2] * b[3]; a[3] += b[3]; }
      for (let c = 0; c < C.length; c++) if (acc[c][3] > 0) C[c] = [acc[c][0] / acc[c][3], acc[c][1] / acc[c][3], acc[c][2] / acc[c][3]];
    }
    return acc.map((a) => a[3]);
  };
  // filaments that would look the same aren't worth a swap: drop the smaller of the closest
  // pair and re-fit, until every pair is clearly different
  for (;;) {
    const area = lloyd();
    let pa = -1, pb = -1, pv = 0.025 * 0.025;
    for (let a = 0; a < C.length; a++) for (let b = a + 1; b < C.length; b++) { const d = dd(C[a], C[b]); if (d < pv || area[b] === 0 || area[a] === 0) { pv = Math.min(pv, d); pa = a; pb = b; } }
    if (pa < 0 || C.length === 1) break;
    C.splice(area[pa] < area[pb] ? pa : pb, 1);
  }
  const d2 = (f, c) => (pts[f * 3] - c[0]) ** 2 + (pts[f * 3 + 1] - c[1]) ** 2 + (pts[f * 3 + 2] - c[2]) ** 2;
  const assign = new Uint8Array(nt);
  for (let it = 0; it < 3; it++) {
    const acc = C.map(() => [0, 0, 0, 0]);
    let moved = 0;
    for (let f = 0; f < nt; f++) {
      let bi = 0, bv = Infinity;
      for (let c = 0; c < C.length; c++) { const d = d2(f, C[c]); if (d < bv) { bv = d; bi = c; } }
      if (assign[f] !== bi) moved++;
      assign[f] = bi;
      const a = acc[bi]; a[0] += pts[f * 3] * wts[f]; a[1] += pts[f * 3 + 1] * wts[f]; a[2] += pts[f * 3 + 2] * wts[f]; a[3] += wts[f];
    }
    for (let c = 0; c < C.length; c++) if (acc[c][3] > 0) C[c] = [acc[c][0] / acc[c][3], acc[c][1] / acc[c][3], acc[c][2] / acc[c][3]];
    if (it > 0 && moved < nt * 0.001) break;
  }
  // palette in sRGB = area-weighted mean of each cluster's triangles; biggest area first
  const sum = C.map(() => [0, 0, 0, 0]);
  for (let f = 0; f < nt; f++) { const s = sum[assign[f]]; for (let q = 0; q < 3; q++) s[q] += rgbT[f * 3 + q] * wts[f]; s[3] += wts[f]; }
  const order = sum.map((s, c) => c).filter((c) => sum[c][3] > 0).sort((a, b) => sum[b][3] - sum[a][3]);
  const remap = new Uint8Array(C.length); order.forEach((c, i) => (remap[c] = i));
  const palette = order.map((c) => sum[c].slice(0, 3).map((q) => q / sum[c][3]));
  // clean up speckles: a triangle whose colour no neighbour shares takes its neighbours' colour
  const tri = new Uint8Array(nt); for (let f = 0; f < nt; f++) tri[f] = remap[assign[f]];
  despeckle(t, tri, palette.length);
  return { palette, triColor: tri, areas: order.map((c) => sum[c][3]) };
}

function despeckle(t, tri, k) {
  const nt = t.length / 3, edges = new Map();
  const nb = new Int32Array(nt * 3).fill(-1);
  for (let f = 0; f < nt; f++) for (let e = 0; e < 3; e++) {
    const a = t[f * 3 + e], b = t[f * 3 + ((e + 1) % 3)];
    const key = a < b ? a * 4294967296 + b : b * 4294967296 + a;
    const o = edges.get(key);
    if (o === undefined) edges.set(key, f * 3 + e); else { nb[f * 3 + e] = Math.floor(o / 3); nb[o] = f; }
  }
  for (let pass = 0; pass < 2; pass++) for (let f = 0; f < nt; f++) {
    const n = [nb[f * 3], nb[f * 3 + 1], nb[f * 3 + 2]].filter((x) => x >= 0);
    if (n.length < 2 || n.some((x) => tri[x] === tri[f])) continue;
    const cnt = new Map(); for (const x of n) cnt.set(tri[x], (cnt.get(tri[x]) || 0) + 1);
    let bc = tri[f], bn = 0; for (const [c, m] of cnt) if (m > bn && c < k) { bn = m; bc = c; }
    tri[f] = bc;
  }
}

/** Index of the palette colour closest to c (perceptually). */
export function nearestColor(palette, c) {
  const L = oklab(c[0], c[1], c[2]);
  let bi = 0, bv = Infinity;
  for (let i = 0; i < palette.length; i++) {
    const P = palette[i]._lab || (palette[i]._lab = oklab(palette[i][0], palette[i][1], palette[i][2]));
    const d = (P[0] - L[0]) ** 2 + (P[1] - L[1]) ** 2 + (P[2] - L[2]) ** 2;
    if (d < bv) { bv = d; bi = i; }
  }
  return bi;
}

export const hex = (c) => '#' + c.map((q) => Math.round(Math.max(0, Math.min(1, q)) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();

/** Rough everyday name for a colour, for the filament list. */
export function colorName([r, g, b]) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = mx - mn;
  if (s < 0.08) return l > 0.85 ? 'white' : l > 0.6 ? 'light grey' : l > 0.3 ? 'grey' : l > 0.12 ? 'dark grey' : 'black';
  let hdeg = mx === r ? ((g - b) / s) % 6 : mx === g ? (b - r) / s + 2 : (r - g) / s + 4;
  hdeg = (hdeg * 60 + 360) % 360;
  const names = [[15, 'red'], [40, 'orange'], [65, 'yellow'], [160, 'green'], [195, 'cyan'], [255, 'blue'], [290, 'purple'], [335, 'pink'], [361, 'red']];
  let nm = names.find(([h]) => hdeg < h)[1];
  const sat = s / (1 - Math.abs(2 * l - 1) + 1e-9);
  if ((nm === 'orange' || nm === 'yellow') && sat < 0.6) return l > 0.72 ? 'beige' : l > 0.5 ? 'tan' : 'brown';
  if (nm === 'orange' && l < 0.4) nm = 'brown';
  if (nm === 'yellow' && l < 0.35) nm = 'olive';
  return (l > 0.75 ? 'light ' : l < 0.3 ? 'dark ' : '') + nm;
}
