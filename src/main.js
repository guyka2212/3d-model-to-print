import './style.css';
import * as THREE from 'three';
import { Viewer } from './viewer.js';
import { PRINTERS, NOZZLES, getPrinter } from './data/printers.js';
import { MATERIALS, getMaterial } from './data/materials.js';
import { SLICERS, getSlicer } from './data/slicers.js';
import { QUALITIES, PURPOSES, recommend, settingsTable } from './settings/recommend.js';
import { STYLES, defaultParams, generateMesh, looksLikeBox, cutoutFor3D } from './mesh/generate.js';
import { prepareTsrImage } from './mesh/tsr.js';
import { prepareTsgImage } from './mesh/tsg.js';
import { analyzeGeometry } from './mesh/analyze.js';
import {
  loadImageFile, canvasToBlob, alphaField, heuristicMask, heuristicDepth, cleanMask, fieldToDataURL,
  IMAGE_EXTS, resample,
} from './image/process.js';
import { MODEL_EXTS, loadModelFile } from './io/importers.js';
import { weld, toSTL, toOBJ, to3MF, buildSlicerPackage, settingsSheet, download, fmtTime, colorHowTo } from './io/exporters.js';
import { filamentPalette, hex, colorName } from './mesh/color.js';
import { estimateDepth, removeBackground, detectDevice, embedImage, tsrEncode, tsrBuildMesh, tsgShape, tsgBuildMesh, tsgRelease } from './ai/client.js';
import { classifyEmbedding, CLASSIFY_MODEL, PLANS, niceCat, AI3D_CATS, AI3D_WHY } from './ai/classify.js';
import { PROVIDERS, cloudImageTo3D } from './cloud/providers.js';

// Pseudo-style: full 360° model from an online service (not generated locally).
const CLOUD_STYLE = {
  id: 'cloud', name: '360° (online AI)', icon: '🌐',
  desc: 'A complete, all-round 3D model (back and sides too) made by an online AI service (Meshy or Tripo) with your own API key. Your image is uploaded to that service.',
  params: [{ key: 'width', label: 'Width (mm)', min: 10, max: 250, step: 1, value: 60 }],
};
// Full 3D from one photo with an AI that builds the whole object, back included, in the browser:
// TripoSG for detailed shapes (WebGPU, 3.5 GB), TripoSR when that can't run or finds no clear
// shape (485 MB). The networks run in the AI worker, see src/mesh/tsg.js and src/mesh/tsr.js.
const AI3D_STYLE = {
  id: 'ai3d', name: 'AI 3D (full 360°)', icon: '🧠',
  desc: 'An AI that builds the whole object from the one photo, back and sides included, with the photo painted on the side it shows. Runs in your browser: the detailed AI needs WebGPU and a one-time 3.5 GB download; the fast one (~485 MB) works everywhere. Sharp, well-lit photos of the whole object work best.',
  params: [
    { key: 'steps', label: 'Shape steps (detailed AI: more = cleaner, slower)', min: 10, max: 50, step: 5, value: 25 },
    { key: 'size', label: 'Size: longest side (mm)', min: 10, max: 250, step: 1, value: 80 },
    { key: 'resolution', label: 'Detail', min: 96, max: 256, step: 32, value: 160 },
    { key: 'smooth', label: 'Smoothing', min: 0, max: 3, step: 1, value: 2 },
  ],
};
const ALL_STYLES = [AI3D_STYLE, ...STYLES, CLOUD_STYLE];
const styleById = (id) => ALL_STYLES.find((s) => s.id === id);

const $ = (id) => document.getElementById(id);

// ------------------------------------------------------------------ state
const state = {
  source: null, // 'image' | 'model'
  name: 'model',
  image: null, // { imageData, canvas, hasAlpha, blob }
  depthCache: new Map(), // quality → field
  maskCache: new Map(), // bgMode → field
  style: 'object',
  params: {},
  base: null, // THREE.BufferGeometry as generated / imported (Z-up)
  rotation: new THREE.Matrix4(),
  scale: 1,
  placed: null, // final geometry, centred on bed, z >= 0
  analysis: null,
};
for (const s of STYLES) state.params[s.id] = defaultParams(s.id);
state.params.cloud = { width: 60 };
state.params.ai3d = Object.fromEntries(AI3D_STYLE.params.map((q) => [q.key, q.value]));
state.ai3d = null; // { key, token, cut, prep } for the current photo (the encoder's result stays in the worker)
state.cloudGeom = null; // geometry returned by the online service for the current image

const prefs = JSON.parse(localStorage.getItem('printforge-prefs') || '{}');
const savePrefs = () => localStorage.setItem('printforge-prefs', JSON.stringify({
  printer: $('printer').value, nozzle: $('nozzle').value, material: $('material').value,
  quality: $('quality').value, purpose: $('purpose').value, slicer: $('slicer').value,
  aiQuality: $('aiQuality').value, custom: customValues(), autoStyle: $('autoStyle').checked, use3dAI: $('use3dAI').checked, ai3dBest: $('ai3dBest').checked,
}));

const viewer = new Viewer($('viewer'));

// ------------------------------------------------------------------ UI helpers
let toastTimer;
function toast(msg, isErr = false, ms = 4500) {
  const t = $('toast');
  t.textContent = msg;
  t.className = 'toast' + (isErr ? ' err' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}
function busy(text, progress = -1) {
  $('busy').classList.remove('hidden');
  $('busyText').textContent = text;
  const bar = $('busyBar').parentElement;
  if (progress < 0) { bar.classList.add('indeterminate'); $('busyBar').style.width = ''; }
  else { bar.classList.remove('indeterminate'); $('busyBar').style.width = `${Math.round(progress * 100)}%`; }
}
const idle = () => $('busy').classList.add('hidden');
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));

function fillSelect(sel, items, value) {
  sel.innerHTML = '';
  for (const it of items) {
    if (it.group) {
      let g = [...sel.children].find((c) => c.label === it.group);
      if (!g) { g = document.createElement('optgroup'); g.label = it.group; sel.appendChild(g); }
      g.appendChild(new Option(it.label, it.value));
    } else sel.appendChild(new Option(it.label, it.value));
  }
  if (value != null && [...sel.options].some((o) => o.value === String(value))) sel.value = String(value);
}

// ------------------------------------------------------------------ print bar
fillSelect($('printer'), PRINTERS.map((p) => ({ group: p.brand, label: p.custom ? p.name : `${p.brand} ${p.name}`, value: p.id })), prefs.printer || 'bambu-a1');
fillSelect($('nozzle'), NOZZLES.map((n) => ({ label: `${n} mm`, value: n })), prefs.nozzle || 0.4);
fillSelect($('material'), MATERIALS.map((m) => ({ label: m.name, value: m.id })), prefs.material || 'PLA');
fillSelect($('quality'), QUALITIES.map((q) => ({ label: q.name, value: q.id })), prefs.quality || 'standard');
fillSelect($('purpose'), PURPOSES.map((q) => ({ label: q.name, value: q.id })), prefs.purpose || 'decorative');
fillSelect($('slicer'), SLICERS.map((s) => ({ label: s.name, value: s.id })), prefs.slicer || 'bambu');
if (prefs.aiQuality) $('aiQuality').value = prefs.aiQuality;
if (prefs.autoStyle === false) $('autoStyle').checked = false;
if (prefs.use3dAI === false) $('use3dAI').checked = false;
if (prefs.ai3dBest === false) $('ai3dBest').checked = false;
if (prefs.custom) { $('cbx').value = prefs.custom.x; $('cby').value = prefs.custom.y; $('cbz').value = prefs.custom.z; $('ckin').value = prefs.custom.kin; }

function customValues() {
  return { x: +$('cbx').value || 220, y: +$('cby').value || 220, z: +$('cbz').value || 250, kin: $('ckin').value };
}

function currentPrinter() {
  const p = getPrinter($('printer').value);
  if (!p.custom) return p;
  const c = customValues();
  const tiers = {
    slow: { speedClass: 40, maxSpeed: 120, accel: 500, extruder: 'bowden', maxFlow: 10, firmware: 'marlin', kinematics: 'bedslinger' },
    medium: { speedClass: 60, maxSpeed: 200, accel: 1500, extruder: 'direct', maxFlow: 14, firmware: 'marlin', kinematics: 'bedslinger' },
    fast: { speedClass: 180, maxSpeed: 500, accel: 8000, extruder: 'direct', maxFlow: 24, firmware: 'klipper', kinematics: 'corexy' },
  };
  return { ...p, ...tiers[c.kin], bed: [c.x, c.y, c.z], maxNozzle: c.kin === 'slow' ? 255 : 300, maxBed: 110 };
}

function onPrinterChange() {
  const p = currentPrinter();
  $('customPrinter').classList.toggle('hidden', !p.custom);
  viewer.setBed(p.bed);
  if (state.placed) { placeModel(false); }
  savePrefs();
}
for (const id of ['printer', 'cbx', 'cby', 'cbz', 'ckin']) $(id).addEventListener('change', onPrinterChange);
for (const id of ['nozzle', 'material', 'quality', 'purpose', 'slicer']) $(id).addEventListener('change', () => { savePrefs(); updateStats(); });

// ------------------------------------------------------------------ style picker
function renderStyles() {
  const wrap = $('styles');
  wrap.innerHTML = '';
  for (const s of ALL_STYLES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'style' + (s.id === state.style ? ' on' : '');
    b.innerHTML = `<div class="ico">${s.icon}</div><div class="nm">${s.name}</div>`;
    b.onclick = () => { state.style = s.id; renderStyles(); renderParams(); if (state.image && (s.id !== 'cloud' || state.cloudGeom)) runGenerate(); };
    wrap.appendChild(b);
  }
  $('styleDesc').textContent = styleById(state.style).desc;
  const cloud = state.style === 'cloud';
  $('cloudPanel').classList.toggle('hidden', !cloud);
  $('aiRow').classList.toggle('hidden', cloud);
  $('generateBtn').textContent = cloud ? (state.cloudGeom ? '🌐 Generate a new 360° model (uses credits)' : '🌐 Generate 360° model (uses credits)') : '✨ Make 3D model';
}

let regenTimer;
function renderParams() {
  const style = styleById(state.style);
  const vals = state.params[style.id];
  const wrap = $('params');
  wrap.innerHTML = '';
  for (const p of style.params) {
    if (p.type === 'checkbox') {
      const l = document.createElement('label');
      l.className = 'check';
      l.innerHTML = `<input type="checkbox" ${vals[p.key] ? 'checked' : ''}/> ${p.label}`;
      l.querySelector('input').onchange = (e) => { vals[p.key] = e.target.checked; scheduleRegen(); };
      wrap.appendChild(l);
    } else {
      const d = document.createElement('div');
      d.className = 'param';
      d.innerHTML = `<span>${p.label}</span><input type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${vals[p.key]}"/><output>${vals[p.key]}</output>`;
      const input = d.querySelector('input'), out = d.querySelector('output');
      input.oninput = () => { vals[p.key] = +input.value; out.textContent = input.value; scheduleRegen(); };
      wrap.appendChild(d);
    }
  }
}
function scheduleRegen() {
  if (!state.base || state.source !== 'image') return;
  clearTimeout(regenTimer);
  regenTimer = setTimeout(() => runGenerate(), 350);
}

// ------------------------------------------------------------------ file input
const drop = $('drop');
$('fileInput').addEventListener('change', (e) => e.target.files[0] && handleFile(e.target.files[0]));
for (const ev of ['dragenter', 'dragover']) document.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); });
for (const ev of ['dragleave', 'drop']) document.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); });
document.addEventListener('drop', (e) => { const f = e.dataTransfer?.files?.[0]; if (f) handleFile(f); });
document.addEventListener('paste', (e) => {
  const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
  if (item) handleFile(new File([item.getAsFile()], 'pasted.png', { type: item.type }));
});

async function handleFile(file) {
  const ext = file.name.split('.').pop().toLowerCase();
  state.name = file.name.replace(/\.[^.]+$/, '') || 'model';
  try {
    if (MODEL_EXTS.includes(ext)) await handleModel(file);
    else if (IMAGE_EXTS.includes(ext) || file.type.startsWith('image/')) await handleImage(file);
    else throw new Error(`".${ext}" isn't supported. Use an image (PNG/JPG/WebP…) or a 3D model (STL/STEP/OBJ/3MF…).`);
  } catch (e) {
    console.error(e);
    idle();
    toast(e.message || String(e), true, 8000);
  }
}

async function handleImage(file) {
  busy('Reading image…');
  const img = await loadImageFile(file, 1024);
  img.blob = await canvasToBlob(img.canvas);
  state.source = 'image';
  state.image = img;
  state.depthCache.clear();
  state.maskCache.clear();
  state._boxHint = false;
  state.cloudGeom = null;
  state.base = null;
  state.rotation.identity();
  state.scale = 1;
  $('pvOriginal').src = img.canvas.toDataURL();
  $('pvMask').removeAttribute('src');
  $('pvDepth').removeAttribute('src');
  $('previews').classList.remove('hidden');
  $('fileInfo').textContent = `${file.name}: ${img.width}×${img.height}px${img.hasAlpha ? ' (has transparency, used as the cut-out)' : ''}`;
  $('styleCard').classList.remove('hidden');
  $('transformStep').textContent = '3';
  $('empty').classList.add('hidden');
  $('recog').classList.add('hidden');
  if ($('autoStyle').checked) await recognise(img.blob);
  idle();
  await runGenerate();
}

// ------------------------------------------------------------------ object recognition → best style
async function recognise(blob) {
  try {
    busy('Recognising the object…');
    const { data } = await embedImage(blob, CLASSIFY_MODEL, (t, p) => busy(t, p));
    const r = classifyEmbedding(data);
    state.recog = r;
    const plan = PLANS[r.cat];
    const box = $('recog');
    box.classList.remove('hidden');
    if (!plan || r.conf < 0.35) {
      box.innerHTML = `🧠 Not sure what this is (maybe ${r.label}), so the style stays as it is.`;
      return;
    }
    const ai3d = AI3D_CATS.has(r.cat) && state.device === 'webgpu' && $('use3dAI').checked;
    if (ai3d) state.style = 'ai3d';
    else {
      state.style = plan.style;
      state.params[plan.style] = { ...state.params[plan.style], ...plan.params };
    }
    renderStyles(); renderParams();
    box.innerHTML = `🧠 Looks like <b>${r.label}</b> (${niceCat(r.cat)}, ${Math.round(r.conf * 100)}% sure): ${ai3d ? AI3D_WHY : plan.why}. Not right? Pick another style below.`;
  } catch (e) {
    console.warn('recognition failed', e);
    $('recog').classList.remove('hidden');
    $('recog').textContent = "🧠 Couldn't run object recognition here, so the style stays as it is.";
  }
}
$('ai3dBest').onchange = () => { savePrefs(); if (state.style === 'ai3d' && state.image) runGenerate(); };
$('use3dAI').onchange = () => { savePrefs(); if ($('autoStyle').checked && state.image) recognise(state.image.blob).then(() => { idle(); runGenerate(); }); };
$('autoStyle').onchange = () => { savePrefs(); if ($('autoStyle').checked && state.image) recognise(state.image.blob).then(() => { idle(); runGenerate(); }); };

async function handleModel(file) {
  busy(`Loading ${file.name}…`);
  await nextFrame();
  const { geometry, upAxis } = await loadModelFile(file, (t) => busy(t));
  state.source = 'model';
  state.image = null;
  state.rotation.identity();
  if (upAxis === 'y') state.rotation.makeRotationX(Math.PI / 2);
  // unit guess: a model under 1 mm across was almost certainly authored in metres
  geometry.computeBoundingBox();
  const sz = geometry.boundingBox.getSize(new THREE.Vector3());
  const maxDim = Math.max(sz.x, sz.y, sz.z);
  state.scale = 1;
  if (maxDim > 0 && maxDim < 1) { state.scale = 1000; toast('This model looked like it was in metres, so it was scaled ×1000 to millimetres.'); }
  state.base = geometry;
  $('previews').classList.add('hidden');
  $('styleCard').classList.add('hidden');
  $('transformStep').textContent = '2';
  $('fileInfo').textContent = `${file.name}: ${(geometry.getAttribute('position').count / 3).toLocaleString()} triangles`;
  $('empty').classList.add('hidden');
  placeModel(true);
  const p = currentPrinter();
  const a = state.analysis;
  if (a && (a.size.x > p.bed[0] || a.size.y > p.bed[1] || a.size.z > p.bed[2])) toast('This model is bigger than your printer. Click "Fit to bed" to scale it down.', true);
  idle();
}

// ------------------------------------------------------------------ AI pipeline
async function getMask() {
  const mode = state.image.hasAlpha ? 'alpha' : $('bgMode').value;
  if (state.maskCache.has(mode)) return state.maskCache.get(mode);
  let mask;
  if (mode === 'alpha') mask = alphaField(state.image.imageData);
  else if (mode === 'none') mask = null;
  else if (mode === 'simple') mask = heuristicMask(state.image.imageData);
  else {
    try {
      const r = await removeBackground(state.image.blob, (label, p) => busy(label, p));
      mask = { width: r.width, height: r.height, data: r.data };
    } catch (e) {
      console.warn('AI background removal failed', e);
      toast("Couldn't load the AI background remover, so a simple colour key was used instead.", true);
      mask = heuristicMask(state.image.imageData);
    }
  }
  if (mask) {
    // bring to image resolution & clean speckles
    if (mask.width !== state.image.width) mask = resample(mask, state.image.width, state.image.height);
    mask = cleanMask(mask, 0.5);
  }
  state.maskCache.set(mode, mask);
  return mask;
}

async function getDepth(mask) {
  const q = $('aiQuality').value;
  if (state.depthCache.has(q)) return state.depthCache.get(q);
  let depth;
  try {
    const r = await estimateDepth(state.image.blob, q, (label, p) => busy(label, p));
    depth = { width: r.width, height: r.height, data: r.data };
  } catch (e) {
    console.warn('AI depth failed', e);
    toast("Couldn't run the AI depth model, so an estimate from image brightness was used instead.", true, 7000);
    depth = heuristicDepth(state.image.imageData, mask || { width: state.image.width, height: state.image.height, data: new Float32Array(state.image.width * state.image.height).fill(1) });
  }
  state.depthCache.set(q, depth);
  return depth;
}

let generating = false, pendingGen = false;
async function runGenerate({ cloudRequest = false } = {}) {
  if (!state.image) return;
  if (state.style === 'cloud') return runCloud(cloudRequest);
  if (state.style === 'ai3d') return runAI3D();
  if (generating) { pendingGen = true; return; }
  generating = true;
  try {
    const style = STYLES.find((s) => s.id === state.style);
    const p = state.params[style.id];
    const needMask = style.needsMask || (style.id === 'relief' && p.subjectOnly);
    const mask = needMask ? await getMask() : null;
    if (needMask) $('pvMask').src = mask ? fieldToDataURL(mask) : $('pvOriginal').src;
    const depth = style.needsDepth ? await getDepth(mask) : null;
    if (depth) $('pvDepth').src = fieldToDataURL(depth);
    busy('Building the 3D mesh…');
    await nextFrame();
    const t0 = performance.now();
    const { positions, indices, cuboid, colors } = generateMesh(style.id, { imageData: state.image.imageData, depth, mask }, p);
    if (cuboid) toast(`Rebuilt as a full 3D box: ${cuboid.size.map((v) => v.toFixed(0)).join(' × ')} mm.`);
    else if (style.id === 'box' && p.solid3d && p.convex) toast("Couldn't see 2–3 clear sides of a box, so a relief of the visible side was made instead.", true);
    if (style.id === 'object' && !state._boxHint && mask && looksLikeBox(mask)) {
      state._boxHint = true;
      toast('This looks like a box. Try the "Box / building" style to rebuild it as a real 3D box.', false, 8000);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setIndex(new THREE.BufferAttribute(indices, 1));
    if (colors) g.setAttribute('pcolor', new THREE.BufferAttribute(colors, 3));
    state.base = g;
    placeModel(!state.placed || state.source !== 'image' || state._lastStyle !== style.id);
    state._lastStyle = style.id;
    console.info(`mesh: ${(indices.length / 3).toLocaleString()} tris in ${Math.round(performance.now() - t0)} ms`);
  } finally {
    generating = false;
    idle();
    if (pendingGen) { pendingGen = false; runGenerate(); }
  }
}
$('generateBtn').onclick = () => runGenerate({ cloudRequest: true });

// ------------------------------------------------------------------ AI 3D (full 360°, in the browser)
let tokenSeq = 0;
let tsgOff = ''; // why the detailed AI can't run on this device (after it failed to start), '' = untried / fine
async function runAI3D() {
  if (generating) { pendingGen = true; return; }
  generating = true;
  const img = state.image;
  try {
    const mask = await getMask();
    const depth = await getDepth(mask); // only to clean the cut-out (shadows, floor)
    const p = state.params.ai3d;
    const best = $('ai3dBest').checked && state.device === 'webgpu' && !tsgOff;
    const key = `${$('bgMode').value}|${$('aiQuality').value}|${best ? `sg${p.steps}` : 'sr'}`;
    const encodeFast = async () => {
      if (best) await tsgRelease().catch(() => {}); // after a failure: give the GPU memory back first
      const token = `t${++tokenSeq}`;
      await tsrEncode(state.ai3d.prep.input, token, (label, f) => busy(label, f));
      Object.assign(state.ai3d, { token, engine: 'sr' });
    };
    if (!state.ai3d || state.ai3d.img !== img || state.ai3d.key !== key) {
      const cut = cutoutFor3D({ imageData: img.imageData, depth, mask });
      state.ai3d = { img, key, cut, prep: prepareTsrImage(img.imageData, cut), token: null, engine: null };
      if (best) {
        try {
          const token = `t${++tokenSeq}`;
          await tsgShape(prepareTsgImage(img.imageData, cut), token, p.steps, (label, f) => busy(label, f));
          Object.assign(state.ai3d, { token, engine: 'sg' });
        } catch (e) {
          console.warn('detailed 3D AI unavailable', e);
          tsgOff = String(e?.message || e);
          toast(`The detailed 3D AI can't run here (${tsgOff}). Using the fast one.`, true, 8000);
        }
      }
      if (!state.ai3d.engine) await encodeFast();
    }
    if (state.image !== img) return; // a new photo came in meanwhile
    $('pvMask').src = fieldToDataURL(state.ai3d.cut);
    const { prep } = state.ai3d;
    const opts = { resolution: p.resolution, smooth: p.smooth, sizeMm: p.size };
    const photo = { img: img.imageData, crop: prep.crop, cover: prep.cover };
    let m = null;
    if (state.ai3d.engine === 'sg') {
      try {
        m = await tsgBuildMesh(state.ai3d.token, opts, photo, (label, f) => busy(label, f));
      } catch (e) {
        console.warn('detailed 3D AI: no mesh', e);
        if (/clear shape|no solid object/.test(String(e?.message))) toast('The detailed 3D AI couldn\'t make out a clear shape (a blurry, dark or partly hidden photo?). Using the fast AI for this one; a sharper photo of the whole object helps.', true, 10000);
        else toast(`The detailed 3D AI failed on this device (${e?.message || e}). Using the fast AI.`, true, 10000);
        await encodeFast();
      }
    }
    if (!m) m = await tsrBuildMesh(state.ai3d.token, opts, photo, (label, f) => busy(label, f));
    if (state.image !== img) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(m.positions, 3));
    g.setIndex(new THREE.BufferAttribute(m.indices, 1));
    g.setAttribute('pcolor', new THREE.BufferAttribute(m.colors, 3));
    state.base = g;
    placeModel(!state.placed || state._lastStyle !== 'ai3d');
    state._lastStyle = 'ai3d';
  } catch (e) {
    console.error(e);
    const mem = /memory|alloc|OOM/i.test(String(e?.message || e));
    toast(mem ? 'Not enough memory for the 3D AI on this device. Try "3D object" instead.' : `The 3D AI failed: ${e.message || e}. Try "3D object" instead.`, true, 10000);
  } finally {
    generating = false;
    idle();
    if (pendingGen) { pendingGen = false; runGenerate(); }
  }
}

// ------------------------------------------------------------------ online 360° generation
fillSelect($('cloudProvider'), PROVIDERS.map((p) => ({ label: p.name, value: p.id })), localStorage.getItem('printforge-cloud-provider') || 'meshy');
$('cloudProxy').value = localStorage.getItem('printforge-cloud-proxy') || '';
function syncCloudProvider() {
  const p = PROVIDERS.find((x) => x.id === $('cloudProvider').value);
  $('cloudSite').href = p.site; $('cloudSite').textContent = p.site.replace(/^https:\/\//, '');
  $('cloudKey').placeholder = p.keyHint;
  const saved = localStorage.getItem('printforge-cloud-key-' + p.id);
  $('cloudKey').value = saved || '';
  $('cloudRemember').checked = !!saved;
  localStorage.setItem('printforge-cloud-provider', p.id);
}
syncCloudProvider();
$('cloudProvider').onchange = syncCloudProvider;
$('cloudProxy').onchange = () => localStorage.setItem('printforge-cloud-proxy', $('cloudProxy').value.trim());
const saveKey = () => {
  const k = 'printforge-cloud-key-' + $('cloudProvider').value;
  if ($('cloudRemember').checked && $('cloudKey').value.trim()) localStorage.setItem(k, $('cloudKey').value.trim());
  else localStorage.removeItem(k);
};
$('cloudRemember').onchange = saveKey;
$('cloudKey').onchange = saveKey;

function placeCloud() {
  // scale the service's model (arbitrary units) to the requested width
  const g = state.cloudGeom.clone();
  g.computeBoundingBox();
  const sz = g.boundingBox.getSize(new THREE.Vector3());
  const f = state.params.cloud.width / Math.max(1e-6, sz.x);
  g.scale(f, f, f);
  state.base = g;
  placeModel(state._lastStyle !== 'cloud');
  state._lastStyle = 'cloud';
}

let cloudAbort = null;
async function runCloud(request) {
  if (state.cloudGeom && !request) { placeCloud(); return; }
  if (!request) return;
  if (cloudAbort) return;
  const provider = $('cloudProvider').value;
  const name = PROVIDERS.find((p) => p.id === provider).name;
  if (!$('cloudKey').value.trim()) { toast(`Enter your ${name} API key first.`, true); $('cloudKey').focus(); return; }
  if (!confirm(`Upload this image to ${name} and use credits on your account to make a 360° model?`)) return;
  cloudAbort = new AbortController();
  try {
    const { buffer, ext } = await cloudImageTo3D({
      provider, key: $('cloudKey').value, proxy: $('cloudProxy').value, blob: state.image.blob,
      onProgress: (t, p) => busy(t, p), signal: cloudAbort.signal,
    });
    busy('Preparing the model…');
    const { geometry, upAxis } = await loadModelFile(new File([buffer], `cloud.${ext}`));
    if (upAxis === 'y') geometry.rotateX(Math.PI / 2);
    state.cloudGeom = geometry;
    state.rotation.identity();
    state.scale = 1;
    placeCloud();
    renderStyles();
    toast(`Done! ${name} made a full 360° model.`);
  } catch (e) {
    console.error(e);
    toast(e.message || String(e), true, 12000);
  } finally {
    cloudAbort = null;
    idle();
  }
}
$('aiQuality').onchange = () => { savePrefs(); runGenerate(); };
$('bgMode').onchange = () => runGenerate();

// ------------------------------------------------------------------ placement / transform
function placeModel(reframe) {
  if (!state.base) return;
  const g = state.base.clone();
  g.applyMatrix4(state.rotation);
  if (state.scale !== 1) g.scale(state.scale, state.scale, state.scale);
  g.computeBoundingBox();
  const bb = g.boundingBox;
  g.translate(-(bb.min.x + bb.max.x) / 2, -(bb.min.y + bb.max.y) / 2, -bb.min.z);
  state.placed = g;
  const flat = state.source === 'image' && (state.style === 'lowpoly' || state.style === 'voxel');
  viewer.setModel(g, { flat });
  if (viewer.hasColors() && viewer.mode === 'solid' && !state._colorOff) setMode('color');
  else if (!viewer.hasColors() && viewer.mode === 'color') setMode('solid');
  state.analysis = analyzeGeometry(g, getMaterial($('material').value).maxOverhangAngle);
  $('transformCard').classList.remove('hidden');
  $('printBtn').disabled = false;
  $('scale').value = Math.round(state.scale * 100);
  $('targetZ').value = state.analysis.size.z.toFixed(1);
  if (state.source === 'image' && state.style === 'lithophane') setMode('lithophane');
  else if (viewer.mode === 'lithophane') setMode('solid');
  if (reframe) viewer.frame();
  updateStats();
}

function updateStats() {
  const a = state.analysis;
  if (!a) return;
  const p = currentPrinter();
  const s = recommend({ printer: p, material: getMaterial($('material').value), nozzle: +$('nozzle').value, quality: $('quality').value, purpose: $('purpose').value, style: state.source === 'image' ? state.style : 'imported', analysis: a });
  const fits = a.size.x <= p.bed[0] && a.size.y <= p.bed[1] && a.size.z <= p.bed[2];
  $('stats').classList.remove('hidden');
  $('stats').innerHTML = `
    <span>Size</span><b>${a.size.x.toFixed(1)} × ${a.size.y.toFixed(1)} × ${a.size.z.toFixed(1)} mm</b>
    <span>Triangles</span><b>${a.triangles.toLocaleString()}</b>
    <span>Volume</span><b>${(a.volume / 1000).toFixed(1)} cm³</b>
    <span>Filament</span><b>~${Math.round(s.estimate.grams)} g · ${s.estimate.meters.toFixed(1)} m</b>
    <span>Print time</span><b>~${fmtTime(s.estimate.minutes)}</b>
    <span>Supports</span><b>${s.supports ? 'needed' : 'not needed'}</b>
    ${fits ? '' : `<span class="warn">⚠ Bigger than the ${p.name} bed (${p.bed.join('×')} mm)</span>`}`;
}

function rotate(axis) {
  const m = new THREE.Matrix4();
  if (axis === 'x') m.makeRotationX(Math.PI / 2);
  if (axis === 'y') m.makeRotationY(Math.PI / 2);
  if (axis === 'z') m.makeRotationZ(Math.PI / 2);
  state.rotation.premultiply(m);
  placeModel(true);
}
document.querySelectorAll('[data-rot]').forEach((b) => (b.onclick = () => rotate(b.dataset.rot)));
$('scale').onchange = () => { const v = +$('scale').value; if (v > 0) { state.scale = v / 100; placeModel(true); } };
$('targetZ').onchange = () => {
  const v = +$('targetZ').value;
  if (v > 0 && state.analysis) { state.scale *= v / state.analysis.size.z; placeModel(true); }
};
$('fitBed').onclick = () => {
  if (!state.analysis) return;
  const p = currentPrinter();
  const a = state.analysis;
  const margin = 0.92;
  const f = Math.min((p.bed[0] * margin) / a.size.x, (p.bed[1] * margin) / a.size.y, (p.bed[2] * 0.98) / a.size.z);
  state.scale *= f;
  placeModel(true);
  toast(`Scaled to ${Math.round(state.scale * 100)}% to fill the ${p.name} bed.`);
};
$('resetXf').onclick = () => { state.rotation.identity(); state.scale = 1; placeModel(true); };
$('autoOrient').onclick = async () => {
  if (!state.base) return;
  busy('Testing orientations…');
  await nextFrame();
  const mat = getMaterial($('material').value);
  const candidates = [
    new THREE.Matrix4(),
    new THREE.Matrix4().makeRotationX(Math.PI / 2),
    new THREE.Matrix4().makeRotationX(-Math.PI / 2),
    new THREE.Matrix4().makeRotationX(Math.PI),
    new THREE.Matrix4().makeRotationY(Math.PI / 2),
    new THREE.Matrix4().makeRotationY(-Math.PI / 2),
  ];
  let best = null, bestScore = -Infinity;
  // decimate huge meshes for speed
  for (const c of candidates) {
    const m = c.clone().multiply(state.rotation);
    const g = state.base.clone().applyMatrix4(m);
    g.computeBoundingBox();
    g.translate(0, 0, -g.boundingBox.min.z);
    const a = analyzeGeometry(g, mat.maxOverhangAngle);
    const score = a.contactArea * 2 - a.overhangArea - a.size.z * 0.5;
    if (score > bestScore) { bestScore = score; best = m; }
  }
  state.rotation.copy(best);
  placeModel(true);
  idle();
  toast('Rotated for the biggest flat base and the fewest overhangs.');
};

// ------------------------------------------------------------------ viewer toolbar
function setMode(mode, byUser = false) {
  if (byUser) state._colorOff = mode === 'solid';
  viewer.setMode(mode);
  document.querySelectorAll('#viewMode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
}
document.querySelectorAll('#viewMode button').forEach((b) => (b.onclick = () => setMode(b.dataset.mode, true)));
document.querySelectorAll('#viewCams button').forEach((b) => (b.onclick = () => viewer.view(b.dataset.view)));

// ------------------------------------------------------------------ print dialog
let lastExport = null;
function openPrint() {
  if (!state.placed) return;
  const printer = currentPrinter();
  const material = getMaterial($('material').value);
  const slicer = getSlicer($('slicer').value);
  const nozzle = +$('nozzle').value;
  state.analysis = analyzeGeometry(state.placed, material.maxOverhangAngle);
  const style = state.source === 'image' ? state.style : 'imported';
  const s = recommend({ printer, material, nozzle, quality: $('quality').value, purpose: $('purpose').value, style, analysis: state.analysis });
  const styleName = state.source === 'image' ? styleById(state.style).name : null;
  lastExport = { s, printer, material, slicer, styleName };

  $('dlgTitle').textContent = `Print on ${printer.custom ? 'your printer' : `${printer.brand} ${printer.name}`} with ${slicer.name}`;
  $('dlgShot').src = viewer.screenshot();
  const a = state.analysis;
  $('dlgSummary').innerHTML = `
    <div>📐 <b>${a.size.x.toFixed(1)} × ${a.size.y.toFixed(1)} × ${a.size.z.toFixed(1)} mm</b></div>
    <div>🧵 ~<b>${Math.round(s.estimate.grams)} g</b> of ${material.name} (${s.estimate.meters.toFixed(1)} m)</div>
    <div>⏱️ ~<b>${fmtTime(s.estimate.minutes)}</b> (rough estimate)</div>
    <div class="muted small">${material.notes}</div>`;
  $('dlgWarnings').innerHTML = s.warnings.map((w) => `<div class="warning">⚠ ${w}</div>`).join('');
  $('dlgTable').innerHTML = settingsTable(s).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('');
  $('dlgNotes').innerHTML = s.notes.map((n) => `<li>${n}</li>`).join('') || '<li>Standard settings for this printer and filament.</li>';
  $('dlgHowTo').innerHTML = `<b>After downloading:</b> ${slicer.howTo}`;
  $('exportBtn').textContent = `⬇️ Export for ${slicer.name}`;
  setupColors(printer, slicer);
  $('printDialog').showModal();
}

// ------------------------------------------------------------------ multi-colour printing
let colorMesh = null, paint = null;
function setupColors(printer, slicer) {
  const has = viewer.hasColors();
  $('dlgColors').classList.toggle('hidden', !has);
  paint = null;
  if (!has) { viewer.setPalette(null); return; }
  if (!colorMesh || colorMesh.src !== state.placed) colorMesh = { src: state.placed, mesh: weld(state.placed), cache: {} };
  const sel = $('colorCount');
  const def = state.colorCount ?? (slicer.format === 'cura' ? 1 : printer.firmware === 'bambu' ? 4 : 1);
  sel.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}">${n === 1 ? 'One colour (single filament)' : `${n} colours (AMS / MMU / tool changer)`}</option>`).join('');
  sel.value = String(def);
  sel.onchange = () => { state.colorCount = +sel.value; updateColors(slicer); };
  updateColors(slicer);
}
function updateColors(slicer) {
  const n = +$('colorCount').value;
  if (n <= 1) {
    paint = null;
    viewer.setPalette(null);
    $('palette').innerHTML = '';
    $('colorSteps').innerHTML = '';
    document.querySelector('[data-raw="obj"]').textContent = 'OBJ';
    $('colorHint').textContent = 'Prints in one filament. Pick 2–8 colours if your printer has an AMS, MMU or tool changer.';
  } else {
    paint = colorMesh.cache[n] || (colorMesh.cache[n] = filamentPalette(colorMesh.mesh, n));
    viewer.setPalette(paint.palette);
    const tot = paint.areas.reduce((a, b) => a + b, 0);
    $('palette').innerHTML = paint.palette.map((c, i) => `<div class="sw"><i style="background:${hex(c)}"></i>Filament ${i + 1}: ${colorName(c)} <span class="muted">${hex(c)} · ${Math.round((paint.areas[i] / tot) * 100)}%</span></div>`).join('');
    $('colorHint').textContent = slicer.format === 'cura'
      ? "Cura can't read painted colours, so the Cura file prints in one colour. The 3MF and OBJ buttons below keep the colours."
      : `The file comes already painted with these ${paint.palette.length} filaments.`;
    if (paint.palette.length < n) $('colorHint').textContent = `This model only has ${paint.palette.length} clearly different colours. ` + $('colorHint').textContent;
    document.querySelector('[data-raw="obj"]').textContent = '🎨 Colour OBJ';
    $('colorSteps').innerHTML = slicer.format === 'cura' ? '' : `<b>To print in colour in ${slicer.name}:</b><ol>${colorHowTo(paint.palette.length, slicer).map((t) => `<li>${t}</li>`).join('')}</ol>`;
  }
  $('dlgShot').src = viewer.screenshot();
}
$('printDialog').addEventListener('close', () => viewer.setPalette(null));
$('printBtn').onclick = openPrint;

function meshForExport() {
  busy('Preparing the file…');
  return colorMesh && colorMesh.src === state.placed ? colorMesh.mesh : weld(state.placed);
}

$('exportBtn').onclick = async () => {
  if (!lastExport) return;
  await nextFrame();
  try {
    busy('Packing slicer file…');
    await nextFrame();
    const mesh = meshForExport();
    const pkg = buildSlicerPackage({ mesh, name: state.name, s: lastExport.s, printer: lastExport.printer, material: lastExport.material, slicer: lastExport.slicer, analysis: state.analysis, stylesName: lastExport.styleName, paint });
    download(pkg.data, pkg.filename, pkg.mime);
    toast(paint && lastExport.slicer.format !== 'cura'
      ? `Downloaded ${pkg.filename}. In ${lastExport.slicer.name}, add filaments until there are ${paint.palette.length}: the colours show once they exist.`
      : `Downloaded ${pkg.filename}. Open it in ${lastExport.slicer.name}.`);
  } catch (e) {
    console.error(e);
    toast('Export failed: ' + e.message, true);
  } finally { idle(); }
};

document.querySelectorAll('[data-raw]').forEach((b) => (b.onclick = async () => {
  const kind = b.dataset.raw;
  const base = state.name.replace(/[^a-z0-9_-]+/gi, '_') || 'model';
  if (kind === 'txt') {
    const { s, printer, material, slicer, styleName } = lastExport;
    download(settingsSheet({ s, printer, material, slicer, name: state.name, analysis: state.analysis, stylesName: styleName, paint }), `${base}_settings.txt`, 'text/plain');
    return;
  }
  await nextFrame();
  const mesh = meshForExport();
  const p = lastExport.printer;
  if (kind === 'stl') download(toSTL(mesh, base), `${base}.stl`, 'model/stl');
  if (kind === 'obj') download(toOBJ(mesh, base, paint), `${base}${paint ? '_colours' : ''}.obj`, 'text/plain');
  if (kind === '3mf') download(to3MF(mesh, base, [p.bed[0] / 2, p.bed[1] / 2], paint), `${base}.3mf`, 'model/3mf');
  idle();
}));

// ------------------------------------------------------------------ boot
renderStyles();
renderParams();
onPrinterChange();
detectDevice().then((d) => {
  state.device = d.device;
  const b = $('deviceBadge');
  b.textContent = d.device === 'webgpu' ? '⚡ AI: WebGPU (GPU)' : 'AI: WASM (CPU)';
  b.classList.add(d.device === 'webgpu' ? 'gpu' : 'ok');
}).catch(() => { $('deviceBadge').textContent = 'AI: unavailable'; });

// Expose a small hook for automated testing.
window.__printforge = { state, handleFile, openPrint, recommend, currentPrinter };
