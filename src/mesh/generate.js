// Turns an image (+ AI depth + AI mask) into a closed, printable triangle mesh.
// All units are millimetres. Z is up; the model sits on Z = 0.
import {
  resample, luminance, blur, normalize, distanceTransform, makeField, equalizeDepth, textureDetail,
} from '../image/process.js';

export const STYLES = [
  {
    id: 'object', name: '3D object', icon: '📦',
    desc: 'Cuts out the subject and builds a solid straight from the AI depth, keeping flat faces and sharp edges. Best for boxes, products, toys and buildings.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'depthPct', label: 'Depth (% of width)', min: 5, max: 120, step: 5, value: 50 },
      { key: 'base', label: 'Back plate thickness (mm)', min: 0.8, max: 10, step: 0.2, value: 2 },
      { key: 'equalize', label: 'Spread depth over subject', min: 0, max: 1, step: 0.05, value: 0.6 },
      { key: 'texture', label: 'Surface texture from photo (mm)', min: 0, max: 2, step: 0.1, value: 0.4 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 360, step: 10, value: 220 },
      { key: 'smoothing', label: 'Smoothing', min: 0, max: 6, step: 0.5, value: 1 },
      { key: 'mirror', label: 'Mirror depth to the back (full object, needs supports)', type: 'checkbox', value: false },
    ],
  },
  {
    id: 'relief', name: 'Relief plaque', icon: '🖼️',
    desc: 'A raised 3D picture on a flat plate. Best for photos, landscapes and pets. Prints flat with no supports.',
    needsDepth: true, needsMask: false,
    params: [
      { key: 'width', label: 'Width (mm)', min: 30, max: 300, step: 1, value: 120 },
      { key: 'height', label: 'Relief height (mm)', min: 1, max: 30, step: 0.5, value: 8 },
      { key: 'base', label: 'Base thickness (mm)', min: 0.6, max: 10, step: 0.2, value: 2 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 400, step: 10, value: 220 },
      { key: 'smoothing', label: 'Smoothing', min: 0, max: 6, step: 0.5, value: 1 },
      { key: 'contrast', label: 'Depth contrast', min: 0.4, max: 2.5, step: 0.1, value: 1 },
      { key: 'equalize', label: 'Spread depth evenly', min: 0, max: 1, step: 0.05, value: 0.6 },
      { key: 'texture', label: 'Surface texture from photo (mm)', min: 0, max: 2, step: 0.1, value: 0.4 },
      { key: 'subjectOnly', label: 'Flatten background', type: 'checkbox', value: false },
      { key: 'invert', label: 'Invert (engrave)', type: 'checkbox', value: false },
    ],
  },
  {
    id: 'figurine', name: '3D figurine', icon: '🧸',
    desc: 'Cuts out the subject and builds a rounded 3D shape from the AI depth. Great for characters, pets and objects.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'thickness', label: 'Thickness (mm)', min: 3, max: 80, step: 1, value: 22 },
      { key: 'detail', label: 'Depth detail vs. puffiness', min: 0, max: 1, step: 0.05, value: 0.6 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 360, step: 10, value: 180 },
      { key: 'smoothing', label: 'Smoothing', min: 0, max: 6, step: 0.5, value: 1.5 },
      { key: 'flatBack', label: 'Flat back (prints with no supports)', type: 'checkbox', value: true },
    ],
  },
  {
    id: 'lowpoly', name: 'Low-poly', icon: '💎',
    desc: 'A faceted, gem-like version of the figurine. Looks stylised and prints fast.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'thickness', label: 'Thickness (mm)', min: 3, max: 80, step: 1, value: 20 },
      { key: 'detail', label: 'Depth detail vs. puffiness', min: 0, max: 1, step: 0.05, value: 0.5 },
      { key: 'resolution', label: 'Facets', min: 16, max: 80, step: 2, value: 36 },
      { key: 'flatBack', label: 'Flat back (prints with no supports)', type: 'checkbox', value: true },
    ],
  },
  {
    id: 'lithophane', name: 'Lithophane', icon: '💡',
    desc: 'A thin panel that shows the photo when light shines through it. Print it in white PLA.',
    needsDepth: false, needsMask: false,
    params: [
      { key: 'width', label: 'Width (mm)', min: 40, max: 250, step: 1, value: 100 },
      { key: 'minThick', label: 'Thinnest (mm)', min: 0.4, max: 2, step: 0.1, value: 0.8 },
      { key: 'maxThick', label: 'Thickest (mm)', min: 1.5, max: 6, step: 0.1, value: 3.0 },
      { key: 'frame', label: 'Frame width (mm)', min: 0, max: 10, step: 0.5, value: 3 },
      { key: 'resolution', label: 'Detail (grid)', min: 100, max: 600, step: 10, value: 400 },
      { key: 'gamma', label: 'Gamma', min: 0.5, max: 2, step: 0.05, value: 1 },
      { key: 'invert', label: 'Invert', type: 'checkbox', value: false },
    ],
  },
  {
    id: 'silhouette', name: 'Cut-out sign', icon: '✂️',
    desc: 'A flat cut-out of the subject with optional raised detail. Good for logos, signs and keychains.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 15, max: 250, step: 1, value: 70 },
      { key: 'thickness', label: 'Base thickness (mm)', min: 1, max: 20, step: 0.5, value: 4 },
      { key: 'detail', label: 'Raised detail (mm)', min: 0, max: 10, step: 0.25, value: 1.5 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 400, step: 10, value: 220 },
      { key: 'smoothing', label: 'Smoothing', min: 0, max: 6, step: 0.5, value: 1 },
      { key: 'useLuminance', label: 'Use image brightness for detail (logos)', type: 'checkbox', value: false },
    ],
  },
  {
    id: 'voxel', name: 'Voxel / blocky', icon: '🧱',
    desc: 'A blocky, pixel-art style model built from stacked cubes.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'block', label: 'Block size (mm)', min: 1, max: 10, step: 0.5, value: 3 },
      { key: 'height', label: 'Max height (mm)', min: 2, max: 60, step: 1, value: 15 },
      { key: 'levels', label: 'Height steps', min: 2, max: 16, step: 1, value: 6 },
      { key: 'base', label: 'Min height (mm)', min: 0.6, max: 10, step: 0.2, value: 2 },
    ],
  },
];

export function defaultParams(styleId) {
  const s = STYLES.find((x) => x.id === styleId);
  return Object.fromEntries(s.params.map((p) => [p.key, p.value]));
}

// ---------------------------------------------------------------------------

/** Crop fields to the bounding box of the mask (with a little padding). */
function cropToMask(fields, mask, pad = 4) {
  const { width: w, height: h } = mask;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (mask.data[y * w + x] >= 0.5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return { fields, mask };
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(w - 1, x1 + pad); y1 = Math.min(h - 1, y1 + pad);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const crop = (f) => {
    const out = makeField(cw, ch);
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) out.data[y * cw + x] = f.data[(y + y0) * f.width + (x + x0)];
    return out;
  };
  const outFields = {};
  for (const k of Object.keys(fields)) outFields[k] = fields[k] ? crop(fields[k]) : null;
  return { fields: outFields, mask: crop(mask) };
}

function gridSize(srcW, srcH, cols) {
  cols = Math.max(4, Math.round(cols));
  const rows = Math.max(4, Math.round((cols * srcH) / srcW));
  return { cols, rows };
}

/**
 * Build a closed solid from two height fields over a grid.
 * Grid point (i, j) → x = i*cell, y = (rows-1-j)*cell. A grid cell is solid
 * when all 4 corners are inside. Walls are added along the boundary.
 */
export function buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside, edgeField = null }) {
  const pos = [];
  const idx = [];
  const topId = new Int32Array(cols * rows).fill(-1);
  const botId = new Int32Array(cols * rows).fill(-1);
  // Optional sub-cell outline smoothing: boundary points slide onto the 0.5
  // iso-line of the (blurred) mask, which removes the pixel staircase.
  let offX = null, offY = null;
  if (edgeField) {
    offX = new Float32Array(cols * rows); offY = new Float32Array(cols * rows);
    const f = edgeField;
    const at = (i, j) => f[Math.min(rows - 1, Math.max(0, j)) * cols + Math.min(cols - 1, Math.max(0, i))];
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      if (!inside[k]) continue;
      // boundary point = has an outside 8-neighbour
      let boundary = false;
      for (let dj = -1; dj <= 1 && !boundary; dj++) for (let di = -1; di <= 1; di++) {
        const ii = i + di, jj = j + dj;
        if (ii < 0 || jj < 0 || ii >= cols || jj >= rows || !inside[jj * cols + ii]) { boundary = true; break; }
      }
      if (!boundary) continue;
      const gx = (at(i + 1, j) - at(i - 1, j)) / 2;
      const gy = (at(i, j + 1) - at(i, j - 1)) / 2;
      const g2 = gx * gx + gy * gy;
      if (g2 < 1e-6) continue;
      const t = Math.max(-0.45, Math.min(0.45, (0.5 - f[k]) / g2)); // Newton step to the iso-line
      offX[k] = gx * t; offY[k] = gy * t;
      const len = Math.hypot(offX[k], offY[k]);
      if (len > 0.45) { offX[k] *= 0.45 / len; offY[k] *= 0.45 / len; }
    }
  }
  const X = (i, j) => (i + (offX ? offX[j * cols + i] : 0)) * cell;
  const Y = (j, i) => (rows - 1 - j - (offY ? offY[j * cols + i] : 0)) * cell;
  const vTop = (i, j) => {
    const k = j * cols + i;
    if (topId[k] < 0) { topId[k] = pos.length / 3; pos.push(X(i, j), Y(j, i), top[k]); }
    return topId[k];
  };
  const vBot = (i, j) => {
    const k = j * cols + i;
    if (botId[k] < 0) { botId[k] = pos.length / 3; pos.push(X(i, j), Y(j, i), bottom[k]); }
    return botId[k];
  };
  const solid = new Uint8Array((cols - 1) * (rows - 1));
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const k = j * cols + i;
    if (inside[k] && inside[k + 1] && inside[k + cols] && inside[k + cols + 1]) solid[j * (cols - 1) + i] = 1;
  }
  const isSolid = (i, j) => i >= 0 && j >= 0 && i < cols - 1 && j < rows - 1 && solid[j * (cols - 1) + i] === 1;

  // Separate wall vertices so walls get crisp normals in the preview.
  const wall = (pi, pj, qi, qj) => {
    const kp = pj * cols + pi, kq = qj * cols + qi;
    const b = pos.length / 3;
    pos.push(X(pi, pj), Y(pj, pi), bottom[kp], X(qi, qj), Y(qj, qi), bottom[kq], X(qi, qj), Y(qj, qi), top[kq], X(pi, pj), Y(pj, pi), top[kp]);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };

  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    if (!isSolid(i, j)) continue;
    // corners in image space: a=(i,j) top-left, b=(i+1,j), c=(i+1,j+1), d=(i,j+1)
    const a = vTop(i, j), b = vTop(i + 1, j), c = vTop(i + 1, j + 1), d = vTop(i, j + 1);
    // choose the diagonal that follows the surface better
    const ka = j * cols + i, kb = ka + 1, kc = ka + cols + 1, kd = ka + cols;
    if (Math.abs(top[ka] - top[kc]) < Math.abs(top[kb] - top[kd])) { idx.push(d, c, a, c, b, a); }
    else { idx.push(d, c, b, d, b, a); }
    const A = vBot(i, j), B = vBot(i + 1, j), C = vBot(i + 1, j + 1), D = vBot(i, j + 1);
    idx.push(D, B, C, D, A, B);
    // boundary walls, walking the cell CCW (seen from +Z): d→c→b→a→d
    if (!isSolid(i, j + 1)) wall(i, j + 1, i + 1, j + 1);
    if (!isSolid(i + 1, j)) wall(i + 1, j + 1, i + 1, j);
    if (!isSolid(i, j - 1)) wall(i + 1, j, i, j);
    if (!isSolid(i - 1, j)) wall(i, j, i, j + 1);
  }
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx) };
}

/** Blocky columns. heights[k] = 0 means empty. */
function buildVoxels({ cols, rows, block, heights }) {
  const pos = [];
  const idx = [];
  const quad = (p) => { // p: 4 points CCW seen from outside
    const b = pos.length / 3;
    for (const v of p) pos.push(v[0], v[1], v[2]);
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };
  const H = (i, j) => (i < 0 || j < 0 || i >= cols || j >= rows ? 0 : heights[j * cols + i]);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const h = H(i, j);
    if (h <= 0) continue;
    const x0 = i * block, x1 = x0 + block;
    const y1 = (rows - j) * block, y0 = y1 - block;
    quad([[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]]); // top
    quad([[x0, y0, 0], [x0, y1, 0], [x1, y1, 0], [x1, y0, 0]]); // bottom
    let n;
    if ((n = H(i, j + 1)) < h) quad([[x0, y0, n], [x1, y0, n], [x1, y0, h], [x0, y0, h]]); // -Y
    if ((n = H(i, j - 1)) < h) quad([[x1, y1, n], [x0, y1, n], [x0, y1, h], [x1, y1, h]]); // +Y
    if ((n = H(i + 1, j)) < h) quad([[x1, y0, n], [x1, y1, n], [x1, y1, h], [x1, y0, h]]); // +X
    if ((n = H(i - 1, j)) < h) quad([[x0, y1, n], [x0, y0, n], [x0, y0, h], [x0, y1, h]]); // -X
  }
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx) };
}

function applyContrast(v, c) {
  // S-curve around 0.5 for c > 1, flatter for c < 1
  const x = v - 0.5;
  return Math.min(1, Math.max(0, 0.5 + Math.sign(x) * Math.pow(Math.abs(x) * 2, 1 / c) / 2));
}

// ---------------------------------------------------------------------------

/**
 * @param {string} styleId
 * @param {{imageData: ImageData, depth: object|null, mask: object|null}} src
 * @param {object} p params
 */
export function generateMesh(styleId, src, p) {
  const { imageData } = src;
  const W = imageData.width, H = imageData.height;
  const fullMask = src.mask || makeField(W, H, 1);
  const depth = src.depth ? resample(src.depth, W, H) : null;
  const mask = src.mask ? resample(src.mask, W, H) : fullMask;

  switch (styleId) {
    case 'relief': {
      const { cols, rows } = gridSize(W, H, p.resolution);
      const cell = p.width / (cols - 1);
      let d = depth || luminance(imageData);
      d = blur(d, p.smoothing * (W / cols), 2);
      const fm = p.subjectOnly ? mask : null;
      d = equalizeDepth(d, fm, p.equalize ?? 0);
      const g = resample(d, cols, rows);
      const tex = p.texture > 0 ? resample(textureDetail(imageData, Math.max(2, W / 80)), cols, rows) : null;
      const m = p.subjectOnly ? resample(mask, cols, rows) : null;
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows).fill(1);
      for (let k = 0; k < top.length; k++) {
        let v = applyContrast(g.data[k], p.contrast);
        if (p.invert) v = 1 - v;
        let mk = 1;
        if (m) { mk = Math.min(1, Math.max(0, m.data[k])); v *= mk; }
        let z = p.base + v * p.height;
        if (tex) z += tex.data[k] * p.texture * 0.5 * mk * (p.invert ? -1 : 1);
        top[k] = Math.max(p.base * 0.5, z);
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside });
    }

    case 'object': {
      const cropped = cropToMask({ depth, lum: luminance(imageData) }, mask);
      const cm = cropped.mask;
      const { cols, rows } = gridSize(cm.width, cm.height, p.resolution);
      const cell = p.width / (cols - 1);
      const gm = resample(blur(cm, Math.max(0.5, (cm.width / cols) * 0.5), 1), cols, rows);
      let d = cropped.fields.depth || cropped.fields.lum;
      d = blur(d, p.smoothing * (cm.width / cols), 2);
      const gd = equalizeDepth(resample(d, cols, rows), gm, p.equalize);
      // texture from the cropped image region
      let tex = null;
      if (p.texture > 0) {
        const l = cropped.fields.lum;
        const low = blur(l, Math.max(2, l.width / 80), 2);
        const hp = makeField(l.width, l.height);
        for (let i = 0; i < hp.data.length; i++) hp.data[i] = Math.max(-1, Math.min(1, (l.data[i] - low.data[i]) * 4));
        tex = resample(hp, cols, rows);
      }
      const depthMm = (p.width * p.depthPct) / 100;
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows);
      for (let k = 0; k < top.length; k++) {
        if (gm.data[k] < 0.5) continue;
        inside[k] = 1;
        let h = gd.data[k] * depthMm + (tex ? tex.data[k] * p.texture * 0.5 : 0);
        h = Math.max(0, h);
        top[k] = p.base + h;
        bottom[k] = p.mirror ? -h : 0;
      }
      if (p.mirror) {
        let minZ = 0;
        for (let k = 0; k < bottom.length; k++) if (inside[k] && bottom[k] < minZ) minZ = bottom[k];
        for (let k = 0; k < bottom.length; k++) { top[k] -= minZ; bottom[k] -= minZ; }
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside, edgeField: gm.data });
    }

    case 'lithophane': {
      const { cols, rows } = gridSize(W, H, p.resolution);
      const cell = p.width / (cols - 1);
      const lum = resample(blur(luminance(imageData), (W / cols) * 0.5, 1), cols, rows);
      const frameCells = Math.round(p.frame / cell);
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows).fill(1);
      const maxT = Math.max(p.maxThick, p.minThick + 0.2);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        let l = Math.pow(lum.data[k], p.gamma);
        if (p.invert) l = 1 - l;
        // dark pixels = thick (blocks light), bright = thin
        let t = p.minThick + (1 - l) * (maxT - p.minThick);
        if (frameCells > 0 && (i < frameCells || j < frameCells || i >= cols - frameCells || j >= rows - frameCells)) t = maxT + 1;
        top[k] = t;
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside });
    }

    case 'figurine':
    case 'lowpoly': {
      const cropped = cropToMask({ depth, lum: luminance(imageData) }, mask);
      const cm = cropped.mask;
      const cw = cm.width, ch = cm.height;
      const { cols, rows } = gridSize(cw, ch, p.resolution);
      const cell = p.width / (cols - 1);
      const smooth = styleId === 'lowpoly' ? 0 : p.smoothing * (cw / cols);
      let d = cropped.fields.depth || cropped.fields.lum;
      d = blur(d, smooth, 2);
      const gm = resample(blur(cm, Math.max(0.5, (cw / cols) * 0.5), 1), cols, rows);
      const gd = equalizeDepth(resample(d, cols, rows), gm, 0.5);
      // distance to edge, in grid cells → inflation dome
      const dt = distanceTransform(gm, 0.5);
      let maxDt = 0;
      for (const v of dt.data) if (v > maxDt && v < 1e8) maxDt = v;
      const edgeSoft = Math.max(2, maxDt * 0.35);
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows);
      const minEdge = Math.min(1.2, p.thickness * 0.2);
      const half = p.flatBack ? 1 : 0.5;
      for (let k = 0; k < top.length; k++) {
        if (gm.data[k] < 0.5) continue;
        inside[k] = 1;
        const r = Math.min(1, dt.data[k] / Math.max(1, maxDt));
        const dome = Math.sqrt(1 - (1 - r) * (1 - r)); // circular profile
        const edge = Math.min(1, dt.data[k] / edgeSoft);
        const depthTerm = gd.data[k] * Math.sqrt(edge);
        const h = Math.max(minEdge, p.thickness * half * ((1 - p.detail) * dome + p.detail * (0.35 * dome + 0.65 * depthTerm)));
        top[k] = h;
        bottom[k] = p.flatBack ? 0 : -h * 0.85;
      }
      const edgeField = styleId === 'figurine' ? gm.data : null;
      if (!p.flatBack) {
        let minZ = 0;
        for (let k = 0; k < bottom.length; k++) if (inside[k] && bottom[k] < minZ) minZ = bottom[k];
        for (let k = 0; k < bottom.length; k++) { top[k] -= minZ; bottom[k] -= minZ; }
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside, edgeField });
    }

    case 'silhouette': {
      const cropped = cropToMask({ depth, lum: luminance(imageData) }, mask);
      const cm = cropped.mask;
      const { cols, rows } = gridSize(cm.width, cm.height, p.resolution);
      const cell = p.width / (cols - 1);
      const gm = resample(blur(cm, Math.max(0.5, (cm.width / cols) * 0.5), 1), cols, rows);
      let src2 = p.useLuminance || !cropped.fields.depth
        ? (() => { const l = cropped.fields.lum; const o = makeField(l.width, l.height); for (let i = 0; i < o.data.length; i++) o.data[i] = 1 - l.data[i]; return o; })()
        : cropped.fields.depth;
      src2 = blur(src2, p.smoothing * (cm.width / cols), 2);
      const gd = normalize(resample(src2, cols, rows), gm);
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows);
      for (let k = 0; k < top.length; k++) {
        if (gm.data[k] < 0.5) continue;
        inside[k] = 1;
        top[k] = p.thickness + gd.data[k] * p.detail;
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside, edgeField: gm.data });
    }

    case 'voxel': {
      const cropped = cropToMask({ depth, lum: luminance(imageData) }, mask);
      const cm = cropped.mask;
      const cols = Math.max(4, Math.round(p.width / p.block));
      const rows = Math.max(4, Math.round((cols * cm.height) / cm.width));
      const gm = resample(blur(cm, cm.width / cols / 2, 1), cols, rows);
      const d = cropped.fields.depth || cropped.fields.lum;
      const gd = normalize(resample(blur(d, cm.width / cols / 2, 1), cols, rows), gm);
      const heights = new Float32Array(cols * rows);
      const steps = Math.max(1, p.levels - 1);
      for (let k = 0; k < heights.length; k++) {
        if (gm.data[k] < 0.5) continue;
        const q = Math.round(gd.data[k] * steps) / steps;
        heights[k] = p.base + q * Math.max(0, p.height - p.base);
      }
      return buildVoxels({ cols, rows, block: p.block, heights });
    }
    default:
      throw new Error('Unknown style ' + styleId);
  }
}
