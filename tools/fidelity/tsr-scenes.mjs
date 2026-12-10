// Builds the full-3D AI's (TripoSR) model of each "real" test photo, for `--style=ai3d`:
//   1. download triplane_q8.onnx, triplane_q8.onnx.data and decoder.onnx from
//      https://huggingface.co/cgb/triposr-onnx-webgpu into a folder (PF_TSR_W)
//   2. node tools/fidelity/real-ai.cjs (the real AI's masks and depth) — see the README
//   3. PF_TSR_W=<weights> PF_TSR=<out> node tools/fidelity/tsr-scenes.mjs [names]
//   4. PF_REAL=tools/fidelity/real PF_TSR=<out> node tools/fidelity/eval.mjs --style=ai3d
// Runs on the CPU with onnxruntime-node (about 10 s per photo). Writes <out>/sc_<name>.bin
// (vertex/triangle counts, positions, indices, colours) in the app's frame.
import ort from 'onnxruntime-node';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import * as T from '../../src/mesh/tsr.js';
import { resample } from '../../src/image/process.js';
import { cutoutFor3D } from '../../src/mesh/generate.js';

const R = new URL('./real/', import.meta.url).pathname;
const Wd = process.env.PF_TSR_W, OUT = process.env.PF_TSR;
if (!Wd || !OUT) { console.error('set PF_TSR_W (weights folder) and PF_TSR (output folder)'); process.exit(1); }
mkdirSync(OUT, { recursive: true });
const names = (process.argv[2] || 'box,can,car,carton,cartonP,cone,donut,figure,house,mug,mushroom,sphere').split(',');
const opt = JSON.parse(process.env.TSR_OPT || '{"resolution":160,"smooth":2}');
const enc = await ort.InferenceSession.create(`${Wd}/triplane_q8.onnx`, { intraOpNumThreads: 4 });
const dec = await ort.InferenceSession.create(`${Wd}/decoder.onnx`);
for (const nm of names) {
  if (!existsSync(`${R}photos/${nm}.rgba`)) continue;
  const NN = Math.round(Math.sqrt(readFileSync(`${R}photos/${nm}.gt`).length / 4));
  const img = { width: NN, height: NN, data: new Uint8ClampedArray(readFileSync(`${R}photos/${nm}.rgba`).buffer.slice(0)) };
  const j = JSON.parse(readFileSync(`${R}ai/${nm}_best.json`, 'utf8'));
  const f32 = (f) => new Float32Array(readFileSync(f).buffer.slice(0));
  const mask = resample({ width: j.mw, height: j.mh, data: f32(`${R}ai/${nm}_ai.mask`) }, NN, NN);
  const depth = { width: j.dw, height: j.dh, data: f32(`${R}ai/${nm}_best.depth`) };
  const prep = T.prepareTsrImage(img, cutoutFor3D({ imageData: img, depth, mask }));
  const tp = (await enc.run({ image: new ort.Tensor('float32', prep.input, [1, 3, 512, 512]) })).triplane.data;
  const decode = async (pts) => { const F = T.triplaneFeatures(tp, pts); const o = await dec.run({ features: new ort.Tensor('float32', F, [F.length / 120, 120]) }); return { density: o.density.data, color: o.color.data }; };
  const m = await T.tsrMesh(decode, { ...opt, sizeMm: 100, photo: { img, crop: prep.crop, cover: prep.cover } });
  writeFileSync(`${OUT}/sc_${nm}.bin`, Buffer.concat([Buffer.from(new Uint32Array([m.positions.length / 3, m.indices.length / 3]).buffer), Buffer.from(m.positions.buffer), Buffer.from(m.indices.buffer), Buffer.from(m.colors.buffer)]));
  console.log(nm, 'triangles', m.indices.length / 3, 'tilt', ((m.tilt * 180) / Math.PI).toFixed(1));
}
