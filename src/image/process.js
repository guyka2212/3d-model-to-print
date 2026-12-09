// Image helpers: loading, resampling, fallbacks when AI is unavailable,
// blurs and a distance transform used to "inflate" silhouettes.

export const IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'webp', 'bmp', 'gif', 'avif', 'svg', 'ico', 'tif', 'tiff', 'heic'];

/**
 * Load any browser-decodable image file into a canvas no larger than maxSide.
 * Small images are upscaled (with high-quality smoothing) to at least minSide,
 * so the cut-out and depth have enough pixels for smooth outlines.
 */
export async function loadImageFile(file, maxSide = 1024, minSide = 800) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();
    let w = img.naturalWidth || 512, h = img.naturalHeight || 512;
    const long = Math.max(w, h);
    const s = long > maxSide ? maxSide / long : long < minSide ? minSide / long : 1;
    w = Math.max(1, Math.round(w * s)); h = Math.max(1, Math.round(h * s));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);
    const imageData = ctx.getImageData(0, 0, w, h);
    // Does it carry real transparency? (PNG/WebP cut-outs)
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) if (imageData.data[i] < 250) transparent++;
    const hasAlpha = transparent > w * h * 0.02;
    return { canvas, imageData, width: w, height: h, hasAlpha };
  } catch {
    throw new Error(`Your browser can't decode "${file.name}". Try PNG, JPG or WebP.`);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function canvasToBlob(canvas, type = 'image/png') {
  return new Promise((res) => canvas.toBlob(res, type, 0.95));
}

/** A field is { width, height, data: Float32Array } */
export function makeField(width, height, fill = 0) {
  const data = new Float32Array(width * height);
  if (fill) data.fill(fill);
  return { width, height, data };
}

/** Bilinear resample of a scalar field. */
export function resample(field, w, h) {
  const out = makeField(w, h);
  const { width: sw, height: sh, data } = field;
  for (let y = 0; y < h; y++) {
    const fy = h === 1 ? 0 : (y / (h - 1)) * (sh - 1);
    const y0 = Math.floor(fy), y1 = Math.min(sh - 1, y0 + 1), ty = fy - y0;
    for (let x = 0; x < w; x++) {
      const fx = w === 1 ? 0 : (x / (w - 1)) * (sw - 1);
      const x0 = Math.floor(fx), x1 = Math.min(sw - 1, x0 + 1), tx = fx - x0;
      const a = data[y0 * sw + x0], b = data[y0 * sw + x1];
      const c = data[y1 * sw + x0], d = data[y1 * sw + x1];
      out.data[y * w + x] = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty;
    }
  }
  return out;
}

/** Luminance 0..1 from ImageData (alpha composited on white). */
export function luminance(imageData) {
  const { width, height, data } = imageData;
  const f = makeField(width, height);
  for (let i = 0; i < width * height; i++) {
    const a = data[i * 4 + 3] / 255;
    const r = data[i * 4] * a + 255 * (1 - a);
    const g = data[i * 4 + 1] * a + 255 * (1 - a);
    const b = data[i * 4 + 2] * a + 255 * (1 - a);
    f.data[i] = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return f;
}

export function alphaField(imageData) {
  const { width, height, data } = imageData;
  const f = makeField(width, height);
  for (let i = 0; i < width * height; i++) f.data[i] = data[i * 4 + 3] / 255;
  return f;
}

/** Separable box blur, `passes` times (≈ gaussian). */
export function blur(field, radius, passes = 2) {
  if (radius < 1) return field;
  const { width: w, height: h } = field;
  let src = Float32Array.from(field.data);
  let tmp = new Float32Array(w * h);
  const r = Math.round(radius);
  for (let p = 0; p < passes; p++) {
    for (let y = 0; y < h; y++) {
      let acc = 0;
      const row = y * w;
      for (let x = -r; x <= r; x++) acc += src[row + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) {
        tmp[row + x] = acc / (2 * r + 1);
        acc += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) {
        src[y * w + x] = acc / (2 * r + 1);
        acc += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x];
      }
    }
  }
  return { width: w, height: h, data: src };
}

/**
 * Heuristic background mask used when the AI model can't load:
 * estimates the background colour from the image border and flood-fills
 * everything connected to the border that is close to it.
 */
export function heuristicMask(imageData, tolerance = 0.12) {
  const { width: w, height: h, data } = imageData;
  const samples = [];
  const push = (x, y) => { const i = (y * w + x) * 4; samples.push([data[i], data[i + 1], data[i + 2]]); };
  for (let x = 0; x < w; x += Math.max(1, (w / 64) | 0)) { push(x, 0); push(x, h - 1); }
  for (let y = 0; y < h; y += Math.max(1, (h / 64) | 0)) { push(0, y); push(w - 1, y); }
  const med = [0, 1, 2].map((c) => samples.map((s) => s[c]).sort((a, b) => a - b)[samples.length >> 1]);
  const tol = tolerance * 441;
  const bg = new Uint8Array(w * h);
  const close = (i) => {
    const dr = data[i * 4] - med[0], dg = data[i * 4 + 1] - med[1], db = data[i * 4 + 2] - med[2];
    return Math.sqrt(dr * dr + dg * dg + db * db) < tol;
  };
  const stack = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !close(i)) continue;
    bg[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  const f = makeField(w, h);
  let fg = 0;
  for (let i = 0; i < w * h; i++) { f.data[i] = bg[i] ? 0 : 1; fg += f.data[i]; }
  // If nearly everything is "background" or "foreground", the guess failed: keep all.
  if (fg < w * h * 0.03 || fg > w * h * 0.97) f.data.fill(1);
  return f;
}

/** Depth fallback without AI: blurred luminance mixed with a dome over the subject. */
export function heuristicDepth(imageData, mask) {
  const lum = blur(luminance(imageData), Math.max(1, imageData.width / 200), 2);
  const dt = distanceTransform(mask, 0.5);
  const dome = normalize(dt);
  const out = makeField(lum.width, lum.height);
  for (let i = 0; i < out.data.length; i++) out.data[i] = 0.55 * Math.sqrt(dome.data[i]) + 0.45 * lum.data[i];
  return out;
}

export function normalize(field, mask = null) {
  let min = Infinity, max = -Infinity;
  const d = field.data;
  for (let i = 0; i < d.length; i++) {
    if (mask && mask.data[i] < 0.5) continue;
    if (d[i] < min) min = d[i];
    if (d[i] > max) max = d[i];
  }
  if (!isFinite(min)) { min = 0; max = 1; }
  const r = max - min || 1;
  const out = makeField(field.width, field.height);
  for (let i = 0; i < d.length; i++) out.data[i] = Math.min(1, Math.max(0, (d[i] - min) / r));
  return out;
}

/** Chamfer (3-4) distance transform from the mask edge, in pixels. */
export function distanceTransform(mask, threshold = 0.5, borderIsOutside = true) {
  const { width: w, height: h } = mask;
  const INF = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mask.data[i] >= threshold ? INF : 0;
  // pixels on the image border count as touching the outside
  if (borderIsOutside) for (let x = 0; x < w; x++) { d[x] = Math.min(d[x], mask.data[x] >= threshold ? 1 : 0); d[(h - 1) * w + x] = Math.min(d[(h - 1) * w + x], mask.data[(h - 1) * w + x] >= threshold ? 1 : 0); }
  if (borderIsOutside) for (let y = 0; y < h; y++) { d[y * w] = Math.min(d[y * w], mask.data[y * w] >= threshold ? 1 : 0); d[y * w + w - 1] = Math.min(d[y * w + w - 1], mask.data[y * w + w - 1] >= threshold ? 1 : 0); }
  const a = 1, b = Math.SQRT2;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; let v = d[i]; if (!v) continue;
    if (x > 0) v = Math.min(v, d[i - 1] + a);
    if (y > 0) { v = Math.min(v, d[i - w] + a); if (x > 0) v = Math.min(v, d[i - w - 1] + b); if (x < w - 1) v = Math.min(v, d[i - w + 1] + b); }
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; let v = d[i]; if (!v) continue;
    if (x < w - 1) v = Math.min(v, d[i + 1] + a);
    if (y < h - 1) { v = Math.min(v, d[i + w] + a); if (x < w - 1) v = Math.min(v, d[i + w + 1] + b); if (x > 0) v = Math.min(v, d[i + w - 1] + b); }
    d[i] = v;
  }
  return { width: w, height: h, data: d };
}

/** Keep only the largest connected blob (removes AI speckles), then fill holes. */
export function cleanMask(mask, threshold = 0.5) {
  const { width: w, height: h } = mask;
  const label = new Int32Array(w * h).fill(-1);
  let best = -1, bestSize = 0, n = 0;
  const stack = [];
  for (let s = 0; s < w * h; s++) {
    if (label[s] !== -1 || mask.data[s] < threshold) continue;
    let size = 0;
    stack.push(s); label[s] = n;
    while (stack.length) {
      const i = stack.pop(); size++;
      const x = i % w, y = (i / w) | 0;
      const nb = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1];
      for (const j of nb) if (j >= 0 && label[j] === -1 && mask.data[j] >= threshold) { label[j] = n; stack.push(j); }
    }
    if (size > bestSize) { bestSize = size; best = n; }
    n++;
  }
  const out = makeField(w, h);
  if (best < 0) { out.data.fill(1); return out; }
  for (let i = 0; i < w * h; i++) out.data[i] = label[i] === best ? 1 : 0;
  // fill holes: background not reachable from the border becomes foreground
  const outside = new Uint8Array(w * h);
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const i = stack.pop();
    if (outside[i] || out.data[i]) continue;
    outside[i] = 1;
    const x = i % w, y = (i / w) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  // fill only small enclosed holes (AI speckles); big ones are real (a donut, a mug handle,
  // the gap between legs) and stay open
  const maxHole = Math.max(64, bestSize * 0.015);
  const seen = new Uint8Array(w * h);
  for (let s = 0; s < w * h; s++) {
    if (outside[s] || out.data[s] || seen[s]) continue;
    const comp = [];
    stack.push(s); seen[s] = 1;
    while (stack.length) {
      const i = stack.pop(); comp.push(i);
      const x = i % w, y = (i / w) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, y > 0 ? i - w : -1, y < h - 1 ? i + w : -1]) {
        if (j >= 0 && !seen[j] && !outside[j] && !out.data[j]) { seen[j] = 1; stack.push(j); }
      }
    }
    if (comp.length <= maxHole) for (const i of comp) out.data[i] = 1;
  }
  return out;
}

/** Render a scalar field as a grayscale data URL (for previews). */
export function fieldToDataURL(field, maskField = null) {
  const c = document.createElement('canvas');
  c.width = field.width; c.height = field.height;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(field.width, field.height);
  for (let i = 0; i < field.data.length; i++) {
    const v = Math.round(field.data[i] * 255);
    const m = maskField ? maskField.data[i] : 1;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = m >= 0.5 ? 255 : 40;
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL();
}

/**
 * Spread depth values so the subject uses the full height range.
 * Mixes linear (percentile-stretched) and histogram-equalised depth.
 * Without this, a big jump between subject and background squashes all the
 * detail *inside* the subject into a sliver of the height range.
 */
export function equalizeDepth(field, mask = null, amount = 0.6) {
  const d = field.data;
  const vals = [];
  for (let i = 0; i < d.length; i++) if (!mask || mask.data[i] >= 0.5) vals.push(d[i]);
  if (vals.length < 4) return normalize(field);
  vals.sort((a, b) => a - b);
  const q = (p) => vals[Math.min(vals.length - 1, Math.max(0, Math.round(p * (vals.length - 1))))];
  const lo = q(0.01), hi = q(0.99), r = hi - lo || 1;
  // CDF lookup via binary search on the sorted values
  const cdf = (v) => {
    let a = 0, b = vals.length;
    while (a < b) { const m = (a + b) >> 1; if (vals[m] < v) a = m + 1; else b = m; }
    return a / vals.length;
  };
  const out = makeField(field.width, field.height);
  for (let i = 0; i < d.length; i++) {
    const lin = Math.min(1, Math.max(0, (d[i] - lo) / r));
    out.data[i] = (1 - amount) * lin + amount * cdf(d[i]);
  }
  return out;
}

/** High-pass of image brightness (fine printed detail: text, tape, labels), roughly -1..1. */
export function textureDetail(imageData, radius) {
  const lum = luminance(imageData);
  const low = blur(lum, Math.max(1, radius), 2);
  const out = makeField(lum.width, lum.height);
  for (let i = 0; i < out.data.length; i++) out.data[i] = Math.max(-1, Math.min(1, (lum.data[i] - low.data[i]) * 4));
  return out;
}

/** Convex hull (monotone chain) of mask pixels → new mask with perfectly straight edges. */
export function convexHullMask(mask, threshold = 0.5) {
  const { width: w, height: h } = mask;
  const pts = [];
  for (let y = 0; y < h; y++) {
    let first = -1, last = -1;
    for (let x = 0; x < w; x++) if (mask.data[y * w + x] >= threshold) { if (first < 0) first = x; last = x; }
    if (first >= 0) { pts.push([first, y], [last + 1, y], [first, y + 1], [last + 1, y + 1]); }
  }
  const out = makeField(w, h);
  if (pts.length < 3) return out;
  pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const p of pts) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop(); lower.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop(); upper.push(p); }
  const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
  // orientation-independent: the centroid is inside, so its edge-distance sign is "inside"
  const sd = (px, py, i) => {
    const a = hull[i], b = hull[(i + 1) % hull.length];
    const ex = b[0] - a[0], ey = b[1] - a[1], len = Math.hypot(ex, ey) || 1;
    return ((px - a[0]) * ey - (py - a[1]) * ex) / len;
  };
  let cx = 0, cy = 0;
  for (const p of hull) { cx += p[0]; cy += p[1]; }
  cx /= hull.length; cy /= hull.length;
  const sign = sd(cx, cy, 0) >= 0 ? 1 : -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let minD = Infinity;
    for (let i = 0; i < hull.length; i++) minD = Math.min(minD, sign * sd(x + 0.5, y + 0.5, i));
    out.data[y * w + x] = Math.min(1, Math.max(0, minD + 0.5)); // anti-aliased edge
  }
  return out;
}

/** The AI mask covers some background past the depth's own edge: give those pixels the depth of the nearest real subject pixel. */
function fillOutside(field, m, m0, w, h) {
  const out = Float32Array.from(field), done = new Uint8Array(w * h), q = [];
  for (let i = 0; i < w * h; i++) if (m[i] >= 0.5) { done[i] = 1; q.push(i); }
  for (let k = 0; k < q.length; k++) {
    const i = q[k], x = i % w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
      if (j < 0 || j >= w * h || done[j] || m0[j] < 0.5) continue;
      done[j] = 1; out[j] = out[i]; q.push(j);
    }
  }
  return out;
}

/**
 * Remove background "bleed" from AI depth along the subject's outline.
 * A depth network's output near an edge is roughly a blur of subject depth and
 * background depth: d = K*(m·s + (1-m)·bg). We estimate bg from clean background
 * (a local plane, so tables and floors work), and from the halo the subject leaves
 * on the background we measure both the blur radius and how far the AI mask sits
 * from the depth's own edge. Then we subtract the background's share and divide by
 * the blurred (aligned) mask, which gives back the subject's own depth right up to
 * the edge, for any shape and thickness. A sharp depth map is left as it is.
 * @param {{width,height,data}} depth  0..1, near = high
 * @param {{width,height,data}} mask   0..1 subject mask (same size)
 * @returns {{field, radius:number, shift:number}} radius -1 = no background to measure
 */
export function unbleedDepth(depth, mask, fixed = null) {
  const { width: w, height: h } = depth;
  const n = w * h, size = Math.max(w, h);
  if (!fixed && size > 260) {
    // measure on a small copy (fast), then correct once at full size
    const f = 240 / size, sw = Math.max(8, Math.round(w * f)), sh = Math.max(8, Math.round(h * f));
    const est = unbleedDepth(resample(depth, sw, sh), resample(mask, sw, sh));
    if (est.radius <= 0) return { field: depth, radius: est.radius, shift: 0, bg: est.bg ? resample(est.bg, w, h) : null };
    return unbleedDepth(depth, mask, { radius: Math.max(1, Math.round(est.radius / f)), shift: Math.round(est.shift / f), passes: est.passes, bg: resample(est.bg, w, h).data });
  }
  const d = depth.data, m0 = Float32Array.from(mask.data, (v) => Math.min(1, Math.max(0, v)));
  const maxR = Math.max(2, Math.round(size * 0.035));
  const maxShift = Math.max(1, Math.round(size * 0.01));
  const hard = { width: w, height: h, data: Float32Array.from(m0, (v) => (v >= 0.5 ? 1 : 0)) };
  const dtOut = distanceTransform({ width: w, height: h, data: Float32Array.from(m0, (v) => (v >= 0.5 ? 0 : 1)) }, 0.5, false).data; // distance to the subject
  const dtIn = distanceTransform(hard, 0.5).data;
  // mask moved out (s > 0) or in (s < 0) by s pixels, anti-aliased
  const shifted = (sft) => {
    if (!sft) return m0;
    const o = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const sd = m0[i] >= 0.5 ? dtIn[i] - 0.5 : 0.5 - dtOut[i]; // signed distance, + inside
      o[i] = Math.min(1, Math.max(0, sd + sft + 0.5));
    }
    return o;
  };

  let bg = fixed && fixed.bg;
  if (!bg) {
    const wb = makeField(w, h), db = makeField(w, h);
    let bgSum = 0, bgN = 0;
    for (let i = 0; i < n; i++) if (m0[i] < 0.5 && dtOut[i] > 2.5 * maxR + maxShift) { wb.data[i] = 1; db.data[i] = d[i]; bgSum += d[i]; bgN++; }
    if (bgN < n * 0.02) return { field: depth, radius: -1, shift: 0, bg: null }; // subject fills the frame: can't tell
    const bgGlobal = bgSum / bgN;
    const R = Math.max(4 * maxR, Math.round(size * 0.08));
    // local plane fit (first-order normalised convolution), so a sloping table or
    // floor is continued correctly under the subject instead of being averaged
    const sc = 1 / size;
    const X = (i) => (i % w) * sc, Y = (i) => ((i / w) | 0) * sc;
    const mk = (f) => { const o = makeField(w, h); for (let i = 0; i < n; i++) if (wb.data[i]) o.data[i] = f(i); return blur(o, R, 2).data; };
    const S1 = blur(wb, R, 2).data, Sx = mk(X), Sy = mk(Y), Sxx = mk((i) => X(i) * X(i)), Sxy = mk((i) => X(i) * Y(i)), Syy = mk((i) => Y(i) * Y(i));
    const Sd = blur(db, R, 2).data, Sxd = mk((i) => X(i) * d[i]), Syd = mk((i) => Y(i) * d[i]);
    const det3 = (a) => a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1]) - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0]) + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
    bg = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const s1 = S1[i];
      if (s1 < 0.02) { bg[i] = bgGlobal; continue; }
      const x = X(i), y = Y(i); // moments centred on this pixel → plane value here
      const mx = Sx[i] - x * s1, my = Sy[i] - y * s1;
      const mxx = Sxx[i] - 2 * x * Sx[i] + x * x * s1, myy = Syy[i] - 2 * y * Sy[i] + y * y * s1;
      const mxy = Sxy[i] - x * Sy[i] - y * Sx[i] + x * y * s1;
      const md = Sd[i], mxd = Sxd[i] - x * Sd[i], myd = Syd[i] - y * Sd[i];
      const D = det3([[s1, mx, my], [mx, mxx, mxy], [my, mxy, myy]]);
      const v = Math.abs(D) < 1e-14 * s1 * s1 * s1 ? NaN : det3([[md, mx, my], [mxd, mxx, mxy], [myd, mxy, myy]]) / D;
      bg[i] = Number.isFinite(v) ? v : md / s1;
    }
  }
  // subject depth range, from pixels well inside
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i < n; i++) if (dtIn[i] > maxR * 2) { lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }
  if (!(hi > lo)) for (let i = 0; i < n; i++) if (m0[i] >= 0.5) { lo = Math.min(lo, d[i]); hi = Math.max(hi, d[i]); }
  if (!(hi > lo)) return { field: depth, radius: 0, shift: 0, bg: { width: w, height: h, data: bg } };
  const pad = (hi - lo) * 2;

  const correct = (r, m, passes = 2) => {
    if (r < 1) return d;
    const bgBl = blur({ width: w, height: h, data: Float32Array.from(bg, (v, i) => (1 - m[i]) * v) }, r, passes).data;
    const mBl = blur({ width: w, height: h, data: m }, r, passes).data;
    const out = Float32Array.from(d);
    for (let i = 0; i < n; i++) {
      if (m[i] < 0.5 || mBl[i] > 0.995) continue; // (the hypothesis mask; outside m0 it only matters for scoring)
      let v = (d[i] - bgBl[i]) / Math.max(mBl[i], 0.2);
      // the subject is never much farther away than its own farthest visible part
      // (this also stops a too-loose mask from "explaining" background as subject)
      v = Math.min(hi + pad, Math.max(lo - (hi - lo) * 0.8, v));
      const t = Math.min(1, Math.max(0, (mBl[i] - 0.12) / 0.25)); // very thin parts: less certain
      out[i] = t * v + (1 - t) * Math.max(d[i], v);
    }
    return out;
  };
  const finish = (field, sft) => (sft < 0 ? fillOutside(field, shifted(sft), m0, w, h) : field);
  if (fixed) return { field: { width: w, height: h, data: finish(correct(fixed.radius, shifted(fixed.shift), fixed.passes), fixed.shift) }, radius: fixed.radius, shift: fixed.shift, passes: fixed.passes, bg: { width: w, height: h, data: bg } };

  // test band: the halo outside the subject plus the strip just inside it (the
  // inside strip tells "edge further out, small blur" from "edge further in, big blur")
  const band = [];
  for (let i = 0; i < n; i++) {
    if (m0[i] < 0.5 ? dtOut[i] > maxShift + 0.5 && dtOut[i] <= maxR * 1.5 + maxShift : dtIn[i] <= maxR * 1.5 + maxShift) band.push(i);
  }
  if (band.length < 20) return { field: depth, radius: 0, shift: 0, bg: { width: w, height: h, data: bg } };
  const masks = new Map();
  const maskFor = (sft) => { if (!masks.has(sft)) masks.set(sft, shifted(sft)); return masks.get(sft); };
  const cache = new Map();
  const score = (r, sft, passes) => {
    const key = r + ',' + sft + ',' + passes;
    if (cache.has(key)) return cache.get(key);
    const m = maskFor(sft);
    const s = correct(r, m, passes);
    // what the network would have produced from this corrected depth
    const comp = Float32Array.from(s, (v, i) => m[i] * v + (1 - m[i]) * bg[i]);
    const pred = r < 1 ? comp : blur({ width: w, height: h, data: comp }, r, passes).data;
    let err = 0;
    for (const i of band) { const e = d[i] - pred[i]; err += e * e; }
    const res = { err, radius: r, shift: sft, passes, field: s };
    cache.set(key, res);
    return res;
  };
  const radii = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 19, 24, 30, 38].filter((x) => x <= maxR);
  let best = score(0, 0, 2);
  // coordinate descent over blur radius, blur shape (box passes) and mask offset
  for (let round = 0; round < 2; round++) {
    const before = best;
    for (const r of radii) { const c = score(r, best.shift, best.passes); if (c.err < best.err * 0.995) best = c; }
    // compare blur shapes at the same spread (a box of radius r, p passes has σ ∝ r·√p)
    if (best.radius >= 1) {
      const b0 = best;
      for (const ps of [1, 2, 3]) {
        const rc = Math.round(b0.radius * Math.sqrt(b0.passes / ps));
        for (const r of [rc - 1, rc, rc + 1]) if (r >= 1 && r <= maxR) { const c = score(r, b0.shift, ps); if (c.err < best.err * 0.995) best = c; }
      }
    }
    // offsets trade off against the radius (edge further in ≈ more blur), so retry nearby radii
    { const b0 = best;
      for (let sft = -maxShift; sft <= maxShift; sft++) for (let r = Math.max(1, b0.radius - 1); r <= Math.min(maxR, b0.radius + 2); r++) {
        const c = score(r, sft, b0.passes); if (c.err < best.err * 0.995) best = c;
      } }
    if (best === before) break;
  }
  // only correct when a blur clearly explains the halo better than "no blur" does: a
  // sharp depth map next to a floor or a shadow can look a little like a halo
  const err0 = score(0, 0, 2).err;
  if (best.radius < 1 || best.err > err0 * 0.3) return { field: depth, radius: 0, shift: 0, bg: { width: w, height: h, data: bg } };
  return { field: { width: w, height: h, data: finish(best.field, best.shift) }, radius: best.radius, shift: best.shift, passes: best.passes, bg: { width: w, height: h, data: bg } };
}

/**
 * Fix the AI cut-out with the AI depth. Background removers often include a cast
 * shadow (it has the floor's depth) or bite into a part that matches the backdrop's
 * colour (it has the object's depth). `bg` is the background depth behind every pixel.
 * Removes large mask regions at background depth, adds large regions inside the
 * outline's hull that are clearly in front of the background. Thin strips (an object's
 * base where it meets the floor, edge halos) are ignored.
 */
export function refineMaskWithDepth(mask, depth, bg) {
  const { width: w, height: h } = mask, n = w * h;
  const m = mask.data, d = depth.data, b = bg.data;
  const ins = new Uint8Array(n);
  let area = 0;
  for (let i = 0; i < n; i++) if (m[i] >= 0.5) { ins[i] = 1; area++; }
  if (area < 50) return mask;
  // how far in front of the background the subject is (robust: from its well-inside pixels)
  const dtIn = distanceTransform({ width: w, height: h, data: Float32Array.from(ins) }, 0.5).data;
  const fronts = [];
  for (let i = 0; i < n; i++) if (ins[i] && dtIn[i] > 4) fronts.push(d[i] - b[i]);
  if (fronts.length < 50) return mask;
  fronts.sort((x, y) => x - y);
  const gap = fronts[Math.floor(fronts.length * 0.5)]; // typical subject-to-background depth gap
  if (!(gap > 0.05)) return mask; // subject not clearly in front of its background: leave it
  const r = Math.max(2, Math.round(Math.max(w, h) * 0.006));
  const open = (f) => { // morphological opening: drops strips thinner than ~2r
    const dt = distanceTransform({ width: w, height: h, data: f }, 0.5, false).data;
    const er = Float32Array.from(dt, (v) => (v > r ? 1 : 0));
    const dt2 = distanceTransform({ width: w, height: h, data: Float32Array.from(er, (v) => 1 - v) }, 0.5, false).data;
    return Float32Array.from(dt2, (v, i) => (f[i] && v <= r + 0.5 ? 1 : 0));
  };
  const comps = (f, minSize) => { // connected components bigger than minSize
    const seen = new Uint8Array(n), out = new Uint8Array(n), st = [];
    for (let s0 = 0; s0 < n; s0++) {
      if (!f[s0] || seen[s0]) continue;
      const c = []; st.push(s0); seen[s0] = 1;
      while (st.length) { const i = st.pop(); c.push(i); const x = i % w;
        for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < n && f[j] && !seen[j]) { seen[j] = 1; st.push(j); } }
      if (c.length >= minSize) for (const i of c) out[i] = 1;
    }
    return out;
  };
  // 1) shadows & floor patches: inside the mask but at (or behind) background depth
  const bgLike = new Float32Array(n);
  for (let i = 0; i < n; i++) if (ins[i] && d[i] - b[i] < gap * 0.05) bgLike[i] = 1;
  const remove = comps(open(bgLike), area * 0.01);
  // 2) bites: inside the outline's hull, outside the mask, clearly in front of the background
  const hull = convexHullMask({ width: w, height: h, data: Float32Array.from(ins) }).data;
  const fgLike = new Float32Array(n);
  for (let i = 0; i < n; i++) if (!ins[i] && hull[i] >= 0.5 && d[i] - b[i] > gap * 0.6) fgLike[i] = 1;
  const add = comps(open(fgLike), area * 0.005);
  let changed = 0;
  const out = Float32Array.from(m);
  for (let i = 0; i < n; i++) {
    if (remove[i]) { out[i] = 0; changed++; } else if (add[i]) { out[i] = 1; changed++; }
  }
  if (!changed) return mask;
  // keep the main piece only and close tiny holes again
  return cleanMask({ width: w, height: h, data: out }, 0.5);
}
