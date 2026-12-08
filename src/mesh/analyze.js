// Geometry analysis used to pick supports, brim and estimate material/time.
import * as THREE from 'three';

/**
 * @param {THREE.BufferGeometry} geometry Z-up, resting on Z=0, in mm
 */
export function analyzeGeometry(geometry, overhangAngleDeg = 50) {
  const pos = geometry.getAttribute('position');
  const index = geometry.index;
  const triCount = index ? index.count / 3 : pos.count / 3;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
  const cosLimit = Math.cos(THREE.MathUtils.degToRad(90 - overhangAngleDeg)); // vs. downward normal
  let volume = 0, area = 0, overhang = 0, contact = 0;
  geometry.computeBoundingBox();
  const bb = geometry.boundingBox;
  const minZ = bb.min.z;
  for (let t = 0; t < triCount; t++) {
    const i0 = index ? index.getX(t * 3) : t * 3;
    const i1 = index ? index.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = index ? index.getX(t * 3 + 2) : t * 3 + 2;
    a.fromBufferAttribute(pos, i0); b.fromBufferAttribute(pos, i1); c.fromBufferAttribute(pos, i2);
    volume += a.dot(n.copy(b).cross(c)) / 6;
    ab.subVectors(b, a); ac.subVectors(c, a); n.crossVectors(ab, ac);
    const twice = n.length();
    if (twice === 0) continue;
    const triArea = twice / 2;
    area += triArea;
    n.divideScalar(twice);
    const cz = (a.z + b.z + c.z) / 3 - minZ;
    if (n.z < -0.985 && cz < 0.05) contact += triArea;
    else if (-n.z > cosLimit && cz > 0.3) overhang += triArea;
  }
  volume = Math.abs(volume);
  const size = new THREE.Vector3();
  bb.getSize(size);
  return {
    size: { x: size.x, y: size.y, z: size.z },
    volume, // mm³
    area, // mm²
    overhangArea: overhang,
    overhangRatio: area ? overhang / area : 0,
    contactArea: contact,
    triangles: triCount,
  };
}
