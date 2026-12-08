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
export function distanceTransform(mask, threshold = 0.5) {
  const { width: w, height: h } = mask;
  const INF = 1e9;
  const d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = mask.data[i] >= threshold ? INF : 0;
  // pixels on the image border count as touching the outside
  for (let x = 0; x < w; x++) { d[x] = Math.min(d[x], mask.data[x] >= threshold ? 1 : 0); d[(h - 1) * w + x] = Math.min(d[(h - 1) * w + x], mask.data[(h - 1) * w + x] >= threshold ? 1 : 0); }
  for (let y = 0; y < h; y++) { d[y * w] = Math.min(d[y * w], mask.data[y * w] >= threshold ? 1 : 0); d[y * w + w - 1] = Math.min(d[y * w + w - 1], mask.data[y * w + w - 1] >= threshold ? 1 : 0); }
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
  for (let i = 0; i < w * h; i++) if (!outside[i]) out.data[i] = 1;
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
