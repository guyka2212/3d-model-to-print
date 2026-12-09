// Classify images with the same model + labels the site uses.
//   NODE_USE_ENV_PROXY=1 node tools/classify/test.mjs img1.png img2.jpg ...
import { AutoProcessor, CLIPVisionModelWithProjection, RawImage } from '@huggingface/transformers';
import { classifyEmbedding, CLASSIFY_MODEL, niceCat, PLANS } from '../../src/ai/classify.js';
const processor = await AutoProcessor.from_pretrained(CLASSIFY_MODEL);
const model = await CLIPVisionModelWithProjection.from_pretrained(CLASSIFY_MODEL, { dtype: 'fp16' });
for (const f of process.argv.slice(2)) {
  const img = await RawImage.read(f);
  const { image_embeds } = await model(await processor(img));
  const r = classifyEmbedding(image_embeds.data);
  console.log(f.split('/').pop().padEnd(22), `${r.label} → ${niceCat(r.cat)} (${Math.round(r.conf * 100)}%)`.padEnd(42), r.cats.slice(1, 3).map(([c, p]) => `${c} ${Math.round(p * 100)}%`).join(', '), '|', PLANS[r.cat].style);
}
