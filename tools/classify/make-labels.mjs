// Builds src/ai/labels.json: MobileCLIP text embeddings for the things PrintForge recognises,
// so the browser only has to download the small image half of the model (~12 MB).
//   NODE_USE_ENV_PROXY=1 node tools/classify/make-labels.mjs
import { writeFileSync } from 'node:fs';
import { AutoTokenizer, CLIPTextModelWithProjection } from '@huggingface/transformers';

export const MODEL = 'Xenova/mobileclip_s0';

// category → the things in it (as they'd be named in a caption)
const CATS = {
  box: ['a cardboard box', 'a package', 'a shoebox', 'a gift box', 'a wooden crate', 'a book', 'a brick', 'a dice', 'a cube'],
  building: ['a house', 'a building', 'a skyscraper', 'a church', 'a castle', 'a tower', 'a barn', 'a cabin', 'a lighthouse', 'a temple'],
  round: ['a helmet', 'a motorcycle helmet', 'a bicycle helmet', 'a ball', 'a football', 'a basketball', 'an apple', 'an orange', 'a fruit', 'an egg', 'a stone', 'a rock', 'a pumpkin', 'a globe', 'a hat', 'a bowl', 'a dome', 'a planet', 'a cake', 'a burger', 'a cookie'],
  ring: ['a donut', 'a bagel', 'a tire', 'a ring', 'a wreath', 'a torus'],
  cylinder: ['a bottle', 'a can', 'a cup', 'a mug', 'a glass', 'a vase', 'a jar', 'a candle', 'a flower pot', 'a tube', 'a thermos'],
  person: ['a person', 'a man', 'a woman', 'a child', 'a statue of a person', 'a full-body photo of a person', 'a superhero', 'a soldier'],
  face: ['a portrait of a face', 'a close-up of a face', 'a selfie', 'a head and shoulders portrait'],
  animal: ['a dog', 'a cat', 'a bird', 'a horse', 'a fish', 'a cow', 'a rabbit', 'a lion', 'an elephant', 'a dinosaur', 'an animal'],
  toy: ['a toy figure', 'an action figure', 'a figurine', 'a stuffed animal', 'a teddy bear', 'a doll', 'a rubber duck', 'a plush toy', 'a chess piece'],
  vehicle: ['a car', 'a truck', 'a motorcycle', 'a bicycle', 'an airplane', 'a boat', 'a toy car', 'a train', 'a tractor', 'a rocket', 'a bus'],
  shoe: ['a shoe', 'a sneaker', 'a boot', 'a sandal'],
  device: ['a phone', 'a laptop', 'a remote control', 'a game controller', 'a camera', 'a speaker', 'headphones', 'a computer mouse', 'a keyboard'],
  tool: ['a hammer', 'a wrench', 'a screwdriver', 'a knife', 'a spoon', 'a key', 'scissors', 'a pen'],
  furniture: ['a chair', 'a table', 'a sofa', 'a lamp', 'a bed', 'a shelf'],
  plant: ['a plant', 'a flower', 'a tree', 'a cactus', 'a mushroom', 'a leaf'],
  flat: ['a logo', 'a drawing', 'a cartoon', 'text', 'an icon', 'a sticker', 'a painting', 'a poster', 'a sketch', 'a clip art', 'a coin', 'a medal'],
  scene: ['a landscape', 'a room', 'a city street', 'a group of people', 'a beach', 'mountains', 'a forest', 'a kitchen'],
};
const TEMPLATES = ['a photo of {}.', 'a 3D render of {}.', 'a close-up photo of {}.', 'a picture of {}.'];

const tok = await AutoTokenizer.from_pretrained(MODEL);
const model = await CLIPTextModelWithProjection.from_pretrained(MODEL, { dtype: 'fp32' });
const labels = [];
for (const [cat, things] of Object.entries(CATS)) {
  for (const thing of things) {
    const inp = tok(TEMPLATES.map((t) => t.replace('{}', thing)), { padding: 'max_length', truncation: true });
    const { text_embeds: e } = await model(inp);
    const [n, d] = e.dims;
    const v = new Float32Array(d);
    for (let i = 0; i < n; i++) {
      let l = 0; for (let j = 0; j < d; j++) l += e.data[i * d + j] ** 2;
      l = Math.sqrt(l);
      for (let j = 0; j < d; j++) v[j] += e.data[i * d + j] / l;
    }
    let l = 0; for (let j = 0; j < d; j++) l += v[j] ** 2;
    l = Math.sqrt(l);
    // int8 with one scale per vector keeps the file small (~70 KB)
    let mx = 0; for (let j = 0; j < d; j++) { v[j] /= l; mx = Math.max(mx, Math.abs(v[j])); }
    const q = Int8Array.from(v, (x) => Math.round((x / mx) * 127));
    labels.push({ name: thing.replace(/^(a|an) /, ''), cat, scale: mx / 127, q: Buffer.from(q.buffer).toString('base64') });
  }
}
const out = new URL('../../src/ai/labels.json', import.meta.url).pathname;
writeFileSync(out, JSON.stringify({ model: MODEL, dim: 512, labels }));
console.log(`${labels.length} labels → ${out}`);
