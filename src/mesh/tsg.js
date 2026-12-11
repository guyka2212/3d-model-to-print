// TripoSG (VAST-AI-Research, MIT): one photo → a detailed closed 3D shape, with a rectified-flow
// diffusion transformer over a "vecset" latent and an SDF decoder. Shape only (no colours: those
// come from the photo, see finishMesh in tsr.js). This file holds the parts that don't need the
// network: the input image, the flow schedule and the surface extraction.
import { densityGrid, smoothDensity, surfaceNets, keepMainBodies, smoothMesh, finishMesh } from './tsr.js';

export const TSG_SIZE = 224;
export const TSG_TOKENS = 2048;
export const TSG_CHANNELS = 64;
export const TSG_RADIUS = 1.005;
export const TSG_GUIDANCE = 7;

/**
 * The model's input: the cut-out on WHITE, cropped square around the subject with 10% padding,
 * then (as its image processor does) shortest side 256 and a centre crop of 224.
 * @returns {Float32Array} [3,224,224] RGB 0..1 (the ImageNet normalisation is inside the graph)
 */
export function prepareTsgImage(img, mask, pad = 1.2) {
  const W = img.width, H = img.height, S = TSG_SIZE, full = 256, off = (full - S) / 2;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (mask.data[y * W + x] >= 0.5) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) throw new Error('No subject found in the photo (empty cut-out).');
  const side = Math.max(x1 - x0 + 1, y1 - y0 + 1) * pad, cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2;
  const ss = Math.max(1, Math.min(4, Math.ceil(side / full)));
  const out = new Float32Array(3 * S * S);
  for (let v = 0; v < S; v++) for (let u = 0; u < S; u++) {
    let r = 0, g = 0, b = 0;
    for (let a = 0; a < ss; a++) for (let c = 0; c < ss; c++) {
      const px = cx + ((u + off + (c + 0.5) / ss) / full - 0.5) * side, py = cy + ((v + off + (a + 0.5) / ss) / full - 0.5) * side;
      const xi = Math.floor(px), yi = Math.floor(py);
      let al = 0, cr = 1, cg = 1, cb = 1;
      if (xi >= 0 && yi >= 0 && xi < W && yi < H) {
        const i = yi * W + xi;
        al = Math.min(1, Math.max(0, mask.data[i]));
        cr = img.data[4 * i] / 255; cg = img.data[4 * i + 1] / 255; cb = img.data[4 * i + 2] / 255;
      }
      r += cr * al + (1 - al); g += cg * al + (1 - al); b += cb * al + (1 - al);
    }
    const n = ss * ss, k = v * S + u;
    out[k] = r / n; out[S * S + k] = g / n; out[2 * S * S + k] = b / n;
  }
  return out;
}

/** standard normal noise for the starting latent (seeded, so a photo gives the same shape again) */
export function tsgNoise(seed = 42) {
  let s = seed >>> 0;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return (s + 0.5) / 4294967296; };
  const lat = new Float32Array(TSG_TOKENS * TSG_CHANNELS);
  for (let i = 0; i < lat.length; i += 2) {
    const r = Math.sqrt(-2 * Math.log(rnd())), t = 2 * Math.PI * rnd();
    lat[i] = r * Math.cos(t); lat[i + 1] = r * Math.sin(t);
  }
  return lat;
}

/**
 * The flow: sigma from 1 to 0 in `steps` equal steps, `velocity(latents2, t)` is the transformer on
 * the batch [unconditional (zero image), conditional] at timestep t = 1000·sigma. Guidance 7.
 * Note the sign: this model predicts (data − noise), so the update ADDS (sigma − next)·v.
 * @param {(lat2: Float32Array, t: number) => Promise<Float32Array>} velocity [2,2048,64] → [2,2048,64]
 */
export async function tsgFlow(velocity, { steps = 25, seed = 42, guidance = TSG_GUIDANCE, onProgress } = {}) {
  const lat = tsgNoise(seed), n = lat.length, l2 = new Float32Array(2 * n);
  for (let i = 0; i < steps; i++) {
    const s0 = 1 - i / steps, s1 = 1 - (i + 1) / steps;
    l2.set(lat); l2.set(lat, n);
    const v = await velocity(l2, 1000 * s0);
    for (let q = 0; q < n; q++) { const vu = v[q]; lat[q] += (s0 - s1) * (vu + guidance * (v[n + q] - vu)); }
    onProgress?.((i + 1) / steps);
  }
  return lat;
}

/**
 * The surface: the SDF decoder (outside-positive) sampled coarse-to-fine over ±1.005, the zero
 * level as a closed smooth mesh, then the shared finish (photo colours, levelling, millimetres).
 * TripoSG's frame: the photo's camera on +Z, Y up, the photo's right = +X. Converted to TripoSR's
 * (camera on +X, Z up, right = +Y) at half the size, so both go through the same finish.
 * @param {(pts: Float32Array) => Promise<Float32Array>} sdf at points (xyz…), ≤ 8192 per call
 */
export async function tsgMesh(sdf, { resolution = 192, smooth = 1, sizeMm = 100, photo = null, onProgress } = {}) {
  const decode = async (pts) => { const d = await sdf(pts), o = new Float32Array(d.length); for (let i = 0; i < d.length; i++) o[i] = -d[i]; return { density: o }; };
  const g = await densityGrid(decode, resolution, (f) => onProgress?.(0.95 * f), { radius: TSG_RADIUS, level: 0, batch: 8192 });
  const field = smooth > 0 ? smoothDensity(g.grid, resolution, smooth, true) : g.grid;
  let m = surfaceNets(field, resolution, 0, g.step, -TSG_RADIUS);
  if (!m.indices.length) throw new Error('The AI found no solid object in the photo.');
  m = keepMainBodies(m.positions, m.indices);
  const S = smoothMesh(m.positions, m.indices, 2);
  // too small a shape means the model didn't recognise one (it fills its box when it does)
  let ext = 0;
  for (let q = 0; q < 3; q++) { let lo = Infinity, hi = -Infinity; for (let v = q; v < S.length; v += 3) { lo = Math.min(lo, S[v]); hi = Math.max(hi, S[v]); } ext = Math.max(ext, hi - lo); }
  if (ext < 1) throw new Error('The detailed 3D AI could not make out a clear shape in this photo.');
  const P = new Float32Array(S.length);
  for (let v = 0; v < S.length; v += 3) { P[v] = 0.5 * S[v + 2]; P[v + 1] = 0.5 * S[v]; P[v + 2] = 0.5 * S[v + 1]; }
  onProgress?.(1);
  // no network colours: a neutral grey that the photo-matching gain turns into the photo's average
  const grey = new Float32Array(P.length).fill(0.5);
  return finishMesh(P, m.indices, grey, photo, sizeMm);
}
