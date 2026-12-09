// Render photo-like test images (floor, wall, shadow) + ground truth for the real-AI test.
//   node tools/fidelity/make-photos.mjs [scene,...]   → tools/fidelity/real/photos/
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { SCENES, render } from './scenes.mjs';
const dir = new URL('./real/photos/', import.meta.url).pathname; mkdirSync(dir, { recursive: true });
const N = 512;
for (const nm of (process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENES))) {
  const r = render(SCENES[nm], N, 1.15, true);
  writeFileSync(dir + nm + '.rgba', r.photo);
  writeFileSync(dir + nm + '.alb', r.alb);
  writeFileSync(dir + nm + '.gtb', Buffer.from(new Float32Array([...r.hb].map((v) => (Number.isNaN(v) ? -1e9 : v))).buffer));
  writeFileSync(dir + nm + '.gt', Buffer.from(new Float32Array([...r.h].map((v, i) => (r.mask[i] ? v : -1e9))).buffer));
  execFileSync('python3', ['-c', `from PIL import Image;Image.frombytes('RGBA',(${N},${N}),open('${dir}${nm}.rgba','rb').read()).convert('RGB').save('${dir}${nm}.png')`]);
  console.log(nm);
}
