// Ground-truth test scenes: signed-distance shapes, ray-marched with an orthographic camera.
const len = (x, y, z) => Math.hypot(x, y, z);
const sphere = (r, cx = 0, cy = 0, cz = 0) => (x, y, z) => len(x - cx, y - cy, z - cz) - r;
const box = (bx, by, bz, rr = 0) => (x, y, z) => {
  const qx = Math.abs(x) - bx + rr, qy = Math.abs(y) - by + rr, qz = Math.abs(z) - bz + rr;
  return len(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - rr;
};
const cyl = (r, h) => (x, y, z) => { // axis = y
  const dx = Math.hypot(x, z) - r, dy = Math.abs(y) - h;
  return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
};
const torus = (R, r) => (x, y, z) => Math.hypot(Math.hypot(x, z) - R, y) - r; // ring in xz plane
const capsule = (ax, ay, az, bx, by, bz, r) => (x, y, z) => {
  const pax = x - ax, pay = y - ay, paz = z - az, bax = bx - ax, bay = by - ay, baz = bz - az;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)));
  return len(pax - bax * h, pay - bay * h, paz - baz * h) - r;
};
const cone = (r, h) => (x, y, z) => { // apex up at y=h, base at y=-h
  const q = Math.hypot(x, z), t = (h - y) / (2 * h); // radius at this height
  const rr = r * t;
  const side = (q - rr) * (2 * h) / Math.hypot(2 * h, r);
  return Math.max(side, y - h, -h - y);
};
const move = (f, tx, ty, tz) => (x, y, z) => f(x - tx, y - ty, z - tz);
const rotY = (f, a) => (x, y, z) => f(Math.cos(a) * x + Math.sin(a) * z, y, -Math.sin(a) * x + Math.cos(a) * z);
const rotX = (f, a) => (x, y, z) => f(x, Math.cos(a) * y - Math.sin(a) * z, Math.sin(a) * y + Math.cos(a) * z);
const U = (...fs) => (x, y, z) => Math.min(...fs.map((f) => f(x, y, z)));
const SU = (k, ...fs) => (x, y, z) => { // smooth union
  let d = fs[0](x, y, z);
  for (let i = 1; i < fs.length; i++) { const e = fs[i](x, y, z), h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25; }
  return d;
};
const sub = (a, b) => (x, y, z) => Math.max(a(x, y, z), -b(x, y, z));

// camera pitch: look slightly down at the object like a typical product photo
const view = (f, yaw, pitch) => rotX(rotY(f, yaw), pitch);

// obj: shape in object space (y up), yaw/pitch: camera view, floor: y of the ground it stands on
const S = (obj, yaw, pitch, floor, color, style, extra = {}) => ({ obj, yaw, pitch, floor, color, style, sdf: view(obj, yaw, pitch), ...extra });
// cardboard with a packing-tape cross on top and down the front faces
const tape = (x, y, z) => (Math.abs(x) < 0.09 || Math.abs(z) < 0.09) && y > 0.2 ? 1 : (Math.abs(x) < 0.09 && Math.abs(z) > 0.3) || (Math.abs(z) < 0.09 && Math.abs(x) > 0.4) ? 1 : 0;
export const SCENES = {
  sphere: S(sphere(0.8), 0, -0.3, -0.8, [200, 60, 50], ['object', 'figurine'], { albedo: (x, y, z, c) => (y > 0.15 ? c : [240, 200, 60]) }),
  box: S(box(0.55, 0.45, 0.45), 0.6, -0.45, -0.45, [196, 150, 96], ['object', 'box'],
    { albedo: (x, y, z, c) => (tape(x, y, z) ? [222, 190, 140] : c) }),
  carton: S(box(0.5, 0.5, 0.45), -0.55, -0.5, -0.5, [205, 160, 110], ['object', 'box'],
    { albedo: (x, y, z, c) => (tape(x, y, z) ? [230, 200, 150] : c) }),
  can: S(cyl(0.45, 0.7), 0, -0.35, -0.7, [60, 120, 200], ['object'], { albedo: (x, y, z, c) => (Math.abs(y) < 0.25 ? [235, 235, 235] : c) }),
  cone: S(cone(0.6, 0.7), 0, -0.25, -0.7, [230, 180, 40], ['object']),
  donut: S(move(torus(0.55, 0.22), 0, 0, 0), 0, -1.1, -0.22, [210, 140, 90], ['object', 'figurine']),
  figure: S(SU(0.12,
    sphere(0.28, 0, 0.62, 0),
    capsule(0, 0.3, 0, 0, -0.2, 0, 0.28),
    capsule(-0.25, 0.25, 0, -0.55, -0.1, 0.1, 0.09),
    capsule(0.25, 0.25, 0, 0.55, -0.1, 0.1, 0.09),
    capsule(-0.14, -0.35, 0, -0.18, -0.85, 0.05, 0.11),
    capsule(0.14, -0.35, 0, 0.18, -0.85, 0.05, 0.11)), 0.3, -0.15, -0.96, [120, 170, 90], ['object', 'figurine'], { albedo: (x, y, z, c) => (y > 0.42 ? [235, 190, 150] : y < -0.3 ? [60, 70, 140] : c) }),
  mushroom: S(U(cyl(0.16, 0.45), move(sub(sphere(0.62), move(box(1, 1, 1), 0, -1, 0)), 0, 0.3, 0)), 0, -0.4, -0.45, [190, 60, 60], ['object'], { albedo: (x, y, z, c) => (y < 0.32 ? [235, 225, 200] : c) }),
  car: S(U(move(box(0.8, 0.18, 0.38, 0.08), 0, -0.1, 0), move(box(0.42, 0.16, 0.34, 0.1), -0.08, 0.2, 0),
    ...[[-0.5, 0.4], [0.5, 0.4], [-0.5, -0.4], [0.5, -0.4]].map(([x, z]) => move(rotX(cyl(0.17, 0.06), Math.PI / 2), x, -0.3, z))), 0.5, -0.35, -0.47, [70, 70, 180], ['object', 'box'], { albedo: (x, y, z, c) => (y < -0.2 && Math.abs(z) > 0.36 ? [40, 40, 40] : c) }),
  house: S(U(box(0.5, 0.35, 0.4), move((x, y, z) => Math.max(Math.abs(z) - 0.45, (Math.abs(x) * 0.8 + y) - 0.45, -y), 0, 0.35, 0)), 0.55, -0.4, -0.35, [200, 200, 190], ['object', 'box']),
  // same carton through a normal camera lens (perspective), like a phone photo
  cartonP: S(box(0.5, 0.5, 0.45), -0.55, -0.5, -0.5, [205, 160, 110], ['object', 'box'],
    { persp: 3.2, albedo: (x, y, z, c) => (tape(x, y, z) ? [230, 200, 150] : c) }),
  mug: S(U(sub(cyl(0.42, 0.5), move(cyl(0.36, 0.5), 0, 0.08, 0)), move(rotX(torus(0.22, 0.06), Math.PI / 2), 0.45, 0, 0)), -0.4, -0.45, -0.5, [235, 235, 230], ['object'], { albedo: (x, y, z, c) => (Math.abs(y) < 0.12 && x < 0.43 ? [50, 90, 200] : c) }),
};

/** Ray-march the scene. Returns photo (RGBA), true height h (closer = higher, scene units), mask, normals. */
export function render(scene, N = 320, extent = 1.15, asPhoto = false) {
  if (asPhoto) return renderPhoto(scene, N, extent);
  const { sdf, color, albedo, obj, yaw, pitch } = scene;
  const h = new Float32Array(N * N).fill(NaN), mask = new Float32Array(N * N);
  const photo = new Uint8ClampedArray(N * N * 4), alb = new Uint8ClampedArray(N * N * 3), hb = new Float32Array(N * N).fill(NaN);
  let probe = null; const toObj = view((x, y, z) => { probe = [x, y, z]; return 0; }, yaw, pitch);
  const L = (() => { const v = [-0.45, 0.6, 0.66]; const n = Math.hypot(...v); return v.map((c) => c / n); })();
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    const x = ((px + 0.5) / N * 2 - 1) * extent, y = -((py + 0.5) / N * 2 - 1) * extent;
    let z = 3, hit = false; // ray from z=+3 towards -z
    for (let s = 0; s < 200 && z > -3; s++) { const d = sdf(x, y, z); if (d < 1e-4) { hit = true; break; } z -= Math.max(d, 1e-4); }
    const i = py * N + px;
    let r = 245, g = 245, b = 242; // white studio background
    if (hit) {
      h[i] = z; mask[i] = 1;
      { let zb = -3; for (let s2 = 0; s2 < 200 && zb < 3; s2++) { const d = sdf(x, y, zb); if (d < 1e-4) break; zb += Math.max(d, 1e-4); } hb[i] = zb; } // far side
      const e = 1e-3; const nx = sdf(x + e, y, z) - sdf(x - e, y, z), ny = sdf(x, y + e, z) - sdf(x, y - e, z), nz = sdf(x, y, z + e) - sdf(x, y, z - e);
      const nl = Math.hypot(nx, ny, nz) || 1;
      const lam = Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / nl);
      const sh = 0.3 + 0.7 * lam;
      toObj(x, y, z);
      const base = albedo ? albedo(probe[0], probe[1], probe[2], color) : color;
      alb.set(base, i * 3);
      [r, g, b] = base.map((c) => c * sh);
    }
    photo.set([r, g, b, 255], i * 4);
  }
  return { N, h, mask, photo, alb, hb };
}

/**
 * Simulate a monocular depth network: relative inverse depth (perspective-ish non-linearity),
 * background at a wall behind, blurred edges (bleed), loss of fine detail, low-frequency error.
 */
export function fakeAIDepth({ N, h, mask }, { blurPct = 0.012, seed = 1, floor = false, passes = 2 } = {}) {
  let rnd = seed; const rand = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);
  const out = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) {
    const py = Math.floor(i / N);
    // optional table: background gets nearer towards the bottom of the photo
    const bgT = floor ? 5.2 - 2.6 * Math.max(0, (py / N - 0.35) / 0.65) : 5.2;
    const t = mask[i] ? 3 - h[i] : bgT; // distance from camera
    out[i] = 1 / (1 + t); // disparity
  }
  // low-frequency bias (AI depth is never exactly right)
  const ph = [rand() * 6, rand() * 6];
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    out[py * N + px] += 0.006 * Math.sin(px / N * 5 + ph[0]) * Math.cos(py / N * 4 + ph[1]);
  }
  // separable box blur ×2 ≈ gaussian
  const r = Math.max(1, Math.round(N * blurPct)); const tmp = new Float32Array(N * N);
  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0; for (let k = -r; k <= r; k++) a += out[y * N + Math.min(N - 1, Math.max(0, x + k))]; tmp[y * N + x] = a / (2 * r + 1); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let a = 0; for (let k = -r; k <= r; k++) a += tmp[Math.min(N - 1, Math.max(0, y + k)) * N + x]; out[y * N + x] = a / (2 * r + 1); }
  }
  let mn = Infinity, mx = -Infinity; for (const v of out) { mn = Math.min(mn, v); mx = Math.max(mx, v); }
  for (let i = 0; i < out.length; i++) out[i] = (out[i] - mn) / (mx - mn);
  return out;
}

/** Background-removal mask: correct but anti-aliased (1 px soft edge). */
export function fakeAIMask({ N, mask }, shift = 0) {
  // shift > 0 grows the mask by that many px, < 0 shrinks it (AI mask vs depth misalignment)
  if (shift) {
    const m2 = new Float32Array(N * N), s = Math.abs(shift);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      let v = shift > 0 ? 0 : 1;
      for (let dy = -s; dy <= s; dy++) for (let dx = -s; dx <= s; dx++) {
        if (dx * dx + dy * dy > s * s) continue;
        const xx = Math.min(N - 1, Math.max(0, x + dx)), yy = Math.min(N - 1, Math.max(0, y + dy)), q = mask[yy * N + xx];
        v = shift > 0 ? Math.max(v, q) : Math.min(v, q);
      }
      m2[y * N + x] = v;
    }
    mask = m2;
  }
  const out = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let a = 0, n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue; a += mask[yy * N + xx]; n++; }
    out[y * N + x] = a / n;
  }
  return out;
}

/**
 * A more photo-like render for the real AI: the object stands on a floor in front of
 * a wall, lit by a light that casts a shadow. Ground truth (h, mask) is the object only.
 */
export function renderPhoto(scene, N = 320, extent = 1.15) {
  const { obj, yaw, pitch, floor, color, albedo, persp } = scene;
  const floorF = (x, y, z) => y - floor;
  const wallF = (x, y, z) => z + 1.4;
  const world = (x, y, z) => Math.min(obj(x, y, z), floorF(x, y, z), wallF(x, y, z));
  // camera space → object space
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const toObj = (x, y, z) => { const y1 = cp * y - sp * z, z1 = sp * y + cp * z; return [cy * x + sy * z1, y1, -sy * x + cy * z1]; };
  const toCam = (d) => { // object-space direction → camera-space z component
    const x1 = cy * d[0] - sy * d[2], z1 = sy * d[0] + cy * d[2];
    return -sp * d[1] + cp * z1 + 0 * x1;
  };
  const Lo = (() => { const v = [-0.5, 0.9, 0.55]; const n = Math.hypot(...v); return v.map((c) => c / n); })(); // light, object space
  const h = new Float32Array(N * N).fill(NaN), mask = new Float32Array(N * N), photoPx = new Uint8ClampedArray(N * N * 4), alb = new Uint8ClampedArray(N * N * 3), hb = new Float32Array(N * N).fill(NaN);
  const march = (o, d, maxT, f) => { let t = 0; for (let s = 0; s < 220 && t < maxT; s++) { const v = f(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t); if (v < 1e-4) return t; t += Math.max(v, 1e-4); } return -1; };
  const dir = toObj(0, 0, -1);
  let rnd = 7; const noise = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647 - 0.5);
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    const x = ((px + 0.5) / N * 2 - 1) * extent, y = -((py + 0.5) / N * 2 - 1) * extent;
    let o, rd = dir;
    if (persp) { // pinhole camera at distance `persp`, ~40° field of view
      o = toObj(0, 0, persp);
      const f = persp / extent * 0.95, v = [x / f * 1.0, y / f * 1.0, -1], l = Math.hypot(...v);
      rd = toObj(v[0] / l, v[1] / l, v[2] / l);
    } else o = toObj(x, y, 3);
    const t = march(o, rd, 12, world);
    const i = py * N + px;
    let rgb = [30, 30, 30];
    if (t >= 0) {
      const p = [o[0] + rd[0] * t, o[1] + rd[1] * t, o[2] + rd[2] * t];
      const dObj = obj(...p), dFl = floorF(...p), dW = wallF(...p);
      const e = 1e-3;
      const nrm = [world(p[0] + e, p[1], p[2]) - world(p[0] - e, p[1], p[2]), world(p[0], p[1] + e, p[2]) - world(p[0], p[1] - e, p[2]), world(p[0], p[1], p[2] + e) - world(p[0], p[1], p[2] - e)];
      const nl = Math.hypot(...nrm) || 1;
      let lam = Math.max(0, (nrm[0] * Lo[0] + nrm[1] * Lo[1] + nrm[2] * Lo[2]) / nl);
      const so = [p[0] + nrm[0] / nl * 3e-3, p[1] + nrm[1] / nl * 3e-3, p[2] + nrm[2] / nl * 3e-3];
      if (lam > 0 && march(so, Lo, 6, world) >= 0) lam *= 0.25; // shadow
      let base;
      if (dObj <= Math.min(dFl, dW) + 1e-3) {
        h[i] = persp ? persp - t * (-toCam(rd)) : 3 - t; mask[i] = 1; // height = closeness to the camera
        if (!persp) { const ob = toObj(x, y, -3), ib = [-rd[0], -rd[1], -rd[2]]; const tb = march(ob, ib, 12, obj); if (tb >= 0) hb[i] = -3 + tb; } // far side of the object
        base = albedo ? albedo(p[0], p[1], p[2], color) : color;
        alb.set(base, i * 3);
      } else if (dFl < dW) base = [196, 176, 150]; // wooden table
      else base = [228, 226, 220]; // wall
      const sh = 0.35 + 0.65 * lam;
      rgb = base.map((c) => Math.max(0, Math.min(255, c * sh + noise() * 6)));
    }
    photoPx.set([rgb[0], rgb[1], rgb[2], 255], i * 4);
  }
  return { N, h, mask, photo: photoPx, alb, hb };
}
