// Runs the AI models off the main thread so the page stays responsive.
// Everything executes locally in the browser: WebGPU when available, WASM otherwise.
// Model weights are downloaded once from the Hugging Face Hub and cached by the browser.
import { pipeline, env, RawImage, AutoProcessor, CLIPVisionModelWithProjection } from '@huggingface/transformers';
// the same ONNX Runtime that transformers.js uses (one copy, its WASM paths already set)
import * as ort from 'onnxruntime-web/webgpu';
import { triplaneFeatures, tsrMesh } from '../mesh/tsr.js';
import { tsgFlow, tsgMesh, TSG_SIZE, TSG_TOKENS, TSG_CHANNELS } from '../mesh/tsg.js';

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
async function fetchCached(name, onBytes, repo = TSR_REPO) {
  const url = repo + name;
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

// ---------------------------------------------------------------- detailed 3D shapes (TripoSG)
// TripoSG (VAST-AI-Research, MIT) compressed for WebGPU (~3.5 GB, once): DINOv2 image encoder →
// 25-ish steps of a 1.5B diffusion transformer → VAE → an SDF decoder queried while the surface
// is extracted (src/mesh/tsg.js). WebGPU only: on the CPU a shape would take a quarter of an hour.
const TSG_REPO = 'https://huggingface.co/cgb/triposg-onnx-webgpu/resolve/main/';
const TSG_FILES = {
  enc: ['triposg_image_encoder_q8.onnx', 'triposg_image_encoder_q8.onnx.data', 345.3e6],
  dit: ['triposg_dit_step_fp16.onnx', 'triposg_dit_step_fp16.onnx.data', 2880.2e6],
  vae: ['triposg_vae_latents_q8.onnx', 'triposg_vae_latents_q8.onnx.data', 227.4e6],
  dec: ['triposg_vae_decoder.onnx', null, 50.6e6],
};
let tsgPromise = null;
const kvCaches = new Map(); // token → the VAE's kv cache for that photo's shape (the last few)

/**
 * A big weights file as a URL ONNX Runtime can stream from: the browser's copy when it has one
 * (a blob URL over the cached file, nothing held in memory here), else downloaded straight into
 * the cache (streamed to disk, with progress). Without the Cache API, the download URL itself.
 */
async function cachedUrl(url, onBytes) {
  let cache = null;
  try { cache = await caches.open('printforge-models-v1'); } catch { return url; }
  let hit = await cache.match(url);
  if (!hit) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Couldn't download the 3D AI model (${res.status}).`);
    const total = +res.headers.get('content-length') || 0;
    let got = 0;
    const counted = res.body.pipeThrough(new TransformStream({ transform(chunk, ctl) { got += chunk.length; onBytes?.(got, total); ctl.enqueue(chunk); } }));
    try {
      await cache.put(url, new Response(counted, { headers: { 'content-length': String(total) } }));
      hit = await cache.match(url);
    } catch { return url; } // storage full: ONNX Runtime downloads it itself (every time)
    if (!hit) return url;
  }
  return URL.createObjectURL(await hit.blob());
}

async function loadTsg(id) {
  if (!tsgPromise) {
    tsgPromise = (async () => {
      const { device, fp16 } = await pickDevice();
      if (device !== 'webgpu' || !fp16) throw new Error('The detailed 3D AI needs WebGPU with 16-bit float support');
      const keys = Object.keys(TSG_FILES), got = Object.fromEntries(keys.map((k) => [k, 0]));
      const total = keys.reduce((a, k) => a + TSG_FILES[k][2], 0);
      const report = () => { const g = keys.reduce((a, k) => a + got[k], 0); self.postMessage({ id, type: 'progress', label: `Downloading the detailed 3D AI (${(g / 1e9).toFixed(2)} of ${(total / 1e9).toFixed(1)} GB, only once)`, progress: g / total }); };
      const files = {};
      for (const k of keys) { // one at a time: the big one alone is most of it, and it keeps memory low
        const [model, data] = TSG_FILES[k];
        const graph = await fetchCached(model, (g) => { got[k] = data ? 0 : g; report(); }, TSG_REPO);
        const dataUrl = data ? await cachedUrl(TSG_REPO + data, (g) => { got[k] = g; report(); }) : null;
        got[k] = TSG_FILES[k][2]; report();
        files[k] = { graph, data, dataUrl };
      }
      self.postMessage({ id, type: 'progress', label: 'Starting the detailed 3D AI (loading 3 GB onto the GPU)…', progress: -1 });
      const sess = {};
      try {
        for (const k of keys) {
          const f = files[k];
          sess[k] = await ort.InferenceSession.create(f.graph, { executionProviders: ['webgpu'], ...(f.data ? { externalData: [{ path: f.data, data: f.dataUrl }] } : {}) });
        }
      } finally {
        for (const k of keys) if (files[k].dataUrl?.startsWith('blob:')) URL.revokeObjectURL(files[k].dataUrl);
      }
      return sess;
    })();
    tsgPromise.catch(() => { tsgPromise = null; });
  }
  return tsgPromise;
}

/** what failed, for the message: "running the shape AI: <GPU error>" */
const stage = async (what, f) => { try { return await f(); } catch (e) { throw new Error(`${what}: ${e?.message || e}`); } };

/** free the detailed AI's GPU memory (before the fast AI takes over after a failure) */
async function releaseTsg() {
  const p = tsgPromise; tsgPromise = null; kvCaches.clear();
  if (!p) return;
  try { const s = await p; for (const k of Object.keys(s)) await s[k].release?.(); } catch { /* it never loaded */ }
}

async function runTsgShape({ id, input, token, steps }) {
  const s = await stage('loading the detailed AI', () => loadTsg(id));
  self.postMessage({ id, type: 'progress', label: 'Reading the photo…', progress: -1 });
  const emb = await stage('reading the photo', async () => (await s.enc.run({ image: new ort.Tensor('float32', input, [1, 3, TSG_SIZE, TSG_SIZE]) })).image_embeds.data);
  // batch of two: [no image (zeros), the photo] for classifier-free guidance
  const embs = new Float32Array(2 * emb.length); embs.set(emb, emb.length);
  const embT = new ort.Tensor('float32', embs, [2, 257, 1024]);
  const t0 = Date.now();
  const lat = await stage('shaping', () => tsgFlow(async (l2, t) => {
    const o = await s.dit.run({ latents: new ort.Tensor('float32', l2, [2, TSG_TOKENS, TSG_CHANNELS]), timestep: new ort.Tensor('float32', new Float32Array([t, t]), [2]), image_embeds: embT });
    return o.velocity.data;
  }, { steps, onProgress: (f) => {
    const left = f > 0 ? Math.round(((Date.now() - t0) / f) * (1 - f) / 1000) : 0;
    self.postMessage({ id, type: 'progress', label: `AI is shaping the 3D model (step ${Math.round(f * steps)} of ${steps}${f > 0.05 ? `, ~${left} s left` : ''})…`, progress: f });
  } }));
  const kv = await stage('decoding the shape', async () => (await s.vae.run({ latents: new ort.Tensor('float32', lat, [1, TSG_TOKENS, TSG_CHANNELS]) })).kv_cache);
  kvCaches.set(token, Float32Array.from(kv.data));
  while (kvCaches.size > 3) kvCaches.delete(kvCaches.keys().next().value);
  self.postMessage({ id, type: 'result', result: { token } });
}

let tsgChunk = 1024; // decoder points per run (halved after a GPU failure)
async function runTsgMesh({ id, token, opts, photo }) {
  const kv = kvCaches.get(token);
  if (!kv) throw new Error('tsg: shape gone');
  const s = await loadTsg(id);
  const kvT = new ort.Tensor('float32', kv, [1, TSG_TOKENS, 1024]);
  // every point attends to all 2048 latent tokens (8 heads): 8192 points at once would need a
  // 512 MB GPU buffer, more than many browsers allow. Small chunks, smaller still if one fails.
  const sdf = async (pts) => {
    const n = pts.length / 3, out = new Float32Array(n);
    for (let a = 0; a < n;) {
      const b = Math.min(n, a + tsgChunk);
      try {
        const r = await s.dec.run({ kv_cache: kvT, points: new ort.Tensor('float32', pts.slice(3 * a, 3 * b), [1, b - a, 3]) });
        out.set(r.sdf.data, a); a = b;
      } catch (e) {
        if (tsgChunk <= 128) throw new Error(`making the surface: ${e?.message || e}`);
        tsgChunk >>= 1;
      }
    }
    return out;
  };
  const m = await tsgMesh(sdf, { ...opts, photo, onProgress: (f) => self.postMessage({ id, type: 'progress', label: 'Making the 3D surface…', progress: f }) });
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
    else if (msg.type === 'tsg-shape') await runTsgShape(msg);
    else if (msg.type === 'tsg-mesh') await runTsgMesh(msg);
    else if (msg.type === 'tsg-release') { await releaseTsg(); self.postMessage({ id: msg.id, type: 'result', result: true }); }
    else if (msg.type === 'device') self.postMessage({ id: msg.id, type: 'result', result: await pickDevice() });
  } catch (e) {
    self.postMessage({ id: msg.id, type: 'error', error: String(e?.message || e) });
  }
};
