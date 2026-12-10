// What is in the photo? Zero-shot recognition with MobileCLIP: the image embedding (computed in
// the AI worker) is compared with pre-computed text embeddings of everyday things (labels.json).
// The answer picks the best way to build the model (style + settings) for that kind of object.
import LABELS from './labels.json' with { type: 'json' };

let decoded = null;
function labels() {
  if (!decoded) {
    decoded = LABELS.labels.map((l) => {
      const bytes = Uint8Array.from(atob(l.q), (c) => c.charCodeAt(0));
      const q = new Int8Array(bytes.buffer);
      return { name: l.name, cat: l.cat, v: Float32Array.from(q, (x) => x * l.scale) };
    });
  }
  return decoded;
}

export const CLASSIFY_MODEL = LABELS.model;

/** @param {Float32Array} emb image embedding @returns {{label, cat, conf, cats: [string, number][]}} */
export function classifyEmbedding(emb) {
  let l = 0; for (const x of emb) l += x * x;
  l = Math.sqrt(l) || 1;
  const L = labels();
  const logits = L.map((lab) => { let d = 0; for (let j = 0; j < lab.v.length; j++) d += lab.v[j] * emb[j]; return (100 * d) / l; });
  const mx = Math.max(...logits);
  const p = logits.map((x) => Math.exp(x - mx));
  const sum = p.reduce((a, b) => a + b, 0);
  const cats = new Map();
  let best = 0;
  L.forEach((lab, i) => { p[i] /= sum; cats.set(lab.cat, (cats.get(lab.cat) || 0) + p[i]); if (p[i] > p[best]) best = i; });
  const sorted = [...cats.entries()].sort((a, b) => b[1] - a[1]);
  const cat = sorted[0][0];
  // the best label inside the winning category (for the message)
  let bi = -1; L.forEach((lab, i) => { if (lab.cat === cat && (bi < 0 || p[i] > p[bi])) bi = i; });
  return { label: L[bi].name, cat, conf: sorted[0][1], cats: sorted };
}

/**
 * How to build each kind of thing, chosen with the fidelity tests (tools/fidelity): the whole-object
 * score compares the model's front and back with the real object's.
 *  - 'full' = 3D object with the back built too: a rounded back whose thickness follows the
 *    outline's local width (a tube is as thick as it is wide), deeper for ball-like things.
 */
const FULL = (backScale) => ({ style: 'object', params: { mirror: true, roundBack: 1, backScale } });
export const PLANS = {
  box: { style: 'box', params: { solid3d: true }, why: 'rebuilt as a real 3D box' },
  building: { ...FULL(0.7), why: 'built as a full 3D object with a back' },
  round: { style: 'object', params: { ...FULL(1.6).params, shell: 1, fillGaps: 0.5, roundFront: 0.7 }, why: 'built round on all sides (deep rounded back, openings filled in)' },
  cylinder: { ...FULL(0.7), why: 'built as a full 3D object with a rounded back' },
  ring: { ...FULL(0.7), why: 'built as a full 3D ring with a rounded back' },
  person: { ...FULL(0.7), why: 'built as a full 3D figure with a rounded back' },
  animal: { ...FULL(0.7), why: 'built as a full 3D figure with a rounded back' },
  toy: { ...FULL(0.7), why: 'built as a full 3D figure with a rounded back' },
  vehicle: { ...FULL(0.7), why: 'built as a full 3D object with a back' },
  shoe: { ...FULL(0.8), why: 'built as a full 3D object with a back' },
  device: { style: 'object', params: { mirror: false }, why: 'built as a 3D object (front side)' },
  tool: { ...FULL(0.5), why: 'built as a full 3D object with a back' },
  furniture: { ...FULL(0.7), why: 'built as a full 3D object with a back' },
  plant: { ...FULL(0.7), why: 'built as a full 3D object with a rounded back' },
  face: { style: 'relief', params: {}, why: 'made as a relief plaque (best for faces)' },
  flat: { style: 'silhouette', params: {}, why: 'made as a cut-out sign (best for flat artwork)' },
  scene: { style: 'relief', params: { subjectOnly: false }, why: 'made as a relief plaque (best for whole scenes)' },
};

/**
 * Kinds of things the full-3D AI (TripoSR, the 'ai3d' style) builds better than the depth-based
 * styles: its model has a real back, holes and handles. Boxes keep the exact box rebuild; faces,
 * flat artwork and scenes stay plaques and signs. Used when the browser has WebGPU (without it the
 * 3D AI takes about a minute, so it's offered but not picked automatically).
 */
export const AI3D_CATS = new Set(['building', 'round', 'cylinder', 'ring', 'person', 'animal', 'toy', 'vehicle', 'shoe', 'device', 'tool', 'furniture', 'plant']);
export const AI3D_WHY = 'built by the 3D AI as a whole object, back and sides included';

const NICE = { box: 'a box', building: 'a building', round: 'a round object', cylinder: 'a bottle / cup', ring: 'a ring shape', person: 'a person', animal: 'an animal', toy: 'a toy / figurine', vehicle: 'a vehicle', shoe: 'a shoe', device: 'a gadget', tool: 'a tool', furniture: 'furniture', plant: 'a plant', face: 'a face', flat: 'flat artwork', scene: 'a scene' };
export const niceCat = (c) => NICE[c] || c;
