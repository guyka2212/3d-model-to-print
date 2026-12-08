// Load 3D files (STL, OBJ, PLY, GLB/GLTF, 3MF, STEP/STP, IGES/IGS, BREP)
// into a single BufferGeometry in millimetres.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const MODEL_EXTS = ['stl', 'obj', 'ply', 'glb', 'gltf', '3mf', 'step', 'stp', 'iges', 'igs', 'brep', 'brp'];

function ext(name) {
  return name.split('.').pop().toLowerCase();
}

/** Flatten an Object3D hierarchy into one non-indexed position-only geometry (world transforms applied). */
function flatten(object) {
  object.updateMatrixWorld(true);
  const geos = [];
  object.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    g = new THREE.BufferGeometry().setAttribute('position', g.getAttribute('position').clone());
    g.applyMatrix4(o.matrixWorld);
    geos.push(g);
  });
  if (!geos.length) throw new Error('No meshes found in this file.');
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
    return new THREE.BufferGeometry().setAttribute('position', ng.getAttribute('position'));
  });
  return geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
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
      return { geometry: new THREE.BufferGeometry().setAttribute('position', ng.getAttribute('position')), upAxis: 'z' };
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
