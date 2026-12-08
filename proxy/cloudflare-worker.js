// Tiny CORS proxy for PrintForge's optional cloud 3D generation.
// Only needed if Meshy/Tripo block direct browser requests.
//
// Deploy (free): https://dash.cloudflare.com → Workers & Pages → Create →
// "Hello World" worker → paste this file → Deploy. Then paste the worker URL
// (e.g. https://printforge-proxy.<you>.workers.dev) into PrintForge →
// 360° cloud → Advanced → Proxy URL.
//
// Usage: https://<worker>/https://api.meshy.ai/openapi/v1/image-to-3d
// It forwards only to the hosts below and never stores anything.

const ALLOWED_SUFFIXES = ['meshy.ai', 'tripo3d.ai', 'tripo3d.com', 'amazonaws.com', 'cloudfront.net', 'aliyuncs.com'];

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
  'Access-Control-Max-Age': '86400',
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(request.url);
    const target = decodeURIComponent(u.pathname.slice(1)).replace(/^https:\/(?!\/)/, 'https://') + u.search;
    let t;
    try { t = new URL(target); } catch { return new Response('Bad target URL', { status: 400, headers: cors }); }
    if (t.protocol !== 'https:' || !ALLOWED_SUFFIXES.some((s) => t.hostname === s || t.hostname.endsWith('.' + s))) {
      return new Response('Host not allowed', { status: 403, headers: cors });
    }
    const headers = new Headers();
    for (const h of ['authorization', 'content-type']) if (request.headers.get(h)) headers.set(h, request.headers.get(h));
    const res = await fetch(t, { method: request.method, headers, body: request.method === 'GET' ? undefined : request.body });
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
    return out;
  },
};
