// Small promise wrapper around the AI web worker.
let worker = null;
let nextId = 1;
const pending = new Map();

function getWorker() {
  if (!worker) {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (ev) => {
      const msg = ev.data;
      const p = pending.get(msg.id);
      if (!p) return;
      if (msg.type === 'progress') p.onProgress?.(msg.label, msg.progress);
      else if (msg.type === 'result') { pending.delete(msg.id); p.resolve(msg.result); }
      else if (msg.type === 'error') { pending.delete(msg.id); p.reject(new Error(msg.error)); }
    };
    worker.onerror = (e) => {
      for (const p of pending.values()) p.reject(new Error(e.message || 'AI worker crashed'));
      pending.clear();
      worker = null;
    };
  }
  return worker;
}

function call(type, payload = {}, onProgress) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject, onProgress });
    getWorker().postMessage({ id, type, ...payload });
  });
}

/** @returns {Promise<{width:number,height:number,data:Float32Array,device:string}>} 0..1, 1 = near */
export function estimateDepth(blob, quality, onProgress) {
  return call('depth', { blob, quality }, onProgress);
}

/** @returns {Promise<{width:number,height:number,data:Float32Array,device:string}>} 0..1 alpha */
export function removeBackground(blob, onProgress) {
  return call('background', { blob }, onProgress);
}

/** @returns {Promise<{data: Float32Array, device: string}>} the image embedding */
export function embedImage(blob, model, onProgress) {
  return call('classify', { blob, model }, onProgress);
}

/** full 3D (TripoSR): encode the prepared 512×512 photo; the triplane stays in the worker under `token` */
export function tsrEncode(input, token, onProgress) {
  return call('tsr-encode', { input, token }, onProgress);
}

/** @returns {Promise<{positions: Float32Array, indices: Uint32Array, colors: Float32Array, tilt: number}>} */
export function tsrBuildMesh(token, opts, photo, onProgress) {
  return call('tsr-mesh', { token, opts, photo }, onProgress);
}

/** detailed 3D (TripoSG, WebGPU): the prepared 224×224 photo → a shape kept in the worker under `token` */
export function tsgShape(input, token, steps, onProgress) {
  return call('tsg-shape', { input, token, steps }, onProgress);
}

/** @returns {Promise<{positions: Float32Array, indices: Uint32Array, colors: Float32Array, tilt: number}>} */
export function tsgBuildMesh(token, opts, photo, onProgress) {
  return call('tsg-mesh', { token, opts, photo }, onProgress);
}

/** free the detailed AI's GPU memory */
export function tsgRelease() {
  return call('tsg-release');
}

export function detectDevice() {
  return call('device');
}
