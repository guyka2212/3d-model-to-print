// Optional cloud image-to-3D: full 360° models from Meshy or Tripo.
// The image is uploaded to the chosen provider with the user's own API key.
// Calls go straight from the browser; if the provider blocks browser (CORS)
// requests, the user can set a small proxy (see proxy/cloudflare-worker.js).

export const PROVIDERS = [
  { id: 'meshy', name: 'Meshy', site: 'https://www.meshy.ai/api', keyHint: 'msy_…' },
  { id: 'tripo', name: 'Tripo', site: 'https://platform.tripo3d.ai/', keyHint: 'tsk_…' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function via(proxy, url) {
  if (!proxy) return url;
  return proxy.replace(/\/+$/, '') + '/' + url;
}

async function call(url, opts, proxy) {
  let res;
  try {
    res = await fetch(via(proxy, url), opts);
  } catch (e) {
    const err = new Error(proxy
      ? `Could not reach the proxy (${proxy}). Check the URL.`
      : 'The browser blocked the request (the provider does not allow direct calls from websites). Set a proxy URL under "Advanced" and try again.');
    err.cors = !proxy;
    throw err;
  }
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* not JSON */ }
  if (!res.ok) {
    const msg = json?.message || json?.error || json?.detail || text.slice(0, 200) || res.statusText;
    if (res.status === 401 || res.status === 403) throw new Error(`The API key was rejected (${res.status}): ${msg}`);
    if (res.status === 402) throw new Error(`Not enough credits on your account: ${msg}`);
    throw new Error(`${res.status}: ${msg}`);
  }
  return json ?? text;
}

function blobToDataURL(blob) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
}

/** Re-encode as JPEG ≤ 1536px (keeps uploads small; both providers accept JPEG). */
async function prepareImage(blob) {
  const bmp = await createImageBitmap(blob);
  const s = Math.min(1, 1536 / Math.max(bmp.width, bmp.height));
  const c = new OffscreenCanvas(Math.round(bmp.width * s), Math.round(bmp.height * s));
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bmp, 0, 0, c.width, c.height);
  return c.convertToBlob({ type: 'image/jpeg', quality: 0.92 });
}

// ------------------------------------------------------------------ Meshy
async function meshy({ key, proxy, blob, onProgress, signal }) {
  const H = { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' };
  const base = 'https://api.meshy.ai/openapi/v1/image-to-3d';
  onProgress('Uploading image to Meshy…', -1);
  const created = await call(base, {
    method: 'POST', headers: H, signal,
    body: JSON.stringify({ image_url: await blobToDataURL(await prepareImage(blob)), should_remesh: true, should_texture: false, enable_pbr: false }),
  }, proxy);
  const id = created.result || created.id;
  if (!id) throw new Error('Meshy did not return a task id.');
  for (;;) {
    await sleep(4000);
    if (signal?.aborted) throw new Error('Cancelled');
    const t = await call(`${base}/${id}`, { headers: H, signal }, proxy);
    const st = String(t.status || '').toUpperCase();
    if (st === 'SUCCEEDED') {
      const url = t.model_urls?.glb || t.model_urls?.obj;
      if (!url) throw new Error('Meshy finished but returned no model file.');
      return { url, ext: t.model_urls?.glb ? 'glb' : 'obj' };
    }
    if (st === 'FAILED' || st === 'CANCELED' || st === 'EXPIRED') throw new Error(`Meshy task ${st.toLowerCase()}: ${t.task_error?.message || ''}`);
    onProgress(`Meshy is building the 3D model… ${t.progress ?? 0}%`, (t.progress ?? 0) / 100);
  }
}

// ------------------------------------------------------------------ Tripo
async function tripo({ key, proxy, blob, onProgress, signal }) {
  const auth = { Authorization: `Bearer ${key}` };
  const base = 'https://api.tripo3d.ai/v2/openapi';
  onProgress('Uploading image to Tripo…', -1);
  const form = new FormData();
  form.append('file', await prepareImage(blob), 'image.jpg');
  const up = await call(`${base}/upload`, { method: 'POST', headers: auth, body: form, signal }, proxy);
  const token = up?.data?.image_token || up?.data?.file_token;
  if (!token) throw new Error('Tripo upload returned no file token: ' + JSON.stringify(up).slice(0, 200));
  const task = await call(`${base}/task`, {
    method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' }, signal,
    body: JSON.stringify({ type: 'image_to_model', file: { type: 'jpg', file_token: token }, texture: false, pbr: false }),
  }, proxy);
  const id = task?.data?.task_id;
  if (!id) throw new Error('Tripo did not return a task id: ' + JSON.stringify(task).slice(0, 200));
  for (;;) {
    await sleep(4000);
    if (signal?.aborted) throw new Error('Cancelled');
    const t = (await call(`${base}/task/${id}`, { headers: auth, signal }, proxy))?.data || {};
    const st = String(t.status || '').toLowerCase();
    if (st === 'success') {
      const o = t.output || {};
      const url = o.model || o.pbr_model || o.base_model || o.model_url;
      if (!url) throw new Error('Tripo finished but returned no model file.');
      return { url, ext: 'glb' };
    }
    if (['failed', 'cancelled', 'banned', 'expired', 'unknown'].includes(st)) throw new Error(`Tripo task ${st}.`);
    onProgress(`Tripo is building the 3D model… ${t.progress ?? 0}%`, (t.progress ?? 0) / 100);
  }
}

/**
 * @returns {Promise<{buffer: ArrayBuffer, ext: string}>}
 */
export async function cloudImageTo3D({ provider, key, proxy, blob, onProgress = () => {}, signal }) {
  if (!key) throw new Error('Enter your API key first.');
  const run = provider === 'tripo' ? tripo : meshy;
  const { url, ext } = await run({ key: key.trim(), proxy: proxy?.trim(), blob, onProgress, signal });
  onProgress('Downloading the model…', -1);
  let res;
  try { res = await fetch(url, { signal }); } catch { res = null; }
  if ((!res || !res.ok) && proxy) res = await fetch(via(proxy.trim(), url), { signal });
  if (!res || !res.ok) throw new Error('Could not download the finished model (the file host blocked it). Set a proxy URL under "Advanced".');
  return { buffer: await res.arrayBuffer(), ext };
}
