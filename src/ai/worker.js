// Runs the AI models off the main thread so the page stays responsive.
// Everything executes locally in the browser: WebGPU when available, WASM otherwise.
// Model weights are downloaded once from the Hugging Face Hub and cached by the browser.
import { pipeline, env, RawImage, AutoProcessor, CLIPVisionModelWithProjection } from '@huggingface/transformers';

env.allowLocalModels = false;
env.useBrowserCache = true;

const DEPTH_MODELS = {
  fast: 'onnx-community/depth-anything-v2-small',
  best: 'onnx-community/depth-anything-v2-base',
};
// Tried in order: the first one that loads wins.
const BG_MODELS = ['briaai/RMBG-1.4', 'onnx-community/ISNet-ONNX', 'Xenova/modnet'];

const cache = new Map();
let devicePromise = null;

async function pickDevice() {
  if (!devicePromise) {
    devicePromise = (async () => {
      try {
        if (self.navigator?.gpu) {
          const adapter = await self.navigator.gpu.requestAdapter();
          if (adapter) return { device: 'webgpu', fp16: adapter.features.has('shader-f16') };
        }
      } catch { /* no WebGPU */ }
      return { device: 'wasm', fp16: false };
    })();
  }
  return devicePromise;
}

function progressCallback(id, label) {
  const files = new Map();
  return (p) => {
    if (p.status === 'progress' && p.total) {
      files.set(p.file, [p.loaded, p.total]);
      let loaded = 0, total = 0;
      for (const [l, t] of files.values()) { loaded += l; total += t; }
      self.postMessage({ id, type: 'progress', label: `Downloading ${label} model`, progress: loaded / total });
    } else if (p.status === 'ready') {
      self.postMessage({ id, type: 'progress', label: `${label} model ready`, progress: 1 });
    }
  };
}

async function load(task, model, id, label) {
  const key = `${task}|${model}`;
  if (cache.has(key)) return cache.get(key);
  const { device, fp16 } = await pickDevice();
  const attempts = device === 'webgpu'
    ? [{ device: 'webgpu', dtype: fp16 ? 'fp16' : 'fp32' }, { device: 'wasm', dtype: 'q8' }, { device: 'wasm', dtype: 'fp32' }]
    : [{ device: 'wasm', dtype: 'q8' }, { device: 'wasm', dtype: 'fp32' }];
  let lastErr;
  for (const opts of attempts) {
    try {
      const p = await pipeline(task, model, { ...opts, progress_callback: progressCallback(id, label) });
      const entry = { pipe: p, device: opts.device };
      cache.set(key, entry);
      return entry;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

async function toRawImage(blob) {
  return RawImage.fromBlob(blob);
}

async function runDepth({ id, blob, quality }) {
  const model = DEPTH_MODELS[quality] || DEPTH_MODELS.fast;
  const { pipe, device } = await load('depth-estimation', model, id, 'depth');
  self.postMessage({ id, type: 'progress', label: `Estimating depth (${device.toUpperCase()})…`, progress: -1 });
  const image = await toRawImage(blob);
  const out = await pipe(image);
  // predicted_depth is relative inverse depth (bigger = closer). Normalise to 0..1.
  const t = out.predicted_depth;
  const [h, w] = t.dims.slice(-2);
  const src = t.data;
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < src.length; i++) { const v = src[i]; if (v < min) min = v; if (v > max) max = v; }
  const range = max - min || 1;
  const data = new Float32Array(w * h);
  for (let i = 0; i < data.length; i++) data[i] = (src[i] - min) / range;
  self.postMessage({ id, type: 'result', result: { width: w, height: h, data, device, model } }, [data.buffer]);
}

async function runBackground({ id, blob }) {
  let lastErr;
  for (const model of BG_MODELS) {
    try {
      const { pipe, device } = await load('background-removal', model, id, 'background removal');
      self.postMessage({ id, type: 'progress', label: `Removing background (${device.toUpperCase()})…`, progress: -1 });
      const image = await toRawImage(blob);
      const out = await pipe(image);
      const img = Array.isArray(out) ? out[0] : out;
      const { width, height, channels } = img;
      const alpha = new Float32Array(width * height);
      for (let i = 0; i < alpha.length; i++) alpha[i] = img.data[i * channels + (channels - 1)] / 255;
      self.postMessage({ id, type: 'result', result: { width, height, data: alpha, device, model } }, [alpha.buffer]);
      return;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('No background removal model could be loaded');
}

// Object recognition: MobileCLIP's image half (~23 MB in fp16). The text half is pre-computed
// into labels.json. Its 8-bit versions are broken (garbage embeddings), so fp16 / fp32 only.
let clipPromise = null;
async function loadClip(model, id) {
  if (!clipPromise) {
    clipPromise = (async () => {
      const { device, fp16 } = await pickDevice();
      const attempts = device === 'webgpu'
        ? [{ device: 'webgpu', dtype: fp16 ? 'fp16' : 'fp32' }, { device: 'wasm', dtype: 'fp16' }, { device: 'wasm', dtype: 'fp32' }]
        : [{ device: 'wasm', dtype: 'fp16' }, { device: 'wasm', dtype: 'fp32' }];
      const processor = await AutoProcessor.from_pretrained(model);
      let lastErr;
      for (const opts of attempts) {
        try {
          const m = await CLIPVisionModelWithProjection.from_pretrained(model, { ...opts, progress_callback: progressCallback(id, 'object recognition') });
          return { processor, m, device: opts.device };
        } catch (e) { lastErr = e; }
      }
      throw lastErr;
    })();
    clipPromise.catch(() => { clipPromise = null; });
  }
  return clipPromise;
}

async function runClassify({ id, blob, model }) {
  const { processor, m, device } = await loadClip(model, id);
  self.postMessage({ id, type: 'progress', label: `Recognising the object (${device.toUpperCase()})…`, progress: -1 });
  const out = await m(await processor(await toRawImage(blob)));
  const data = Float32Array.from(out.image_embeds.data);
  self.postMessage({ id, type: 'result', result: { data, device } }, [data.buffer]);
}

self.onmessage = async (ev) => {
  const msg = ev.data;
  try {
    if (msg.type === 'depth') await runDepth(msg);
    else if (msg.type === 'background') await runBackground(msg);
    else if (msg.type === 'classify') await runClassify(msg);
    else if (msg.type === 'device') self.postMessage({ id: msg.id, type: 'result', result: await pickDevice() });
  } catch (e) {
    self.postMessage({ id: msg.id, type: 'error', error: String(e?.message || e) });
  }
};
