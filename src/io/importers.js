// Load 3D files (STL, OBJ, PLY, GLB/GLTF, 3MF, STEP/STP, IGES/IGS, BREP)
// into a single BufferGeometry in millimetres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const MODEL_EXTS = ['stl', 'obj', 'ply', 'glb', 'gltf', '3mf', 'step', 'stp', 'iges', 'igs', 'brep', 'brp'];

function ext(name) {
  return name.split('.').pop().toLowerCase();
}

const toSRGB = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

/** Adds the colours (vertex colours, else one colour per part) as 'pcolor' (sRGB) when the file has any. */
function withColors(parts) {
  const hex = new Set(parts.map((p) => (p.rgb ? p.rgb.join(',') : 'none')));
  const has = parts.some((p) => p.vcol) || (hex.size > 1 && !hex.has('none')) || (parts.length === 1 && parts[0].rgb && parts[0].rgb.some((c) => c < 0.95));
  return parts.map(({ g, vcol, rgb, linear = true }) => {
    if (!has) return g;
    const n = g.getAttribute('position').count, c = new Float32Array(n * 3);
    const conv = linear ? toSRGB : (v) => v;
    for (let i = 0; i < n; i++) for (let q = 0; q < 3; q++) c[i * 3 + q] = Math.min(1, Math.max(0, conv(vcol ? vcol.getComponent(i, q) : rgb ? rgb[q] : 0.8)));
    g.setAttribute('pcolor', new THREE.BufferAttribute(c, 3));
    return g;
  });
}

/** Colour texture → per-vertex sRGB colours (browser only; null when the image can't be read). */
function textureColors(map, uv, tint) {
  const img = map.image;
  if (!img || typeof document === 'undefined' || !img.width) return null;
  try {
    const W = Math.min(img.width, 2048), H = Math.min(img.height, 2048);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(img, 0, 0, W, H);
    const px = cx.getImageData(0, 0, W, H).data;
    map.updateMatrix();
    const v = new THREE.Vector2(), out = new THREE.BufferAttribute(new Float32Array(uv.count * 3), 3);
    const t = tint ? [toSRGB(tint.r), toSRGB(tint.g), toSRGB(tint.b)] : [1, 1, 1];
    for (let i = 0; i < uv.count; i++) {
      v.set(uv.getX(i), uv.getY(i));
      map.transformUv(v);
      const x = Math.min(W - 1, Math.max(0, Math.floor(v.x * W))), y = Math.min(H - 1, Math.max(0, Math.floor(v.y * H)));
      const k = (y * W + x) * 4;
      out.setXYZ(i, (px[k] / 255) * t[0], (px[k + 1] / 255) * t[1], (px[k + 2] / 255) * t[2]);
    }
    return out;
  } catch (e) {
    console.warn('texture colours unavailable', e);
    return null;
  }
}

/** Flatten an Object3D hierarchy into one non-indexed geometry (world transforms applied), with colours if the file has them. */
function flatten(object) {
  object.updateMatrixWorld(true);
  const parts = [];
  object.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const src = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    const g = new THREE.BufferGeometry().setAttribute('position', src.getAttribute('position').clone());
    g.applyMatrix4(o.matrixWorld);
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    let vcol = src.getAttribute('color') && (mat?.vertexColors || !mat) ? src.getAttribute('color') : null;
    const tex = mat?.map && src.getAttribute('uv') ? textureColors(mat.map, src.getAttribute('uv'), mat.color) : null;
    if (tex) { parts.push({ g, vcol: tex, rgb: null, linear: false }); return; }
    parts.push({ g, vcol, rgb: mat?.color ? [mat.color.r, mat.color.g, mat.color.b] : null });
  });
  if (!parts.length) throw new Error('No meshes found in this file.');
  const geos = withColors(parts);
  return geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
}

let occtPromise = null;
async function getOcct() {
  if (!occtPromise) {
    occtPromise = (async () => {
      const [{ default: occtimportjs }, { default: wasmUrl }] = await Promise.all([
        import('occt-import-js'),
        import('occt-import-js/dist/occt-import-js.wasm?url'),
      ]);
      return occtimportjs({ locateFile: () => wasmUrl });
    })();
  }
  return occtPromise;
}

async function loadCad(buffer, kind, onProgress) {
  onProgress?.('Loading the CAD kernel (OpenCascade)…');
  const occt = await getOcct();
  onProgress?.('Converting CAD surfaces to a printable mesh…');
  await new Promise((r) => setTimeout(r, 30));
  const params = { linearUnit: 'millimeter', linearDeflectionType: 'bounding_box_ratio', linearDeflection: 0.0008, angularDeflection: 0.25 };
  const bytes = new Uint8Array(buffer);
  const result = kind === 'step' ? occt.ReadStepFile(bytes, params)
    : kind === 'iges' ? occt.ReadIgesFile(bytes, params)
      : occt.ReadBrepFile(bytes, params);
  if (!result.success || !result.meshes.length) throw new Error('Could not read this CAD file (no solid geometry found).');
  const geos = result.meshes.map((m) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.attributes.position.array, 3));
    if (m.index) g.setIndex(Array.from(m.index.array));
    const ng = g.index ? g.toNonIndexed() : g;
    return { g: new THREE.BufferGeometry().setAttribute('position', ng.getAttribute('position')), rgb: m.color ? [...m.color] : null, linear: false };
  });
  const out = withColors(geos);
  return out.length === 1 ? out[0] : mergeGeometries(out, false);
}

/**
 * @param {File} file
 * @returns {Promise<{geometry: THREE.BufferGeometry, upAxis: 'z'|'y'}>}
 */
export async function loadModelFile(file, onProgress) {
  const e = ext(file.name);
  const buffer = await file.arrayBuffer();
  switch (e) {
    case 'stl': {
      const { STLLoader } = await import('three/examples/jsm/loaders/STLLoader.js');
      const g = new STLLoader().parse(buffer);
      return { geometry: new THREE.BufferGeometry().setAttribute('position', g.getAttribute('position')), upAxis: 'z' };
    }
    case 'obj': {
      const { OBJLoader } = await import('three/examples/jsm/loaders/OBJLoader.js');
      return { geometry: flatten(new OBJLoader().parse(new TextDecoder().decode(buffer))), upAxis: 'y' };
    }
    case 'ply': {
      const { PLYLoader } = await import('three/examples/jsm/loaders/PLYLoader.js');
      const g = new PLYLoader().parse(buffer);
      const ng = g.index ? g.toNonIndexed() : g;
      const [out] = withColors([{ g: new THREE.BufferGeometry().setAttribute('position', ng.getAttribute('position')), vcol: ng.getAttribute('color') }]);
      return { geometry: out, upAxis: 'z' };
    }
    case 'glb':
    case 'gltf': {
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const gltf = await new Promise((res, rej) => new GLTFLoader().parse(buffer, '', res, rej));
      return { geometry: flatten(gltf.scene), upAxis: 'y' };
    }
    case '3mf': {
      const { ThreeMFLoader } = await import('three/examples/jsm/loaders/3MFLoader.js');
      const group = new ThreeMFLoader().parse(buffer);
      return { geometry: flatten(group), upAxis: 'z' };
    }
    case 'step':
    case 'stp':
      return { geometry: await loadCad(buffer, 'step', onProgress), upAxis: 'z' };
    case 'iges':
    case 'igs':
      return { geometry: await loadCad(buffer, 'iges', onProgress), upAxis: 'z' };
    case 'brep':
    case 'brp':
      return { geometry: await loadCad(buffer, 'brep', onProgress), upAxis: 'z' };
    default:
      throw new Error(`Unsupported file type ".${e}"`);
  }
}
