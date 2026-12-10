// Fidelity test: render ground-truth objects → simulate the AI depth + mask → build the
// PrintForge mesh → rasterise it from the same view → score how close it is.
//   npm run fidelity -- [sphere,box,...] [--style=object] [--png]
// Columns: IoU% outline overlap · shape% height error (after depth-scale fit, % of range)
//          rim% the same near the outline · normal° mean surface-angle error.
// Stress the simulated AI with env vars:
//   PF_FAKEBLUR=0.03 (edge blur, fraction of image) PF_PASSES=1 (blur shape)
//   PF_SHIFT=-2 / 2 (AI mask tighter / looser than the depth edge, px)
//   PF_FLOOR=1 (object standing on a table)  PF_N=640 (image size)  PF_P='{"detail":1}' (style params)
// --png writes ground truth | model shaded side by side to tools/fidelity/out/ (needs Python + Pillow).
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { SCENES, render, fakeAIDepth, fakeAIMask } from './scenes.mjs';
import { generateMesh, defaultParams } from '../../src/mesh/generate.js';
import { resample } from '../../src/image/process.js';
import { PLANS } from '../../src/ai/classify.js';
// what the recogniser says each test photo shows (tools/classify/test.mjs on the real/photos renders)
const SEEN = { sphere: 'round', box: 'box', carton: 'box', cartonP: 'box', can: 'cylinder', cone: 'round', donut: 'ring', figure: 'person', mushroom: 'plant', car: 'vehicle', house: 'building', mug: 'cylinder' };

const args = process.argv.slice(2);
const AUTO = args.includes('--auto');
const only = args.find((a) => !a.startsWith('--'));
const styleArg = (args.find((a) => a.startsWith('--style=')) || '').slice(8);
const png = args.includes('--png');
const N0 = +(process.env.PF_N || 320);
if (process.env.PF_SMO) globalThis.__PF_SMO = +process.env.PF_SMO;
const REAL = process.env.PF_REAL || '', REALQ = process.env.PF_REALQ || 'best';
const OUT = new URL('./out/', import.meta.url).pathname;
execFileSync('mkdir', ['-p', OUT]);

function rasterise(positions, res, colors = null) {
  let x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i < positions.length; i += 3) { x1 = Math.max(x1, positions[i]); y1 = Math.max(y1, positions[i + 1]); }
  const gw = Math.ceil(x1 / res) + 2, gh = Math.ceil(y1 / res) + 2;
  const z = new Float32Array(gw * gh).fill(-1), zlo = new Float32Array(gw * gh).fill(1e9), col = colors ? new Float32Array(gw * gh * 3) : null;
  for (let t = 0; t < positions.length; t += 9) {
    const ax = positions[t] / res, ay = positions[t + 1] / res, az = positions[t + 2];
    const bx = positions[t + 3] / res, by = positions[t + 4] / res, bz = positions[t + 5];
    const cx = positions[t + 6] / res, cy = positions[t + 7] / res, cz = positions[t + 8];
    const den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(den) < 1e-12) continue; // vertical wall
    for (let y = Math.max(0, Math.floor(Math.min(ay, by, cy))); y <= Math.min(gh - 1, Math.ceil(Math.max(ay, by, cy))); y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, bx, cx))); x <= Math.min(gw - 1, Math.ceil(Math.max(ax, bx, cx))); x++) {
        const px = x + 0.5, py = y + 0.5;
        const w1 = ((by - cy) * (px - cx) + (cx - bx) * (py - cy)) / den, w2 = ((cy - ay) * (px - cx) + (ax - cx) * (py - cy)) / den, w3 = 1 - w1 - w2;
        if (w1 < -1e-6 || w2 < -1e-6 || w3 < -1e-6) continue;
        const zz = w1 * az + w2 * bz + w3 * cz;
        if (zz < zlo[y * gw + x]) zlo[y * gw + x] = zz;
        if (zz > z[y * gw + x]) { z[y * gw + x] = zz; if (col) for (let q = 0; q < 3; q++) col[(y * gw + x) * 3 + q] = w1 * colors[t + q] + w2 * colors[t + 3 + q] + w3 * colors[t + 6 + q]; }
      }
  }
  return { gw, gh, z, zlo, col };
}

function shade(hmm, ok, gw, gh, res, color) {
  const L = [-0.45, 0.6, 0.66].map((c) => c / Math.hypot(-0.45, 0.6, 0.66));
  const img = new Uint8Array(gw * gh * 3).fill(240);
  for (let y = 1; y < gh - 1; y++) for (let x = 1; x < gw - 1; x++) {
    const k = y * gw + x; if (!ok[k]) continue;
    const g = (a, b) => (ok[a] && ok[b] ? (hmm[a] - hmm[b]) / (2 * res) : 0);
    const nx = -g(k + 1, k - 1), ny = -g(k + gw, k - gw), nz = 1, n = Math.hypot(nx, ny, nz);
    const sh = 0.3 + 0.7 * Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / n);
    const row = gh - 1 - y; // image up = +y
    for (let c = 0; c < 3; c++) img[(row * gw + x) * 3 + c] = color[c] * sh;
  }
  return img;
}

// 'ai3d': a full 3D mesh made beforehand by the TripoSR model (PF_TSR=<dir> holding sc_<name>.bin:
// counts, positions, indices, colours; app frame: Z up, the camera looking along +Y). Placed in this
// harness's frame (x right, y up, z toward the camera), scaled and moved onto the cut-out's crop box.
function tsrForEval(name, mask, N, width) {
  const b = readFileSync(`${process.env.PF_TSR}/sc_${name}.bin`);
  const [nv, nt] = new Uint32Array(b.buffer, b.byteOffset, 2);
  const o = b.byteOffset + 8;
  const P = new Float32Array(b.buffer.slice(o, o + nv * 12)), I = new Uint32Array(b.buffer.slice(o + nv * 12, o + nv * 12 + nt * 12));
  const C = new Float32Array(b.buffer.slice(o + nv * 12 + nt * 12, o + nv * 24 + nt * 12));
  let x0 = N, x1 = -1, y0 = N, y1 = -1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (mask[y * N + x] >= 0.5) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cw = Math.min(N - 1, x1 + 4) - Math.max(0, x0 - 4) + 1, mmPerPx = width / (cw - 1);
  const Q = new Float32Array(P.length);
  let mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (let v = 0; v < P.length; v += 3) { Q[v] = P[v]; Q[v + 1] = P[v + 2]; Q[v + 2] = -P[v + 1]; for (let q = 0; q < 3; q++) { mn[q] = Math.min(mn[q], Q[v + q]); mx[q] = Math.max(mx[q], Q[v + q]); } }
  const s = ((x1 - x0 + 1) * mmPerPx) / (mx[0] - mn[0]);
  const ox = (x0 - Math.max(0, x0 - 4)) * mmPerPx, oy = (Math.min(N - 1, y1 + 4) - y1) * mmPerPx;
  for (let v = 0; v < Q.length; v += 3) { Q[v] = (Q[v] - mn[0]) * s + ox; Q[v + 1] = (Q[v + 1] - mn[1]) * s + oy; Q[v + 2] = (Q[v + 2] - mn[2]) * s + 0.01; }
  // swap winding so the triangles keep facing out after the frame change (a reflection-free rotation keeps it)
  return { positions: Q, indices: I, colors: C, mask: null };
}

function evaluate(name, style, pOverride = JSON.parse(process.env.PF_P || "{}")) {
  const sc = SCENES[name];
  let gt, depth, mask;
  if (REAL) {
    // real AI output saved by tools/fidelity/real-ai.cjs for photo-like renders
    const j = JSON.parse(readFileSync(`${REAL}/ai/${name}_${REALQ}.json`, 'utf8'));
    const NN = Math.round(Math.sqrt(readFileSync(`${REAL}/photos/${name}.gt`).length / 4));
    const gth = new Float32Array(readFileSync(`${REAL}/photos/${name}.gt`).buffer.slice(0));
    const msk = new Float32Array(NN * NN), hh = new Float32Array(NN * NN).fill(NaN);
    for (let i = 0; i < gth.length; i++) if (gth[i] > -1e8) { msk[i] = 1; hh[i] = gth[i]; }
    gt = { N: NN, h: hh, mask: msk, photo: new Uint8ClampedArray(readFileSync(`${REAL}/photos/${name}.rgba`).buffer.slice(0)), alb: existsSync(`${REAL}/photos/${name}.alb`) ? new Uint8ClampedArray(readFileSync(`${REAL}/photos/${name}.alb`).buffer.slice(0)) : null };
    if (existsSync(`${REAL}/photos/${name}.gtb`)) { const b = new Float32Array(readFileSync(`${REAL}/photos/${name}.gtb`).buffer.slice(0)); gt.hb = b.map((v) => (v < -1e8 ? NaN : v)); }
    const f32 = (file) => new Float32Array(readFileSync(file).buffer.slice(0));
    depth = resample({ width: j.dw, height: j.dh, data: f32(`${REAL}/ai/${name}_${REALQ}.depth`) }, NN, NN).data;
    mask = resample({ width: j.mw, height: j.mh, data: f32(`${REAL}/ai/${name}_ai.mask`) }, NN, NN).data;
  } else {
    gt = render(sc, N0);
    depth = fakeAIDepth(gt, { blurPct: +(process.env.PF_FAKEBLUR || 0.012), floor: !!process.env.PF_FLOOR, passes: +(process.env.PF_PASSES || 2) });
    mask = fakeAIMask(gt, +(process.env.PF_SHIFT || 0));
  }
  const N = gt.N;
  const src = { imageData: { width: N, height: N, data: gt.photo }, depth: { width: N, height: N, data: depth }, mask: { width: N, height: N, data: mask } };
  const p = style === 'ai3d' ? { width: 80 } : { ...defaultParams(style), ...pOverride };
  const t0 = Date.now();
  const gmesh = style === 'ai3d' ? tsrForEval(name, mask, N, p.width) : generateMesh(style, src, p);
  const positions = new Float32Array(gmesh.indices.length * 3);
  for (let t = 0; t < gmesh.indices.length; t++) positions.set(gmesh.positions.subarray(gmesh.indices[t] * 3, gmesh.indices[t] * 3 + 3), t * 3);
  const ms = Date.now() - t0;
  let colorsX = null;
  if (gmesh.colors) { colorsX = new Float32Array(gmesh.indices.length * 3); for (let t = 0; t < gmesh.indices.length; t++) colorsX.set(gmesh.colors.subarray(gmesh.indices[t] * 3, gmesh.indices[t] * 3 + 3), t * 3); }
  if (gmesh.cuboid) {
    // box mode rebuilt a whole cuboid: a front-view comparison doesn't apply, report its proportions
    const z = gmesh.cuboid.size;
    return { scene: name, style, cuboid: `${gmesh.cuboid.method}: W:D:H = ${z.map((v) => (v / z[2]).toFixed(2)).join(' : ')} (${z.map((v) => v.toFixed(0)).join(' x ')} mm)` };
  }
  // crop box exactly as generate.js does (pad 4), on the cut-out it actually used
  const used = gmesh.mask ? gmesh.mask.data : mask;
  let x0 = N, y0 = N, x1 = -1, y1 = -1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (used[y * N + x] >= 0.5) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  x0 = Math.max(0, x0 - 4); y0 = Math.max(0, y0 - 4); x1 = Math.min(N - 1, x1 + 4); y1 = Math.min(N - 1, y1 + 4);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const res = p.width / 160;
  const { gw, gh, z, zlo, col } = rasterise(positions, res, colorsX);
  const mmPerPx = p.width / (cw - 1);
  // sample ground truth on the raster grid
  const gtb = new Float32Array(gw * gh).fill(NaN), gtz = new Float32Array(gw * gh).fill(NaN), gin = new Uint8Array(gw * gh), gpx = new Int32Array(gw * gh).fill(-1);
  let gmin = Infinity;
  for (let i = 0; i < N * N; i++) if (gt.mask[i]) gmin = Math.min(gmin, gt.h[i]);
  const extentMm = (2 * 1.15 / N) / mmPerPx; // scene units per px → mm conversion factor
  for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
    const px = Math.round(x0 + ((x + 0.5) * res) / mmPerPx), py = Math.round(y0 + (ch - 1) - ((y + 0.5) * res) / mmPerPx);
    if (px < 0 || py < 0 || px >= N || py >= N) continue;
    const i = py * N + px;
    if (gt.mask[i]) { gin[y * gw + x] = 1; gtz[y * gw + x] = (gt.h[i] - gmin) / extentMm; gpx[y * gw + x] = i; if (gt.hb && !Number.isNaN(gt.hb[i])) gtb[y * gw + x] = (gt.hb[i] - gmin) / extentMm; } // mm at true scale
  }
  // footprint IoU
  let I = 0, Un = 0;
  for (let k = 0; k < z.length; k++) { const a = z[k] > 0, b = gin[k]; if (a && b) I++; if (a || b) Un++; }
  // distance to the GT outline (in mm) for a rim band
  const dist = new Float32Array(gw * gh).fill(1e9);
  { const q = []; for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const k = y * gw + x; if (gin[k] && (!gin[k - 1] || !gin[k + 1] || !gin[k - gw] || !gin[k + gw])) { dist[k] = 0; q.push(k); } }
    for (let h = 0; h < q.length; h++) { const k = q[h]; for (const d of [1, -1, gw, -gw]) { const n = k + d; if (n < 0 || n >= dist.length || !gin[n]) continue; if (dist[n] > dist[k] + 1) { dist[n] = dist[k] + 1; q.push(n); } } } }
  const both = []; for (let k = 0; k < z.length; k++) if (gin[k] && z[k] > 0) both.push(k);
  // fit gt ≈ s*gen + c  (shape up to depth scale)
  let sx = 0, sy = 0, sxx = 0, sxy = 0; const n = both.length;
  for (const k of both) { sx += z[k]; sy += gtz[k]; sxx += z[k] * z[k]; sxy += z[k] * gtz[k]; }
  const s = (n * sxy - sx * sy) / (n * sxx - sx * sx), c = (sy - s * sx) / n;
  let gmx = -Infinity, gmn = Infinity; for (const k of both) { gmx = Math.max(gmx, gtz[k]); gmn = Math.min(gmn, gtz[k]); }
  const R = gmx - gmn || 1;
  const rimBand = 0.07 * p.width / res;
  let e2 = 0, er2 = 0, nr = 0;
  const fit = new Float32Array(z.length);
  for (const k of both) { fit[k] = s * z[k] + c; const e = fit[k] - gtz[k]; e2 += e * e; if (dist[k] < rimBand) { er2 += e * e; nr++; } }
  // normal angle error (both in true mm scale)
  let ang = 0, na = 0;
  const okB = new Uint8Array(z.length); for (const k of both) okB[k] = 1;
  for (const k of both) {
    const x = k % gw; if (x < 2 || x > gw - 3 || !okB[k - 1] || !okB[k + 1] || !okB[k - gw] || !okB[k + gw]) continue;
    if (dist[k] < 2) continue;
    const n1 = [-(fit[k + 1] - fit[k - 1]) / (2 * res), -(fit[k + gw] - fit[k - gw]) / (2 * res), 1];
    const n2 = [-(gtz[k + 1] - gtz[k - 1]) / (2 * res), -(gtz[k + gw] - gtz[k - gw]) / (2 * res), 1];
    const d = (n1[0] * n2[0] + n1[1] * n2[1] + 1) / (Math.hypot(...n1) * Math.hypot(...n2));
    ang += Math.acos(Math.min(1, d)) * 180 / Math.PI; na++;
  }
  // colour error vs the object's true colour (no lighting), away from the outline
  // (one overall brightness gain is allowed: a photo's exposure is arbitrary)
  let ce = 0, nc = 0;
  if (col && gt.alb) {
    const use = both.filter((k) => dist[k] >= 3 && gpx[k] >= 0);
    let sab = 0, sbb = 0;
    for (const k of use) for (let q = 0; q < 3; q++) { const m = col[k * 3 + q] * 255; sab += m * gt.alb[gpx[k] * 3 + q]; sbb += m * m; }
    const gain = sbb > 0 ? sab / sbb : 1;
    for (const k of use) for (let q = 0; q < 3; q++) { ce += Math.abs(Math.min(255, col[k * 3 + q] * 255 * gain) - gt.alb[gpx[k] * 3 + q]); nc++; }
  }
  // whole-object volume: per pixel, the solid spans [back, front]; IoU of those spans, with the
  // same depth fit as the front (so a flat-backed relief is judged against the real thickness)
  let vI = 0, vU = 0;
  if (gt.hb) for (let k = 0; k < z.length; k++) {
    const a = gin[k] && !Number.isNaN(gtb[k]), b = z[k] > 0;
    if (!a && !b) continue;
    const gf = a ? gtz[k] : 0, gb = a ? gtb[k] : 0, mf = b ? s * z[k] + c : 0, mb = b ? s * zlo[k] + c : 0;
    const lenG = a ? Math.max(0, gf - gb) : 0, lenM = b ? Math.max(0, Math.abs(mf - mb)) : 0;
    const inter = a && b ? Math.max(0, Math.min(gf, Math.max(mf, mb)) - Math.max(gb, Math.min(mf, mb))) : 0;
    vI += inter; vU += lenG + lenM - inter;
  }
  // depth scale from defaults: true depth range vs model's
  let zmn = Infinity, zmx = -Infinity; for (const k of both) { zmn = Math.min(zmn, z[k]); zmx = Math.max(zmx, z[k]); }
  const r = {
    scene: name, style, iou: I / Un, shape: Math.sqrt(e2 / n) / R * 100, rim: Math.sqrt(er2 / Math.max(1, nr)) / R * 100,
    normal: ang / Math.max(1, na), color: nc ? ce / nc : NaN, vol: vU > 0 ? vI / vU : NaN, depthRatio: (zmx - zmn) / R, tris: positions.length / 9, ms,
  };
  if (png) {
    const okG = new Uint8Array(z.length); for (let k = 0; k < z.length; k++) okG[k] = gin[k];
    const okM = new Uint8Array(z.length); for (let k = 0; k < z.length; k++) okM[k] = z[k] > 0 ? 1 : 0;
    const zz = new Float32Array(z.length); for (let k = 0; k < z.length; k++) zz[k] = okM[k] ? s * z[k] + c : 0;
    const A = shade(gtz, okG, gw, gh, res, sc.color), B = shade(zz, okM, gw, gh, res, sc.color);
    const W2 = gw * 2 + 8, img = new Uint8Array(W2 * gh * 3).fill(255);
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) for (let ch2 = 0; ch2 < 3; ch2++) {
      img[(y * W2 + x) * 3 + ch2] = A[(y * gw + x) * 3 + ch2]; img[(y * W2 + x + gw + 8) * 3 + ch2] = B[(y * gw + x) * 3 + ch2];
    }
    if (col && gt.alb) { // colour check: model colours | true colours
      const C = new Uint8Array(W2 * gh * 3).fill(255);
      for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const k = y * gw + x, row = gh - 1 - y;
        if (z[k] > 0) for (let q = 0; q < 3; q++) C[(row * W2 + x) * 3 + q] = col[k * 3 + q] * 255;
        if (gpx[k] >= 0) for (let q = 0; q < 3; q++) C[(row * W2 + x + gw + 8) * 3 + q] = gt.alb[gpx[k] * 3 + q]; }
      writeFileSync(`${OUT}${name}_${style}_col.rgb`, C);
      execFileSync('python3', ['-c', `from PIL import Image;Image.frombytes('RGB',(${W2},${gh}),open('${OUT}${name}_${style}_col.rgb','rb').read()).resize((${W2 * 2},${gh * 2})).save('${OUT}${name}_${style}_col.png')`]);
    }
    const raw = `${OUT}${name}_${style}.rgb`;
    writeFileSync(raw, img);
    execFileSync('python3', ['-c', `from PIL import Image;Image.frombytes('RGB',(${W2},${gh}),open('${raw}','rb').read()).resize((${W2 * 2},${gh * 2})).save('${OUT}${name}_${style}.png')`]);
  }
  return r;
}

const names = (only ? only.split(',') : Object.keys(SCENES)).filter((nm) => !REAL || existsSync(`${REAL}/ai/${nm}_${REALQ}.json`));
const rows = [];
for (const nm of names) {
  if (AUTO) { const plan = PLANS[SEEN[nm]]; rows.push(evaluate(nm, plan.style, { ...plan.params, ...JSON.parse(process.env.PF_P || '{}') })); continue; }
  for (const st of styleArg ? [styleArg] : SCENES[nm].style) rows.push(evaluate(nm, st));
}
const f = (v, d = 1) => v.toFixed(d).padStart(6);
console.log('scene     style      IoU%   shape%  rim%   normal°  depthRatio colourErr volIoU%');
for (const r of rows) console.log(r.cuboid ? `${r.scene.padEnd(9)} ${r.style.padEnd(9)}  full 3D box, ${r.cuboid}` : `${r.scene.padEnd(9)} ${r.style.padEnd(9)} ${f(r.iou * 100)} ${f(r.shape)} ${f(r.rim)} ${f(r.normal)}   ${f(r.depthRatio, 2)}  ${f(r.color)}  ${f(r.vol * 100)}`);
const scored = rows.filter((r) => !r.cuboid);
const avg = (k) => scored.reduce((a, r) => a + r[k], 0) / Math.max(1, scored.length);
console.log(`AVERAGE             ${f(avg('iou') * 100)} ${f(avg('shape'))} ${f(avg('rim'))} ${f(avg('normal'))}           ${f(avg('color'))}  ${f(avg('vol') * 100)}`);
writeFileSync(OUT + 'last.json', JSON.stringify(rows, null, 1));
