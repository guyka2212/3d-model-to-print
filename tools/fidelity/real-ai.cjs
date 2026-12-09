// Run PrintForge's real in-browser AI (background removal + depth) on the test photos
// and save the cut-out and depth it produces. Needs `npm run build && npx vite preview`
// on port 4173 and network access to huggingface.co.
//   node tools/fidelity/real-ai.cjs [scene,...] [best|fast]
// Then: PF_REAL=tools/fidelity/real npm run fidelity
const { chromium } = require('playwright');
const fs = require('fs');
const dir = require('path').join(__dirname, 'real') + '/';
const names = (process.argv[2] || fs.readdirSync(dir + 'photos').filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4)).join(',')).split(',');
const q = process.argv[3] || 'best';
(async () => {
  fs.mkdirSync(dir + 'ai', { recursive: true });
  const proxy = process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } } : {};
  const browser = await chromium.launch(proxy);
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  page.on('console', (m) => { if (/warn|error/i.test(m.type()) && !/GL Driver/.test(m.text())) console.log('console:', m.text().slice(0, 200)); });
  await page.goto('http://localhost:4173/');
  await page.evaluate((qq) => { document.getElementById('aiQuality').value = qq; }, q);
  for (const nm of names) {
    const t0 = Date.now();
    await page.setInputFiles('#fileInput', dir + 'photos/' + nm + '.png');
    await page.waitForFunction((qq) => { const s = window.__printforge.state; return s.depthCache.has(qq) && s.maskCache.has('ai') && document.getElementById('busy').classList.contains('hidden'); }, q, { timeout: 600000 });
    const out = await page.evaluate((qq) => {
      const s = window.__printforge.state, d = s.depthCache.get(qq), m = s.maskCache.get('ai');
      const b64 = (f) => { const u = new Uint8Array(f.data.buffer.slice(0)); let str = ''; for (let i = 0; i < u.length; i += 0x8000) str += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(str); };
      return { dw: d.width, dh: d.height, d: b64(d), mw: m.width, mh: m.height, m: b64(m), iw: s.image.width, ih: s.image.height };
    }, q);
    fs.writeFileSync(`${dir}ai/${nm}_${q}.depth`, Buffer.from(out.d, 'base64'));
    fs.writeFileSync(`${dir}ai/${nm}_ai.mask`, Buffer.from(out.m, 'base64'));
    fs.writeFileSync(`${dir}ai/${nm}_${q}.json`, JSON.stringify({ dw: out.dw, dh: out.dh, mw: out.mw, mh: out.mh, iw: out.iw, ih: out.ih }));
    console.log(nm, q, 'depth', out.dw + 'x' + out.dh, 'mask', out.mw + 'x' + out.mh, 'image', out.iw + 'x' + out.ih, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await browser.close();
})();
