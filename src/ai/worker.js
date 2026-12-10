// Runs the AI models off the main thread so the page stays responsive.
// Everything executes locally in the browser: WebGPU when available, WASM otherwise.
// Model weights are downloaded once from the Hugging Face Hub and cached by the browser.
import { pipeline, env, RawImage, AutoProcessor, CLIPVisionModelWithProjection } from '@huggingface/transformers';
// the same ONNX Runtime that transformers.js uses (one copy, its WASM paths already set)
import * as ort from 'onnxruntime-web/webgpu';
import { triplaneFeatures, tsrMesh } from '../mesh/tsr.js';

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

// ---------------------------------------------------------------- full 3D from one photo (TripoSR)
// TripoSR (Tripo AI + Stability AI, MIT) in an 8-bit ONNX build for the browser (~485 MB, once):
// photo → triplane (the encoder, run once per photo), then a tiny decoder gives density + colour
// at any 3D point while the surface is extracted (src/mesh/tsr.js).
const TSR_REPO = 'https://huggingface.co/cgb/triposr-onnx-webgpu/resolve/main/';
const TSR_FILES = { model: 'triplane_q8.onnx', data: 'triplane_q8.onnx.data', decoder: 'decoder.onnx' };
let tsrPromise = null;
const triplanes = new Map(); // token → triplane (the last few photos)

/** a file from the model repo: from the browser's cache when it's there, else downloaded (with progress) and cached */
async function fetchCached(name, onBytes) {
  const url = TSR_REPO + name;
  let cache = null;
  try { cache = await caches.open('printforge-models-v1'); } catch { /* no Cache API (private mode): download every time */ }
  const hit = cache && (await cache.match(url));
  if (hit) return new Uint8Array(await hit.arrayBuffer());
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Couldn't download the 3D AI model (${res.status}).`);
  const total = +res.headers.get('content-length') || 0;
  const reader = res.body.getReader();
  let buf = new Uint8Array(total || 1 << 20), got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (got + value.length > buf.length) { const nb = new Uint8Array(Math.max(buf.length * 2, got + value.length)); nb.set(buf.subarray(0, got)); buf = nb; }
    buf.set(value, got); got += value.length;
    onBytes?.(got, total);
  }
  const bytes = got === buf.length ? buf : buf.slice(0, got);
  if (cache) { try { await cache.put(url, new Response(bytes)); } catch { /* storage full: fine, just not cached */ } }
  return bytes;
}

async function loadTsr(id) {
  if (!tsrPromise) {
    tsrPromise = (async () => {
      const { device } = await pickDevice();
      const sizes = { model: 0.9e6, data: 483.8e6, decoder: 0.17e6 }, got = { model: 0, data: 0, decoder: 0 };
      const report = () => { const g = got.model + got.data + got.decoder; self.postMessage({ id, type: 'progress', label: `Downloading the 3D AI model (${Math.round(g / 1e6)} of 485 MB, only once)`, progress: g / 485e6 }); };
      const [model, data, decoder] = await Promise.all(['model', 'data', 'decoder'].map((k) => fetchCached(TSR_FILES[k], (g, t) => { got[k] = g; sizes[k] = t || sizes[k]; report(); })));
      self.postMessage({ id, type: 'progress', label: 'Starting the 3D AI…', progress: -1 });
      const eps = device === 'webgpu' ? [['webgpu'], ['wasm']] : [['wasm']];
      let lastErr;
      for (const executionProviders of eps) {
        try {
          const enc = await ort.InferenceSession.create(model, { executionProviders, externalData: [{ path: TSR_FILES.data, data }] });
          const dec = await ort.InferenceSession.create(decoder, { executionProviders });
          return { enc, dec, device: executionProviders[0] };
        } catch (e) { lastErr = e; }
      }
      throw lastErr;
    })();
    tsrPromise.catch(() => { tsrPromise = null; });
  }
  return tsrPromise;
}

async function runTsrEncode({ id, input, token }) {
  const { enc, device } = await loadTsr(id);
  self.postMessage({ id, type: 'progress', label: `AI is building the full 3D shape (${device.toUpperCase()}${device === 'wasm' ? ': slow without WebGPU, about a minute' : ''})…`, progress: -1 });
  const out = await enc.run({ image: new ort.Tensor('float32', input, [1, 3, 512, 512]) });
  triplanes.set(token, Float32Array.from(out.triplane.data));
  while (triplanes.size > 3) triplanes.delete(triplanes.keys().next().value);
  self.postMessage({ id, type: 'result', result: { token, device } });
}

async function runTsrMesh({ id, token, opts, photo }) {
  const tp = triplanes.get(token);
  if (!tp) throw new Error('tsr: triplane gone');
  const { dec } = await loadTsr(id);
  const decode = async (pts) => {
    const F = triplaneFeatures(tp, pts);
    const o = await dec.run({ features: new ort.Tensor('float32', F, [F.length / 120, 120]) });
    return { density: o.density.data, color: o.color.data };
  };
  const m = await tsrMesh(decode, { ...opts, photo, onProgress: (f) => self.postMessage({ id, type: 'progress', label: 'Making the 3D surface…', progress: f }) });
  self.postMessage({ id, type: 'result', result: m }, [m.positions.buffer, m.indices.buffer, m.colors.buffer]);
}

self.onmessage = async (ev) => {
  const msg = ev.data;
  try {
    if (msg.type === 'depth') await runDepth(msg);
    else if (msg.type === 'background') await runBackground(msg);
    else if (msg.type === 'classify') await runClassify(msg);
    else if (msg.type === 'tsr-encode') await runTsrEncode(msg);
    else if (msg.type === 'tsr-mesh') await runTsrMesh(msg);
    else if (msg.type === 'device') self.postMessage({ id: msg.id, type: 'result', result: await pickDevice() });
  } catch (e) {
    self.postMessage({ id: msg.id, type: 'error', error: String(e?.message || e) });
  }
};
