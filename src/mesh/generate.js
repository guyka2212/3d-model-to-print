// Turns an image (+ AI depth + AI mask) into a closed, printable triangle mesh.
// All units are millimetres. Z is up; the model sits on Z = 0.
import {
  resample, luminance, blur, normalize, distanceTransform, makeField, equalizeDepth, textureDetail, convexHullMask, unbleedDepth, refineMaskWithDepth, cleanMask,
} from '../image/process.js';
import { photoColors, evenLighting, gridSampler, colorHeightfield } from './color.js';
export { filamentPalette, hex, colorName } from './color.js';

export const STYLES = [
  {
    id: 'object', name: '3D object', icon: '📦',
    desc: 'Cuts out the subject and builds a solid straight from the AI depth, keeping flat faces and sharp edges. Best for boxes, products, toys and buildings.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'depthPct', label: 'Depth (% of width)', min: 5, max: 120, step: 5, value: 50 },
      { key: 'base', label: 'Back plate thickness (mm)', min: 0.8, max: 10, step: 0.2, value: 2 },
      { key: 'equalize', label: 'Spread depth over subject', min: 0, max: 1, step: 0.05, value: 0 },
      { key: 'texture', label: 'Surface texture from photo (mm)', min: 0, max: 2, step: 0.1, value: 0.4 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 360, step: 10, value: 220 },
      { key: 'smoothing', label: 'Smoothing', min: 0, max: 6, step: 0.5, value: 2 },
      { key: 'mirror', label: 'Build the back too (full object, needs supports)', type: 'checkbox', value: false },
      { key: 'backScale', label: 'Back thickness (when building the back)', min: 0.2, max: 2.5, step: 0.1, value: 0.7 },
      { key: 'roundBack', label: 'Back shape: copy of the front ↔ rounded', min: 0, max: 1, step: 0.1, value: 1 },
      { key: 'taper', label: 'Round off the edge where front meets back', min: 0, max: 1, step: 0.05, value: 0.3 },
      { key: 'fillGaps', label: 'Close gaps and bites in the outline', min: 0, max: 1, step: 0.05, value: 0 },
      { key: 'roundFront', label: 'Round front (ball-like; the AI depth only adds detail)', min: 0, max: 1, step: 0.05, value: 0 },
      { key: 'shell', label: 'Smooth rounded shell (fills openings and deep holes)', min: 0, max: 1, step: 0.05, value: 0 },
    ],
  },
  {
    id: 'box', name: 'Box / building', icon: '🏠',
    desc: 'Finds the flat faces in the AI depth and rebuilds them as perfect planes, so edges come out straight and crisp. Best for boxes, packaging, furniture and buildings.',
    needsDepth: true, needsMask: true,
    params: [
      { key: 'width', label: 'Width (mm)', min: 20, max: 250, step: 1, value: 80 },
      { key: 'depthPct', label: 'Depth (% of width)', min: 5, max: 120, step: 5, value: 50 },
      { key: 'faces', label: 'Number of faces to find', min: 1, max: 8, step: 1, value: 3 },
      { key: 'base', label: 'Back plate thickness (mm)', min: 0.8, max: 10, step: 0.2, value: 2 },
      { key: 'texture', label: 'Surface texture from photo (mm)', min: 0, max: 2, step: 0.1, value: 0 },
      { key: 'resolution', label: 'Detail (grid)', min: 60, max: 360, step: 10, value: 200 },
      { key: 'convex', label: 'Convex shape (box, crate, single block)', type: 'checkbox', value: true },
      { key: 'solid3d', label: 'Rebuild as a real 3D box (when 2–3 sides are visible)', type: 'checkbox', value: true },
      { key: 'straight', label: 'Straighten the outline', type: 'checkbox', value: true },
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

// every style but the lithophane carries the photo's colours
for (const st of STYLES) if (st.id !== 'lithophane') st.params.push({ key: 'evenLight', label: 'Colours: remove shadows and shading of the photo', type: 'checkbox', value: true });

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
  const hidden = []; // back and wall vertices: the camera never saw them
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
      if (i === 0 || j === 0 || i === cols - 1 || j === rows - 1) continue; // cut by the photo's edge: stays straight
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
    if (botId[k] < 0) { botId[k] = pos.length / 3; pos.push(X(i, j), Y(j, i), bottom[k]); hidden.push(botId[k]); }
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
    hidden.push(b, b + 1, b + 2, b + 3);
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
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx), hidden: new Uint32Array(hidden) };
}

/** Blocky columns. heights[k] = 0 means empty. */
function buildVoxels({ cols, rows, block, heights, colorAt = null }) {
  const pos = [];
  const idx = [];
  const col = [];
  let cc = [0.8, 0.8, 0.8];
  const quad = (p) => { // p: 4 points CCW seen from outside
    const b = pos.length / 3;
    for (const v of p) { pos.push(v[0], v[1], v[2]); col.push(cc[0], cc[1], cc[2]); }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };
  const H = (i, j) => (i < 0 || j < 0 || i >= cols || j >= rows ? 0 : heights[j * cols + i]);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const h = H(i, j);
    if (h <= 0) continue;
    if (colorAt) cc = colorAt(i, j);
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
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx), colors: colorAt ? new Float32Array(col) : undefined };
}

function applyContrast(v, c) {
  // S-curve around 0.5 for c > 1, flatter for c < 1
  const x = v - 0.5;
  return Math.min(1, Math.max(0, 0.5 + Math.sign(x) * Math.pow(Math.abs(x) * 2, 1 / c) / 2));
}



/**
 * Depth near a cut-out's outline is unreliable: the AI blends it into the
 * background, which makes the rim sag. Throw away a thin band along the outline
 * and re-grow it from the interior (iterative neighbour averaging), so the
 * rim continues the surface instead of sagging. Also smooths with a masked blur
 * that never mixes in background values.
 */
/**
 * Smallest surface above h that is concave along rows, columns and both diagonals, inside
 * the outline only (each straight run inside the outline gets its own upper hull, so the
 * outline's own bays are never bridged and the rim is never raised). Iterated, it converges
 * on the concave envelope: dips and openings of any width are filled, domes stay as they are.
 */
function concaveEnvelope(h, m, cols, rows) {
  let cur = Float32Array.from(h);
  const dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
  const xs = new Int32Array(cols + rows), ks = new Int32Array(cols + rows), hull = new Int32Array(cols + rows);
  for (let it = 0; it < 6; it++) {
    const next = Float32Array.from(cur);
    let change = 0;
    for (const [dx, dy] of dirs) {
      // every line in this direction: start from each cell whose predecessor is off-grid
      for (let y0 = 0; y0 < rows; y0++) for (let x0 = 0; x0 < cols; x0++) {
        const px = x0 - dx, py = y0 - dy;
        if (px >= 0 && py >= 0 && px < cols && py < rows) continue;
        let n = 0;
        const flush = () => {
          if (n >= 3) {
            // upper hull of (t, cur) over this run, then lift every cell to it
            let hn = 0;
            for (let q = 0; q < n; q++) {
              while (hn >= 2) {
                const a = hull[hn - 2], b = hull[hn - 1];
                const cross = (xs[b] - xs[a]) * (cur[ks[q]] - cur[ks[a]]) - (cur[ks[b]] - cur[ks[a]]) * (xs[q] - xs[a]);
                if (cross >= 0) hn--; else break;
              }
              hull[hn++] = q;
            }
            for (let s = 0; s + 1 < hn; s++) {
              const a = hull[s], b = hull[s + 1], ha = cur[ks[a]], hb = cur[ks[b]];
              for (let q = a + 1; q < b; q++) {
                const v = ha + ((hb - ha) * (q - a)) / (b - a), k = ks[q];
                if (v > next[k]) { change = Math.max(change, v - next[k]); next[k] = v; }
              }
            }
          }
          n = 0;
        };
        for (let x = x0, y = y0; x >= 0 && y >= 0 && x < cols && y < rows; x += dx, y += dy) {
          const k = y * cols + x;
          if (m[k] >= 0.5) { xs[n] = n; ks[n] = k; n++; } else flush();
        }
        flush();
      }
    }
    cur = next;
    if (change < 1e-3) break;
  }
  return cur;
}

/** Round "balloon" height over a mask, in grid cells: √(2φ) with ∇²φ = -1, φ = 0 outside. */
function inflate(m, cols, rows) {
  const n = cols * rows, ins = new Uint8Array(n);
  for (let i = 0; i < n; i++) ins[i] = m[i] >= 0.5 ? 1 : 0;
  // coarse-to-fine SOR so large shapes converge quickly
  const solve = (c, r, inside, init) => {
    const phi = init || new Float32Array(c * r);
    const iters = Math.min(400, Math.max(60, Math.round(Math.max(c, r) * 1.5)));
    for (let it = 0; it < iters; it++) {
      for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
        const k = y * c + x; if (!inside[k]) { phi[k] = 0; continue; }
        const a = x > 0 ? phi[k - 1] : 0, b = x < c - 1 ? phi[k + 1] : 0, u = y > 0 ? phi[k - c] : 0, d = y < r - 1 ? phi[k + c] : 0;
        phi[k] += 1.85 * ((a + b + u + d + 1) / 4 - phi[k]);
      }
    }
    return phi;
  };
  let phi;
  if (cols > 48 && rows > 48) {
    const c2 = cols >> 1, r2 = rows >> 1, in2 = new Uint8Array(c2 * r2);
    for (let y = 0; y < r2; y++) for (let x = 0; x < c2; x++) in2[y * c2 + x] = ins[(2 * y) * cols + 2 * x] && ins[Math.min(rows - 1, 2 * y + 1) * cols + Math.min(cols - 1, 2 * x + 1)] ? 1 : 0;
    const coarse = solve(c2, r2, in2, null);
    const init = new Float32Array(n);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) init[y * cols + x] = 4 * coarse[Math.min(r2 - 1, y >> 1) * c2 + Math.min(c2 - 1, x >> 1)];
    phi = solve(cols, rows, ins, init);
  } else phi = solve(cols, rows, ins, null);
  // the iterative solve leaves a faint per-cell ripple, and √ amplifies it near the outline
  // where the balloon is steep (it shows as pleats): smooth φ inside the outline first
  {
    const f = { width: cols, height: rows, data: phi }, w = { width: cols, height: rows, data: Float32Array.from(ins) };
    const bp = blur(f, 1.5, 2).data, bw = blur(w, 1.5, 2).data;
    for (let i = 0; i < n; i++) if (ins[i] && bw[i] > 1e-3) phi[i] = bp[i] / bw[i];
  }
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = ins[i] ? Math.sqrt(2 * Math.max(0, phi[i])) : 0;
  return out;
}

/**
 * Repair the depth along the outline. Rim cells (closer than `margin` cells to the
 * edge) get the local surface continued from the trusted interior: a weighted
 * least-squares plane. With capTol = null the rim is replaced by that plane; with a
 * number, the plane (+capTol) only caps the rim from above, which removes lips and
 * spikes but keeps genuine drop-offs (round edges) untouched.
 */
function cleanSubjectDepth(d, inside, cols, rows, margin, smoothCells, capTol = null) {
  const n = cols * rows;
  // 1) masked blur
  let v = Float32Array.from(d);
  if (smoothCells > 0.25) {
    const md = new Float32Array(n), mw = new Float32Array(n);
    for (let i = 0; i < n; i++) { mw[i] = inside[i]; md[i] = inside[i] ? d[i] : 0; }
    const bd = blur({ width: cols, height: rows, data: md }, smoothCells, 2).data;
    const bw = blur({ width: cols, height: rows, data: mw }, smoothCells, 2).data;
    for (let i = 0; i < n; i++) v[i] = bw[i] > 1e-3 ? bd[i] / bw[i] : d[i];
  }
  // 2) drop the outline band and re-grow it from the inside
  const dt = distanceTransform({ width: cols, height: rows, data: Float32Array.from(inside) }, 0.5).data;
  const known = new Uint8Array(n);
  let anyKnown = false;
  for (let i = 0; i < n; i++) if (inside[i] && dt[i] > margin) { known[i] = 1; anyKnown = true; }
  if (!anyKnown) return v;
  // each rim cell continues the local surface: weighted least-squares plane
  // through the reliable interior cells around it, evaluated at the rim cell
  const R = Math.ceil(margin * 2.2);
  const out = Float32Array.from(v);
  for (let i = 0; i < n; i++) {
    if (!inside[i] || known[i]) continue;
    const x0 = i % cols, y0 = (i / cols) | 0;
    let sw = 0, sx = 0, sy = 0, sz = 0, sxx = 0, sxy = 0, syy = 0, sxz = 0, syz = 0;
    for (let dy = -R; dy <= R; dy++) {
      const y = y0 + dy; if (y < 0 || y >= rows) continue;
      for (let dx = -R; dx <= R; dx++) {
        const x = x0 + dx; if (x < 0 || x >= cols) continue;
        const j = y * cols + x; if (!known[j]) continue;
        const w = 1 / (1 + dx * dx + dy * dy);
        sw += w; sx += w * dx; sy += w * dy; sz += w * v[j];
        sxx += w * dx * dx; sxy += w * dx * dy; syy += w * dy * dy; sxz += w * dx * v[j]; syz += w * dy * v[j];
      }
    }
    if (sw === 0) continue;
    // solve [sxx sxy sx; sxy syy sy; sx sy sw] [a b c] = [sxz syz sz]; value at (0,0) is c
    const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, sw]], B = [sxz, syz, sz];
    const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(A);
    if (Math.abs(D) < 1e-9) { if (capTol == null) out[i] = sz / sw; continue; }
    const c = det(A.map((r, k) => [r[0], r[1], B[k]])) / D;
    // never extrapolate beyond the local range of the data (prevents spikes)
    let lo = Infinity, hi = -Infinity;
    for (let dy = -R; dy <= R; dy += 2) for (let dx = -R; dx <= R; dx += 2) {
      const x = x0 + dx, y = y0 + dy; if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
      const j = y * cols + x; if (known[j]) { lo = Math.min(lo, v[j]); hi = Math.max(hi, v[j]); }
    }
    const pad = (hi - lo) * 1.2;
    const plane = Math.min(hi + pad, Math.max(lo - pad, c));
    out[i] = capTol == null ? plane : Math.min(v[i], plane + capTol);
  }
  v = out;
  return v;
}

// ---------------------------------------------------------------------------
// Plane fitting for the box / building style.
// Inverse depth (what Depth-Anything predicts) of a flat face is an affine
// function of the image coordinates, so each face is exactly a plane
// h = a*x + b*y + c in this space.

function kmeans2(points, n, k, iters = 20) {
  // points: Float32Array [x0,y0,x1,y1,...]; deterministic farthest-point init
  const cent = [];
  let mx = 0, my = 0;
  for (let i = 0; i < n; i++) { mx += points[2 * i]; my += points[2 * i + 1]; }
  mx /= n; my /= n;
  let far = 0, best = -1;
  for (let i = 0; i < n; i++) { const d = (points[2 * i] - mx) ** 2 + (points[2 * i + 1] - my) ** 2; if (d > best) { best = d; far = i; } }
  cent.push([points[2 * far], points[2 * far + 1]]);
  while (cent.length < k) {
    let bi = 0, bd = -1;
    for (let i = 0; i < n; i += 3) {
      let dm = Infinity;
      for (const c of cent) dm = Math.min(dm, (points[2 * i] - c[0]) ** 2 + (points[2 * i + 1] - c[1]) ** 2);
      if (dm > bd) { bd = dm; bi = i; }
    }
    cent.push([points[2 * bi], points[2 * bi + 1]]);
  }
  const label = new Int32Array(n);
  for (let it = 0; it < iters; it++) {
    const sum = cent.map(() => [0, 0, 0]);
    for (let i = 0; i < n; i++) {
      let bl = 0, bd = Infinity;
      for (let c = 0; c < k; c++) { const d = (points[2 * i] - cent[c][0]) ** 2 + (points[2 * i + 1] - cent[c][1]) ** 2; if (d < bd) { bd = d; bl = c; } }
      label[i] = bl; sum[bl][0] += points[2 * i]; sum[bl][1] += points[2 * i + 1]; sum[bl][2]++;
    }
    for (let c = 0; c < k; c++) if (sum[c][2]) cent[c] = [sum[c][0] / sum[c][2], sum[c][1] / sum[c][2]];
  }
  return label;
}

/** Least-squares plane z = a x + b y + c, with one round of outlier rejection. */
function fitPlane(xs, ys, zs) {
  const solve = (use) => {
    let sxx = 0, sxy = 0, syy = 0, sx = 0, sy = 0, sn = 0, sxz = 0, syz = 0, sz = 0;
    for (let i = 0; i < xs.length; i++) {
      if (use && !use[i]) continue;
      const x = xs[i], y = ys[i], z = zs[i];
      sxx += x * x; sxy += x * y; syy += y * y; sx += x; sy += y; sn++; sxz += x * z; syz += y * z; sz += z;
    }
    // 3x3 normal equations via Cramer's rule
    const A = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, sn]], B = [sxz, syz, sz];
    const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(A);
    if (Math.abs(D) < 1e-12) return [0, 0, sn ? sz / sn : 0];
    const col = (j) => A.map((r, i) => r.map((v, jj) => (jj === j ? B[i] : v)));
    return [det(col(0)) / D, det(col(1)) / D, det(col(2)) / D];
  };
  let pl = solve(null);
  const res = zs.map((z, i) => Math.abs(z - (pl[0] * xs[i] + pl[1] * ys[i] + pl[2])));
  const sorted = Array.from(res).sort((a, b) => a - b);
  const cut = Math.max(1e-4, sorted[Math.floor(sorted.length * 0.7)] * 2);
  const use = res.map((r) => r <= cut);
  pl = solve(use);
  return pl;
}

function boxHeights(cols, rows, inside, d, k, convex) {
  // gradients of a smoothed copy → which face each cell belongs to
  // masked (normalised) blur so the background never bleeds into the subject
  const md = new Float32Array(d.length), mw = new Float32Array(d.length);
  for (let i = 0; i < d.length; i++) { mw[i] = inside[i]; md[i] = inside[i] ? d[i] : 0; }
  const bd = blur({ width: cols, height: rows, data: md }, 2, 2).data, bw = blur({ width: cols, height: rows, data: mw }, 2, 2).data;
  const ds = new Float32Array(d.length);
  for (let i = 0; i < d.length; i++) ds[i] = bw[i] > 1e-3 ? bd[i] / bw[i] : 0;
  // stay away from the outline: depth there is blurred into the background
  const dtIn = distanceTransform({ width: cols, height: rows, data: Float32Array.from(inside) }, 0.5).data;
  const margin = Math.max(3, Math.round(Math.min(cols, rows) * 0.07));
  const ids = [], pts = [];
  for (let j = 2; j < rows - 2; j++) for (let i = 2; i < cols - 2; i++) {
    const kk = j * cols + i;
    if (!inside[kk] || dtIn[kk] < margin) continue;
    ids.push(kk);
    pts.push((ds[kk + 1] - ds[kk - 1]) * cols, (ds[kk + cols] - ds[kk - cols]) * cols);
  }
  if (ids.length < 20) return null;
  {
    // trim the most extreme 10% of gradients (creases, corners, noise) before clustering
    const mx = [...pts.filter((_, i) => i % 2 === 0)].sort((a, b) => a - b)[ids.length >> 1];
    const my = [...pts.filter((_, i) => i % 2 === 1)].sort((a, b) => a - b)[ids.length >> 1];
    const dist = ids.map((_, i) => Math.hypot(pts[2 * i] - mx, pts[2 * i + 1] - my));
    const cut = [...dist].sort((a, b) => a - b)[Math.floor(ids.length * 0.9)];
    const keepIds = [], keepPts = [];
    for (let i = 0; i < ids.length; i++) if (dist[i] <= cut) { keepIds.push(ids[i]); keepPts.push(pts[2 * i], pts[2 * i + 1]); }
    ids.length = 0; ids.push(...keepIds); pts.length = 0; pts.push(...keepPts);
  }
  const n = ids.length;
  const label = kmeans2(Float32Array.from(pts), n, Math.min(k, n));
  // fit a plane per cluster on the raw depth (x, y normalised to 0..1)
  const planes = [];
  for (let c = 0; c < k; c++) {
    const xs = [], ys = [], zs = [];
    for (let i = 0; i < n; i++) if (label[i] === c) { const kk = ids[i]; xs.push((kk % cols) / cols); ys.push(Math.floor(kk / cols) / cols); zs.push(d[kk]); }
    if (xs.length < Math.max(12, n * 0.03)) continue; // ignore tiny clusters (noise)
    planes.push(fitPlane(xs, ys, zs));
  }
  const evalP = (pl, i, j) => pl[0] * (i / cols) + pl[1] * (j / cols) + pl[2];
  if (convex && planes.length > 1) {
    // A real face of a convex object is a supporting plane: it never dips below the
    // observed surface. Drop planes that cut into it (noise, rim, shadows).
    let range = 0, lo = Infinity, hi = -Infinity;
    for (let i = 0; i < n; i++) { const v = d[ids[i]]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
    range = hi - lo || 1;
    const tol = range * 0.06;
    const scored = planes.map((pl) => {
      let bad = 0;
      for (let i = 0; i < n; i++) { const kk = ids[i]; if (evalP(pl, kk % cols, Math.floor(kk / cols)) < d[kk] - tol) bad++; }
      return { pl, bad: bad / n };
    });
    const keep = scored.filter((x) => x.bad < 0.12).map((x) => x.pl);
    planes.length = 0;
    planes.push(...(keep.length ? keep : [scored.sort((a, b) => a.bad - b.bad)[0].pl]));
  }
  if (!planes.length) return null;
  const h = new Float32Array(cols * rows);
  const lab = new Int32Array(cols * rows).fill(-1);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const kk = j * cols + i;
    if (!inside[kk]) continue;
    if (convex) {
      // a convex solid's visible surface is the lower envelope of its face planes → crisp straight ridges
      let v = Infinity;
      for (const pl of planes) v = Math.min(v, evalP(pl, i, j));
      h[kk] = v;
    } else {
      let bl = 0, be = Infinity;
      for (let c = 0; c < planes.length; c++) { const e = Math.abs(d[kk] - evalP(planes[c], i, j)); if (e < be) { be = e; bl = c; } }
      lab[kk] = bl;
    }
  }
  if (!convex) {
    // majority filter cleans ragged face borders
    for (let pass = 0; pass < 2; pass++) {
      const nl = Int32Array.from(lab);
      for (let j = 1; j < rows - 1; j++) for (let i = 1; i < cols - 1; i++) {
        const kk = j * cols + i;
        if (lab[kk] < 0) continue;
        const cnt = new Map();
        for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const l = lab[kk + dj * cols + di]; if (l >= 0) cnt.set(l, (cnt.get(l) || 0) + 1); }
        let bl = lab[kk], bc = 0;
        for (const [l, c] of cnt) if (c > bc) { bc = c; bl = l; }
        nl[kk] = bl;
      }
      lab.set(nl);
    }
    for (let kk = 0; kk < h.length; kk++) if (lab[kk] >= 0) { const i = kk % cols, j = Math.floor(kk / cols); h[kk] = evalP(planes[lab[kk]], i, j); }
  }
  // normalise to 0..1 over the subject
  let mn = Infinity, mx = -Infinity;
  for (let kk = 0; kk < h.length; kk++) if (inside[kk]) { mn = Math.min(mn, h[kk]); mx = Math.max(mx, h[kk]); }
  const r = mx - mn || 1;
  for (let kk = 0; kk < h.length; kk++) h[kk] = inside[kk] ? (h[kk] - mn) / r : 0;
  return { h, faces: planes.length, planes, evalP };
}

/** Remove specks and stair-steps from a hard AI cut-out: small blur, then threshold. */
/**
 * Outline of a closed, rounded thing (helmet, ball, fruit): trim thin strands first
 * (fingers holding it, stray AI bits), then close bites and gaps up to `amount` of its size
 * (a helmet's face opening seen from the side), so it builds as one rounded body.
 */
function closeOutline(mask, amount) {
  const w = mask.width, h = mask.height, n = w * h;
  const inv = (f) => { const o = makeField(w, h); for (let i = 0; i < n; i++) o.data[i] = f.data[i] >= 0.5 ? 0 : 1; return o; };
  const grow = (f, r) => { const d = distanceTransform(inv(f), 0.5, false).data, o = makeField(w, h); for (let i = 0; i < n; i++) o.data[i] = f.data[i] >= 0.5 || d[i] <= r ? 1 : 0; return o; };
  const shrink = (f, r) => { const d = distanceTransform(f, 0.5, false).data, o = makeField(w, h); for (let i = 0; i < n; i++) o.data[i] = d[i] > r ? 1 : 0; return o; };
  let area = 0; for (let i = 0; i < n; i++) area += mask.data[i] >= 0.5 ? 1 : 0;
  const size = Math.sqrt(area);
  const rOpen = Math.max(1, size * 0.03), rClose = Math.max(1, size * 0.25 * amount);
  let m = cleanMask(grow(shrink(mask, rOpen), rOpen));
  m = shrink(grow(m, rClose), rClose);
  // never lose the main body: keep the original wherever the opening ate into it
  const keep = cleanMask(grow(shrink(mask, rOpen * 0.5), rOpen * 0.5));
  for (let i = 0; i < n; i++) if (keep.data[i] >= 0.5) m.data[i] = 1;
  return cleanMask(m);
}

/**
 * The cut-out for the full-3D AI (TripoSR): the AI mask with the depth-based fixes (shadows and
 * floor taken out, bites put back; cached with the other styles) and thin strands trimmed (a hand
 * holding the object), so only the object itself is reconstructed.
 * @param {{imageData: ImageData, depth: object|null, mask: object|null}} src
 */
export function cutoutFor3D(src) {
  const { imageData } = src, W = imageData.width, H = imageData.height;
  if (!src.mask) return makeField(W, H, 1);
  let mask = resample(src.mask, W, H);
  if (src.depth) {
    const key = src.depth, hit = unbleedCache.get(key);
    if (hit && hit.mask === src.mask && hit.W === W) mask = hit.fixedMask;
    else {
      const depth = resample(src.depth, W, H);
      let ub = unbleedDepth(depth, mask), fixedMask = mask;
      if (ub.bg) { const rm = refineMaskWithDepth(mask, depth, ub.bg); if (rm !== mask) { fixedMask = rm; ub = unbleedDepth(depth, rm); } }
      fixedMask = smoothOutline(fixedMask);
      unbleedCache.set(key, { mask: src.mask, W, ub, fixedMask });
      mask = fixedMask;
    }
  }
  return trimStrands(mask);
}

/** an opening (shrink, then grow back) that drops strands thinner than ~4% of the subject, keeping the main body exact */
function trimStrands(mask) {
  const w = mask.width, h = mask.height, n = w * h;
  let area = 0; for (let i = 0; i < n; i++) area += mask.data[i] >= 0.5 ? 1 : 0;
  const r = Math.max(1, Math.sqrt(area) * 0.02);
  const dIn = distanceTransform(mask, 0.5, false).data;
  const core = makeField(w, h); for (let i = 0; i < n; i++) core.data[i] = dIn[i] > r ? 1 : 0;
  const coreC = cleanMask(core); // the main body only (specks and cut-off bits gone)
  const inv2 = makeField(w, h); for (let i = 0; i < n; i++) inv2.data[i] = coreC.data[i] >= 0.5 ? 0 : 1;
  const dOut = distanceTransform(inv2, 0.5, false).data;
  const out = makeField(w, h);
  for (let i = 0; i < n; i++) out.data[i] = mask.data[i] >= 0.5 && dOut[i] <= r + 1.5 ? 1 : 0;
  return cleanMask(out);
}

function smoothOutline(mask) {
  const r = Math.max(1, Math.round(Math.max(mask.width, mask.height) * +(globalThis.__PF_SMO ?? 0.004)));
  const b = blur(mask, r, 2);
  const out = makeField(mask.width, mask.height);
  for (let i = 0; i < out.data.length; i++) out.data[i] = b.data[i] >= 0.5 ? 1 : 0;
  return out;
}

/** True when the subject's outline is a box seen with three sides showing (a clean hexagon). */
export function looksLikeBox(mask) {
  if (!mask) return false;
  const hull = maskHull(mask);
  if (!hull || !hexagonBox(hull)) return false;
  // the outline must actually fill its hexagon (not a round or spiky shape)
  let a = 0; for (const v of mask.data) a += v >= 0.5 ? 1 : 0;
  let ah = 0; for (let i = 0; i < hull.length; i++) { const p = hull[i], q = hull[(i + 1) % hull.length]; ah += p[0] * q[1] - q[0] * p[1]; }
  return a / (Math.abs(ah) / 2) > 0.95;
}

/** Convex hull of the mask's pixels as a polygon (x right, y down), in pixel units. */
function maskHull(mask) {
  const { width: w, height: h, data } = mask, pts = [];
  for (let y = 0; y < h; y++) {
    let a = -1, b = -1;
    for (let x = 0; x < w; x++) if (data[y * w + x] >= 0.5) { if (a < 0) a = x; b = x; }
    if (a >= 0) pts.push([a, y], [a, y + 1], [b + 1, y], [b + 1, y + 1]);
  }
  if (pts.length < 3) return null;
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  lo.pop(); up.pop();
  return lo.concat(up);
}

/**
 * Fit a hexagon to a convex outline and read off a box's three edges. Under an
 * orthographic view the outline of a box showing three sides is a hexagon with sides
 * p1, p2, p3, -p1, -p2, -p3, and p_i = (first two rows of R)·L_i e_i, so
 * Σ p_i p_iᵀ / L_i² = I: three linear equations for the three 1/L_i².
 * Returns { dirs: [2D edge directions], len: [true edge lengths] } or null.
 */
function hexagonBox(hull) {
  if (!hull || hull.length < 6) return null;
  let poly = hull.slice();
  // simplify to 6 corners: repeatedly drop the corner that adds the least area
  const area = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
  let perim = 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; perim += Math.hypot(b[0] - a[0], b[1] - a[1]); }
  while (poly.length > 6) {
    let bi = 0, ba = Infinity;
    for (let i = 0; i < poly.length; i++) { const ar = area(poly[(i + poly.length - 1) % poly.length], poly[i], poly[(i + 1) % poly.length]); if (ar < ba) { ba = ar; bi = i; } }
    poly.splice(bi, 1);
  }
  const sides = poly.map((a, i) => { const b = poly[(i + 1) % 6]; return [b[0] - a[0], b[1] - a[1]]; });
  // opposite sides of a box outline are equal and parallel: check, then average
  const P = [];
  for (let i = 0; i < 3; i++) {
    const a = sides[i], b = sides[i + 3];
    const la = Math.hypot(...a), lb = Math.hypot(...b);
    if (la < perim * 0.04 || lb < perim * 0.04) return null; // a corner is missing: not 3 sides
    const cos = -(a[0] * b[0] + a[1] * b[1]) / (la * lb);
    if (cos < 0.85 || Math.min(la, lb) / Math.max(la, lb) < 0.7) return null; // not a box outline (phone-photo perspective is fine)
    P.push([(a[0] - b[0]) / 2, -(a[1] - b[1]) / 2]); // y up
  }
  // solve Σ w_i [x_i², y_i², x_i y_i] = [1, 1, 0] for w_i = 1/L_i²
  const A = P.map(([x, y]) => [x * x, y * y, x * y]);
  const M = [[A[0][0], A[1][0], A[2][0]], [A[0][1], A[1][1], A[2][1]], [A[0][2], A[1][2], A[2][2]]], B = [1, 1, 0];
  const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const D = det3(M);
  if (Math.abs(D) < 1e-12) return null;
  const wv = [0, 1, 2].map((c) => det3(M.map((r, q) => r.map((v, cc) => (cc === c ? B[q] : v)))) / D);
  if (wv.some((v) => !(v > 0))) return null;
  // each edge's projection can't be longer than the edge itself (sanity)
  const len = wv.map((v) => 1 / Math.sqrt(v));
  for (let i = 0; i < 3; i++) if (Math.hypot(...P[i]) > len[i] * 1.001) return null;
  return { dirs: P, len };
}

/**
 * Rebuild a whole box from its visible faces. Each visible face is a plane d = a·x + b·y + c
 * in the AI depth (relative inverse depth, image coords). The depth scale k is unknown,
 * but a box's faces meet at right angles, which fixes it: for face normals
 * (k·a, -k·b, -1)·(k·a', -k·b', -1) = 0 → k² = -1 / (a·a' + b·b'). The three orthogonal
 * axes plus how far the visible surface reaches along each give the box's true size.
 * Returns null when the faces don't fit a box (then the relief is used instead).
 */
function reconstructCuboid(planes, evalP, inside, cols, rows, width, outline = null, sample = null) {
  if (!planes || planes.length < 2) return null;
  // which face each cell shows (lower envelope = the visible plane), and how many cells
  const count = new Array(planes.length).fill(0);
  let nIn = 0;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (!inside[j * cols + i]) continue;
    nIn++;
    let bi = 0, bv = Infinity;
    for (let c = 0; c < planes.length; c++) { const v = evalP(planes[c], i, j); if (v < bv) { bv = v; bi = c; } }
    count[bi]++;
  }
  const faces = planes.map((pl, c) => ({ pl, n: count[c] })).filter((f) => f.n > nIn * 0.04).sort((a, b) => b.n - a.n).slice(0, 3);
  if (faces.length < 2) return null;
  // depth scale from the right angles between faces (least squares over the pairs)
  let num = 0, den = 0;
  for (let x = 0; x < faces.length; x++) for (let y = x + 1; y < faces.length; y++) {
    const sxy = faces[x].pl[0] * faces[y].pl[0] + faces[x].pl[1] * faces[y].pl[1];
    num += sxy; den += sxy * sxy;
  }
  if (!(den > 0) || num >= 0) return null;
  const k = Math.sqrt(-num / den);
  const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  const cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  // world: x right, y up (image y flipped), z towards the camera = k·depth
  const normals = faces.map((f) => norm([-k * f.pl[0], k * f.pl[1], 1]));
  for (let x = 0; x < normals.length; x++) for (let y = x + 1; y < normals.length; y++) {
    if (Math.abs(dot(normals[x], normals[y])) > 0.2) return null; // not a box (roof, cylinder, …)
  }
  // orthonormal axes, biggest face first
  const u1 = normals[0];
  const u2 = norm(normals[1].map((c, q) => c - dot(normals[1], u1) * u1[q]));
  const u3 = norm(cross(u1, u2));
  const axes = [u1, u2, u3];
  // extent of the visible surface along each axis = the box's size
  const proj = [[], [], []];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    if (!inside[j * cols + i]) continue;
    let v = Infinity;
    for (const f of faces) v = Math.min(v, evalP(f.pl, i, j));
    const P = [i / cols, -j / cols, k * v];
    for (let q = 0; q < 3; q++) proj[q].push(dot(P, axes[q]));
  }
  const lo = [0, 0, 0], hi = [0, 0, 0];
  let ext = proj.map((a, q) => { a.sort((x, y) => x - y); lo[q] = a[Math.floor(a.length * 0.005)]; hi[q] = a[Math.floor(a.length * 0.995)]; return hi[q] - lo[q]; });
  if (ext.some((e) => !(e > 0))) return null;
  let method = 'depth';
  if (faces.length === 3 && outline) {
    // with three sides showing, the outline is a hexagon whose sides are the box's three
    // edges seen from the camera: that gives exact proportions without trusting depth scale
    const hx = hexagonBox(outline);
    if (hx) {
      // match each hexagon edge to the depth axis it is closest to (projected direction)
      const used = new Set(), e2 = [0, 0, 0];
      for (let q = 0; q < 3; q++) {
        let best = -1, bs = -1;
        for (let t = 0; t < 3; t++) {
          if (used.has(t)) continue;
          const a = axes[q], d = hx.dirs[t];
          const sc = Math.abs(a[0] * d[0] + a[1] * d[1]) / (Math.hypot(a[0], a[1]) * Math.hypot(d[0], d[1]) + 1e-9);
          if (sc > bs) { bs = sc; best = t; }
        }
        used.add(best); e2[q] = hx.len[best];
      }
      // hexagon lengths are in outline units: scale them to the depth estimate's overall size
      const sc = Math.cbrt((ext[0] * ext[1] * ext[2]) / (e2[0] * e2[1] * e2[2]));
      ext = e2.map((v) => v * sc);
      method = 'outline';
    }
  }
  // stand it on its bottom: the axis closest to "up" in the photo becomes Z
  let up = 0;
  for (let q = 1; q < 3; q++) if (Math.abs(axes[q][1]) > Math.abs(axes[up][1])) up = q;
  const hz = [0, 1, 2].filter((q) => q !== up);
  // keep the photo's left-right order: the horizontal axis most aligned with image x becomes X
  if (Math.abs(axes[hz[1]][0]) > Math.abs(axes[hz[0]][0])) hz.reverse();
  const s = width / Math.max(ext[hz[0]], ext[hz[1]]);
  const X = ext[hz[0]] * s, Y = ext[hz[1]] * s, Z = ext[up] * s;
  const info = { size: [X, Y, Z], faces: faces.length, k, method };
  if (!sample) {
    const V = [[0, 0, 0], [X, 0, 0], [X, Y, 0], [0, Y, 0], [0, 0, Z], [X, 0, Z], [X, Y, Z], [0, Y, Z]];
    const F = [[0, 2, 1], [0, 3, 2], [4, 5, 6], [4, 6, 7], [0, 1, 5], [0, 5, 4], [1, 2, 6], [1, 6, 5], [2, 3, 7], [2, 7, 6], [3, 0, 4], [3, 4, 7]];
    return { positions: new Float32Array(V.flat()), indices: new Uint32Array(F.flat()), cuboid: info };
  }
  // where each output axis points in the photo's 3D frame: X towards image right, Z up,
  // Y chosen so the frame stays right-handed (otherwise the print would be a mirror image)
  const q3 = [hz[0], hz[1], up];
  const sg = [Math.sign(axes[hz[0]][0]) || 1, 1, Math.sign(axes[up][1]) || 1];
  const A = q3.map((q, a) => axes[q].map((c) => c * sg[a]));
  if (dot(cross(A[0], A[1]), A[2]) < 0) { sg[1] = -1; A[1] = A[1].map((c) => -c); }
  const cen = q3.map((q, a) => (sg[a] * (lo[q] + hi[q])) / 2);
  const E = [X / s, Y / s, Z / s];
  const avg = [0, 0, 0];
  { let n = 0; const c = [0, 0, 0]; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (inside[j * cols + i]) { sample(i, j, c); avg[0] += c[0]; avg[1] += c[1]; avg[2] += c[2]; n++; } for (let q = 0; q < 3; q++) avg[q] /= Math.max(1, n); }
  // photo colour at a point of the box surface (output mm); a hidden side borrows the opposite side
  const tmp = [0, 0, 0];
  const colorAt = (o, face) => {
    const P = [0, 0, 0], loc = [o[0] / s - E[0] / 2, o[1] / s - E[1] / 2, o[2] / s - E[2] / 2];
    if (face) {
      const [a, side] = face;
      const nz = A[a][2] * (side ? 1 : -1);
      if (nz < 0.05) { if (-nz >= 0.05) loc[a] = -loc[a]; else return avg; }
    }
    for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) P[c] += (cen[a] + loc[a]) * A[a][c];
    return sample(P[0] * cols, -P[1] * cols, tmp).slice();
  };
  // surface lattice: shared vertices along the edges keep it watertight
  const L = Math.max(X, Y, Z), nDiv = [X, Y, Z].map((d) => Math.max(1, Math.round((d / L) * 64)));
  const size = [X, Y, Z];
  const pos = [], col = [], idx = [], ids = new Map();
  const vert = (g, face) => {
    const key = g[0] + ',' + g[1] + ',' + g[2];
    let id = ids.get(key);
    if (id === undefined) {
      id = pos.length / 3; ids.set(key, id);
      const o = g.map((v, a) => (v / nDiv[a]) * size[a]);
      pos.push(o[0], o[1], o[2]);
      col.push(...colorAt(o, face));
    }
    return id;
  };
  for (let a = 0; a < 3; a++) for (const side of [0, 1]) {
    const u = (a + 1) % 3, v = (a + 2) % 3;
    for (let p = 0; p < nDiv[u]; p++) for (let q = 0; q < nDiv[v]; q++) {
      const g = (pu, qv) => { const r = [0, 0, 0]; r[a] = side ? nDiv[a] : 0; r[u] = pu; r[v] = qv; return vert(r, [a, side]); };
      const p00 = g(p, q), p10 = g(p + 1, q), p11 = g(p + 1, q + 1), p01 = g(p, q + 1);
      if (side) idx.push(p00, p10, p11, p00, p11, p01); else idx.push(p00, p11, p10, p00, p01, p11);
    }
  }
  return { positions: new Float32Array(pos), indices: new Uint32Array(idx), colors: new Float32Array(col), cuboid: info };
}

/**
 * @param {string} styleId
 * @param {{imageData: ImageData, depth: object|null, mask: object|null}} src
 * @param {object} p params
 */
const unbleedCache = new WeakMap(), colorCache = new WeakMap();

export function generateMesh(styleId, src, p) {
  const ctx = {};
  const out = generateMeshInner(styleId, src, p, ctx);
  out.mask = ctx.mask; // the cut-out actually used (after the depth-based fixes)
  if (!out.colors && ctx.colorMap) {
    const { rgb, cols, rows, cell } = ctx.colorMap;
    out.colors = colorHeightfield(out.positions, gridSampler(rgb, cols, rows), rows, cell);
    if (out.hidden && out.hidden.length) {
      // sides the camera never saw get softened colours: a projected photo would streak there
      // (two blur levels: slightly soft where the surface still half faces the camera, very
      // soft on the sides and back, where any detail would be stretched into stripes)
      const sz = Math.min(rgb[0].width, rgb[0].height);
      const softAt = (frac) => colorHeightfield(out.positions, gridSampler(rgb.map((f) => blur(f, Math.max(2, sz * frac), 2)), cols, rows), rows, cell);
      const soft = softAt(0.03), verySoft = softAt(0.12);
      // per-vertex facing (normal's z): facing the camera keeps the sharp photo, steep and
      // hidden surfaces fade to the softened colours
      const P = out.positions, I = out.indices, nz = new Float32Array(P.length / 3), nl = new Float32Array(P.length / 3);
      for (let t = 0; t < I.length; t += 3) {
        const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
        const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(nx, ny, z);
        for (const v of [I[t], I[t + 1], I[t + 2]]) { nz[v] += z; nl[v] += l; }
      }
      const isHidden = new Uint8Array(P.length / 3); for (const v of out.hidden) isHidden[v] = 1;
      for (let v = 0; v < nz.length; v++) {
        const c = nz[v] / Math.max(1e-9, nl[v]);
        const f = isHidden[v] ? 0 : Math.min(1, Math.max(0, (c - 0.45) / 0.35));
        const g = isHidden[v] ? 0 : Math.min(1, Math.max(0, (c - 0.2) / 0.3));
        for (let q = 0; q < 3; q++) out.colors[v * 3 + q] = f * out.colors[v * 3 + q] + (1 - f) * (g * soft[v * 3 + q] + (1 - g) * verySoft[v * 3 + q]);
      }
    }
  }
  return out;
}

function generateMeshInner(styleId, src, p, ctx) {
  const { imageData } = src;
  const W = imageData.width, H = imageData.height;
  const fullMask = src.mask || makeField(W, H, 1);
  let mask = src.mask ? resample(src.mask, W, H) : fullMask;
  const aiMask = mask; // the cut-out as the AI made it, before the depth-based fixes
  let depth = src.depth ? resample(src.depth, W, H) : null;
  // undo the background bleed along the outline before anything else uses the depth
  // (when there's no background to measure it, the old outline-band repair is used instead)
  let rimBand = 0.07, rimPx = 0;
  if (depth && src.mask) {
    // cached per (depth, mask) pair: style and slider changes don't redo it
    const key = src.depth, hit = unbleedCache.get(key);
    let ub, fixedMask;
    if (hit && hit.mask === src.mask && hit.W === W) ({ ub, fixedMask } = hit);
    else {
      ub = unbleedDepth(depth, mask);
      fixedMask = mask;
      if (ub.bg) {
        // let the depth fix the cut-out (shadows included, bites taken out), then redo the bleed fit
        const rm = refineMaskWithDepth(mask, depth, ub.bg);
        if (rm !== mask) { fixedMask = rm; ub = unbleedDepth(depth, rm); }
      }
      fixedMask = smoothOutline(fixedMask);
      unbleedCache.set(key, { mask: src.mask, W, ub, fixedMask });
    }
    mask = fixedMask;
    depth = ub.field;
    if (ub.radius >= 0) { rimBand = 0; rimPx = ub.radius > 0 ? Math.ceil(ub.radius * Math.sqrt(ub.passes || 2) * 1.5) + Math.abs(ub.shift || 0) : 0; }
  }

  ctx.mask = mask;
  // photo colours (cached per cut-out: slider changes don't redo them)
  let photoMask = mask; // colours come from the real cut-out
  const rgbFor = (useMask) => {
    const m = useMask ? photoMask : imageData, key = `${useMask ? 1 : 0}${p.evenLight ? 1 : 0}`;
    let e = colorCache.get(m);
    if (!e || e.depth !== depth) { e = { depth }; colorCache.set(m, e); }
    if (!e[key]) {
      let rgb = photoColors(imageData, useMask ? photoMask : null);
      if (p.evenLight && depth && useMask) rgb = evenLighting(rgb, depth, photoMask);
      e[key] = rgb;
    }
    return e[key];
  };
  const withRgb = (fields) => { const c = rgbFor(true); return { ...fields, r: c[0], g: c[1], b: c[2] }; };
  const setColors = (cropped, cols, rows, cell) => { ctx.colorMap = { rgb: [cropped.fields.r, cropped.fields.g, cropped.fields.b], cols, rows, cell }; };
  switch (styleId) {
    case 'relief': {
      const { cols, rows } = gridSize(W, H, p.resolution);
      const cell = p.width / (cols - 1);
      ctx.colorMap = { rgb: rgbFor(false), cols, rows, cell };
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

    case 'box': {
      // a box is convex: if the outline clearly isn't (car wheels, L-shapes), don't force it
      let convex = p.convex;
      let m0 = mask;
      if (p.convex) {
        const hull = convexHullMask(mask);
        let a = 0, ah = 0;
        for (let i = 0; i < mask.data.length; i++) { a += mask.data[i] >= 0.5 ? 1 : 0; ah += hull.data[i] >= 0.5 ? 1 : 0; }
        if (ah > 0 && a / ah < 0.93) convex = false;
        else if (p.straight) m0 = hull;
      }
      const cropped = cropToMask(withRgb({ depth, lum: luminance(imageData) }), m0);
      const cm = cropped.mask;
      const { cols, rows } = gridSize(cm.width, cm.height, p.resolution);
      const cell = p.width / (cols - 1);
      setColors(cropped, cols, rows, cell);
      const gm = resample(blur(cm, Math.max(0.5, (cm.width / cols) * 0.5), 1), cols, rows);
      const inside = new Uint8Array(cols * rows);
      for (let k = 0; k < inside.length; k++) inside[k] = gm.data[k] >= 0.5 ? 1 : 0;
      const dRaw = resample(cropped.fields.depth || cropped.fields.lum, cols, rows);
      const dClean = rimBand > 0 ? cleanSubjectDepth(dRaw.data, inside, cols, rows, Math.max(2, Math.round(Math.min(cols, rows) * rimBand)), 0) : dRaw.data;
      const fit = boxHeights(cols, rows, inside, dClean, p.faces, convex);
      if (fit && convex && p.solid3d) {
        // a box seen with 2–3 sides showing: rebuild the whole cuboid, not just the visible relief
        const cuboid = reconstructCuboid(fit.planes, fit.evalP, inside, cols, rows, p.width, maskHull(mask), gridSampler([cropped.fields.r, cropped.fields.g, cropped.fields.b], cols, rows));
        if (cuboid) return cuboid;
      }
      const hn = fit ? fit.h : equalizeDepth(dRaw, gm, 0).data;
      let tex = null;
      if (p.texture > 0) {
        const l = cropped.fields.lum, low = blur(l, Math.max(2, l.width / 80), 2), hp = makeField(l.width, l.height);
        for (let i = 0; i < hp.data.length; i++) hp.data[i] = Math.max(-1, Math.min(1, (l.data[i] - low.data[i]) * 4));
        tex = resample(hp, cols, rows);
      }
      const depthMm = (p.width * p.depthPct) / 100;
      const top = new Float32Array(cols * rows), bottom = new Float32Array(cols * rows);
      for (let k = 0; k < top.length; k++) {
        if (!inside[k]) continue;
        top[k] = p.base + Math.max(0, hn[k] * depthMm + (tex ? tex.data[k] * p.texture * 0.5 : 0));
      }
      return buildHeightfieldSolid({ cols, rows, cell, top, bottom, inside, edgeField: gm.data });
    }

    case 'object': {
      if (p.mirror && (p.fillGaps ?? 0) > 0) {
        // a closed, rounded thing: openings the depth fix took out as "background" (a helmet's
        // face opening looks as deep as the wall behind it) belong to the object
        // (only inside the outline's convex hull: bits the fix rightly dropped further out, like
        // the hand holding it, stay out)
        const hull = convexHullMask(mask), u = makeField(W, H);
        for (let i = 0; i < u.data.length; i++) u.data[i] = mask.data[i] >= 0.5 || (aiMask.data[i] >= 0.5 && hull.data[i] >= 0.5) ? 1 : 0;
        photoMask = u; // ...and so are their colours
        mask = closeOutline(u, p.fillGaps); ctx.mask = mask;
      }
      const cropped = cropToMask(withRgb({ depth, lum: luminance(imageData) }), mask);
      const cm = cropped.mask;
      const { cols, rows } = gridSize(cm.width, cm.height, p.resolution);
      const cell = p.width / (cols - 1);
      setColors(cropped, cols, rows, cell);
      const gm = resample(blur(cm, Math.max(0.5, (cm.width / cols) * 0.5), 1), cols, rows);
      const ins = new Uint8Array(cols * rows);
      for (let k = 0; k < ins.length; k++) ins[k] = gm.data[k] >= 0.5 ? 1 : 0;
      const raw = resample(cropped.fields.depth || cropped.fields.lum, cols, rows);
      let cleaned;
      if (rimBand > 0) {
        // no background to measure the bleed: rebuild a band along the outline
        const margin = Math.max(2, Math.round(Math.min(cols, rows) * rimBand));
        cleaned = { width: cols, height: rows, data: cleanSubjectDepth(raw.data, ins, cols, rows, margin, p.smoothing) };
      } else {
        // bleed already removed: only cap the strip it touched, in case it overshot
        const capCells = rimPx > 0 ? Math.max(1, Math.ceil(rimPx * cols / cm.width)) : 0;
        let lo = Infinity, hi = -Infinity;
        for (let k = 0; k < ins.length; k++) if (ins[k]) { lo = Math.min(lo, raw.data[k]); hi = Math.max(hi, raw.data[k]); }
        cleaned = { width: cols, height: rows, data: cleanSubjectDepth(raw.data, ins, cols, rows, capCells, p.smoothing, capCells ? (hi - lo) * 0.03 : null) };
        if (!capCells) cleaned.data = cleanSubjectDepth(raw.data, ins, cols, rows, 0, p.smoothing);
      }
      const gd = equalizeDepth(cleaned, gm, p.equalize);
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
      // full object: the back is a blend of the front's mirror image and a rounded "inflated"
      // shape of the outline, √(2φ) with ∇²φ = −1: a part is about as thick as it is wide
      // there (a tube gets a round cross-section), so the hidden side gets a real-world scale
      const shell = p.mirror ? (p.shell ?? 0) : 0;
      const roundFront = p.mirror ? (p.roundFront ?? 0) : 0;
      const dome = p.mirror && ((p.roundBack ?? 0) > 0 || roundFront > 0) ? inflate(gm.data, cols, rows) : null;
      const rb = dome ? (p.roundBack ?? 0) : 0;
      let filled = null;
      if (shell > 0) {
        // round things (helmets, balls, fruit): pits and openings the AI sees into (a
        // helmet's face opening), however wide, are filled in like a closed shell: the front
        // is lifted to its concave envelope. A ball or a cone is already concave there and
        // comes out unchanged.
        const hs = new Float32Array(top.length);
        for (let k = 0; k < hs.length; k++) hs[k] = gm.data[k] >= 0.5 ? Math.max(0, gd.data[k] * depthMm + (tex ? tex.data[k] * p.texture * 0.5 : 0)) : 0;
        filled = concaveEnvelope(hs, gm.data, cols, rows);
      }
      let frontShape = null, domeMax = 0;
      if (dome) for (const v of dome) if (v > domeMax) domeMax = v;
      if (roundFront > 0 && dome) {
        // round things: the front is a smooth dome over the outline that curves down to meet
        // the back at the edge on every side (no straight walls), and the AI depth only adds
        // its surface detail (pits already filled) on top
        const src = filled || (() => { const a = new Float32Array(top.length); for (let k = 0; k < a.length; k++) a[k] = gm.data[k] >= 0.5 ? Math.max(0, gd.data[k] * depthMm) : 0; return a; })();
        const wsum = blur({ width: cols, height: rows, data: Float32Array.from(gm.data, (v) => (v >= 0.5 ? 1 : 0)) }, Math.max(2, Math.min(cols, rows) * 0.06), 2).data;
        const lo = blur({ width: cols, height: rows, data: src }, Math.max(2, Math.min(cols, rows) * 0.06), 2).data;
        let mxd = 0; for (const v of dome) if (v > mxd) mxd = v;
        const lim = 0.1 * depthMm;
        frontShape = new Float32Array(top.length);
        for (let k = 0; k < top.length; k++) {
          if (gm.data[k] < 0.5) continue;
          const det = Math.max(-lim, Math.min(lim, src[k] - lo[k] / Math.max(1e-3, wsum[k])));
          const e = dome[k] / Math.max(1e-6, mxd); // detail fades out towards the rim
          frontShape[k] = Math.max(0, 0.9 * depthMm * e + det * Math.min(1, e * 3));
        }
      }
      let taperMm = 0;
      if (dome && (p.taper ?? 0) > 0) { let mx = 0; for (const v of dome) if (v > mx) mx = v; taperMm = p.taper * mx * cell; }
      for (let k = 0; k < top.length; k++) {
        if (gm.data[k] < 0.5) continue;
        inside[k] = 1;
        let h = gd.data[k] * depthMm + (tex ? tex.data[k] * p.texture * 0.5 : 0);
        h = Math.max(0, h);
        if (filled && filled[k] > h) h += shell * (filled[k] - h);
        if (frontShape) {
          // fully the smooth dome near the outline (it is steep there, where any bump in the
          // depth shows as ridges); the AI's own shape keeps its say in the middle
          const e = Math.min(1, (3 * dome[k]) / Math.max(1e-6, domeMax));
          const r = roundFront + (1 - roundFront) * (1 - e);
          h += r * (frontShape[k] - h);
        }
        top[k] = (frontShape ? p.base * (1 - roundFront) : p.base) + h;
        bottom[k] = p.mirror ? -(p.backScale ?? 1) * ((1 - rb) * h + (dome ? rb * dome[k] * cell : 0)) : 0;
        if (dome && taperMm > 0) {
          // round objects: front and back meet at the outline (no straight wall around the edge)
          const e = Math.min(1, (dome[k] * cell) / taperMm);
          const t = Math.sqrt(e * (2 - e)); // quarter circle
          const mid = bottom[k] * 0.5;
          top[k] = mid + (top[k] - mid) * t;
        }
      }
      if (p.mirror) {
        // close front and back smoothly over the last few cells of the outline (a rounded rim):
        // a round part's sides are vertical at its widest line, and a straight wall there would
        // step along the pixel outline and show as pleats
        const dt = roundFront > 0 ? distanceTransform({ width: cols, height: rows, data: Float32Array.from(inside) }, 0.5).data : null;
        const band = Math.max(4, Math.round(Math.min(cols, rows) * 0.04));
        // the line where front and back meet, smoothed so it runs evenly round the object
        if (dt) { // (round things only: other full objects keep their straight rim, which fits them better)
        const midF = new Float32Array(top.length), msk1 = Float32Array.from(inside);
        for (let k = 0; k < top.length; k++) midF[k] = inside[k] ? (top[k] + bottom[k]) / 2 : 0;
        const mR = Math.max(3, Math.min(cols, rows) * 0.04);
        const mB = blur({ width: cols, height: rows, data: midF }, mR, 2).data, mW = blur({ width: cols, height: rows, data: msk1 }, mR, 2).data;
        for (let k = 0; k < top.length; k++) {
          if (!inside[k] || dt[k] > band + 1) continue;
          const w = Math.min(1, Math.max(0, (dt[k] - 1) / band)), sq = w * (2 - w); // eases in: no vertical cliff at the rim
          const mid = Math.min(top[k], Math.max(bottom[k], mW[k] > 1e-3 ? mB[k] / mW[k] : (top[k] + bottom[k]) / 2));
          const half = Math.max(0.15, ((top[k] - bottom[k]) / 2) * sq); // keep a 0.3 mm rim: a closed, non-degenerate solid
          top[k] = mid + half; bottom[k] = mid - half;
        }
        // near the outline a round surface is steep, so the pixel steps of the outline become
        // ridges: smooth both surfaces there (masked blur, fading out away from the edge)
        {
          const R = 2, B = 12, msk = Float32Array.from(inside);
          const bw = blur({ width: cols, height: rows, data: msk }, R, 2).data;
          for (const f of [top, bottom]) {
            const md = new Float32Array(f.length); for (let k = 0; k < f.length; k++) md[k] = inside[k] ? f[k] : 0;
            const bd = blur({ width: cols, height: rows, data: md }, R, 2).data;
            for (let k = 0; k < f.length; k++) {
              if (!inside[k] || dt[k] > B || bw[k] < 1e-3) continue;
              const a = Math.min(1, Math.max(0, (B - dt[k]) / (B / 2)));
              f[k] = f[k] + a * (bd[k] / bw[k] - f[k]);
            }
          }
        }
        }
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
      const cropped = cropToMask(withRgb({ depth, lum: luminance(imageData) }), mask);
      const cm = cropped.mask;
      const cw = cm.width, ch = cm.height;
      const { cols, rows } = gridSize(cw, ch, p.resolution);
      const cell = p.width / (cols - 1);
      setColors(cropped, cols, rows, cell);
      const smooth = styleId === 'lowpoly' ? 0 : p.smoothing * (cw / cols);
      let d = cropped.fields.depth || cropped.fields.lum;
      d = blur(d, smooth, 2);
      const gm = resample(blur(cm, Math.max(0.5, (cw / cols) * 0.5), 1), cols, rows);
      const gd = equalizeDepth(resample(d, cols, rows), gm, 0.5);
      // inflation dome: solve ∇²φ = -1 inside the outline (φ = 0 outside); √(2φ) is a
      // smooth, crease-free "balloon" whose cross-section is round for every limb.
      const dome = inflate(gm.data, cols, rows);
      let maxDome = 0;
      for (const v of dome) if (v > maxDome) maxDome = v;
      const dt = distanceTransform(gm, 0.5);
      const edgeSoft = Math.max(2, maxDome * 0.35);
      const top = new Float32Array(cols * rows);
      const bottom = new Float32Array(cols * rows);
      const inside = new Uint8Array(cols * rows);
      const minEdge = Math.min(1.2, p.thickness * 0.2);
      const half = p.flatBack ? 1 : 0.5;
      for (let k = 0; k < top.length; k++) {
        if (gm.data[k] < 0.5) continue;
        inside[k] = 1;
        const dm = dome[k] / Math.max(1e-6, maxDome);
        const edge = Math.min(1, dt.data[k] / edgeSoft);
        const depthTerm = gd.data[k] * Math.sqrt(edge);
        const h = Math.max(minEdge, p.thickness * half * ((1 - p.detail) * dm + p.detail * (0.35 * dm + 0.65 * depthTerm)));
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
      const cropped = cropToMask(withRgb({ depth, lum: luminance(imageData) }), mask);
      const cm = cropped.mask;
      const { cols, rows } = gridSize(cm.width, cm.height, p.resolution);
      const cell = p.width / (cols - 1);
      setColors(cropped, cols, rows, cell);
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
      const cropped = cropToMask(withRgb({ depth, lum: luminance(imageData) }), mask);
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
      const smp = gridSampler([cropped.fields.r, cropped.fields.g, cropped.fields.b], cols, rows);
      return buildVoxels({ cols, rows, block: p.block, heights, colorAt: (i, j) => smp(i, j) });
    }
    default:
      throw new Error('Unknown style ' + styleId);
  }
}
