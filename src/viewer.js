// Three.js preview: a build plate the size of the chosen printer with the model on it.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { nearestColor } from './mesh/color.js';

export class Viewer {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0f1218);
    // Z-up, like printers and slicers
    THREE.Object3D.DEFAULT_UP.set(0, 0, 1);
    this.camera = new THREE.PerspectiveCamera(40, 1, 1, 5000);
    this.camera.up.set(0, 0, 1);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;

    this.scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x30281e, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-200, -300, 500);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x8fb4ff, 0.9);
    rim.position.set(300, 300, 200);
    this.scene.add(rim);
    this.backLight = new THREE.PointLight(0xfff2d6, 0, 0, 0);
    this.scene.add(this.backLight);

    this.plate = new THREE.Group();
    this.scene.add(this.plate);
    this.mesh = null;
    this.mode = 'solid';
    this.color = new THREE.Color(0xf2a33a);

    new ResizeObserver(() => this.resize()).observe(container);
    this.resize();
    const loop = () => { this.controls.update(); this.renderer.render(this.scene, this.camera); requestAnimationFrame(loop); };
    loop();
  }

  resize() {
    const w = this.container.clientWidth, h = this.container.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setBed([bx, by]) {
    this.bed = [bx, by];
    this.plate.clear();
    const plate = new THREE.Mesh(
      new THREE.PlaneGeometry(bx, by),
      new THREE.MeshStandardMaterial({ color: 0x1d232e, roughness: 0.9, metalness: 0.1 }),
    );
    plate.position.set(0, 0, -0.05);
    this.plate.add(plate);
    const grid = new THREE.GridHelper(Math.max(bx, by), Math.round(Math.max(bx, by) / 10), 0x3b4658, 0x2a3240);
    grid.rotation.x = Math.PI / 2;
    grid.scale.set(bx / Math.max(bx, by), 1, by / Math.max(bx, by));
    this.plate.add(grid);
    const edge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(bx, by)),
      new THREE.LineBasicMaterial({ color: 0x5b8cff }),
    );
    this.plate.add(edge);
  }

  setModel(geometry, { flat = false } = {}) {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); }
    let g = geometry;
    const tris = (g.index ? g.index.count : g.getAttribute('position').count) / 3;
    if (flat) { g = g.index ? g.toNonIndexed() : g.clone(); g.computeVertexNormals(); }
    else if (tris < 600000) {
      // smooth shading across small kinks (stair-stepped walls) but keep real edges sharp
      g = toCreasedNormals(g.index ? g.toNonIndexed() : g, Math.PI / 2.4); // box edges (90°) stay sharp
    } else g.computeVertexNormals();
    g.computeBoundingBox();
    this.flat = flat;
    const mat = new THREE.MeshStandardMaterial({ color: this.color, roughness: 0.55, metalness: 0.05, flatShading: flat, vertexColors: false });
    this.mesh = new THREE.Mesh(g, mat);
    this.scene.add(this.mesh);
    this.applyMode();
  }

  clear() {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh = null; }
  }

  /** solid | overhang | lithophane */
  setMode(mode) { this.mode = mode; this.applyMode(); }

  applyMode() {
    if (!this.mesh) return;
    const g = this.mesh.geometry;
    if (this.mesh.material.isMeshBasicMaterial) {
      this.mesh.material.dispose();
      this.mesh.material = new THREE.MeshStandardMaterial({ color: this.color, roughness: 0.55, metalness: 0.05, flatShading: this.flat });
    }
    const m = this.mesh.material;
    this.backLight.intensity = 0;
    this.scene.background.set(0x0f1218);
    m.transparent = false; m.opacity = 1; m.emissive?.set(0x000000);
    if (this.mode === 'overhang') {
      const n = g.getAttribute('normal');
      const p = g.getAttribute('position');
      const colors = new Float32Array(n.count * 3);
      const minZ = g.boundingBox.min.z;
      for (let i = 0; i < n.count; i++) {
        const nz = n.getZ(i);
        const bad = nz < -0.64 && p.getZ(i) - minZ > 0.3;
        colors.set(bad ? [0.95, 0.2, 0.25] : [0.75, 0.78, 0.82], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      m.vertexColors = true; m.color.set(0xffffff);
    } else if (this.mode === 'lithophane') {
      // Simulate light through plastic: transmission falls off exponentially with thickness.
      const p = g.getAttribute('position');
      const colors = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) {
        const t = Math.exp(-0.9 * Math.max(0, p.getZ(i) - g.boundingBox.min.z));
        colors.set([0.08 + 0.92 * t, 0.06 + 0.84 * t, 0.04 + 0.66 * t], i * 3);
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      m.dispose();
      this.mesh.material = new THREE.MeshBasicMaterial({ vertexColors: true });
      this.scene.background.set(0x05070a);
      return;
    } else if (this.mode === 'color' && g.getAttribute('pcolor')) {
      // the photo's colours, or (while choosing filaments) the nearest filament colour
      const pc = g.getAttribute('pcolor');
      let colors = pc.array;
      if (this.palette) {
        colors = new Float32Array(pc.array.length);
        const c = [0, 0, 0];
        for (let i = 0; i < pc.count; i++) {
          c[0] = pc.array[i * 3]; c[1] = pc.array[i * 3 + 1]; c[2] = pc.array[i * 3 + 2];
          colors.set(this.palette[nearestColor(this.palette, c)], i * 3);
        }
      }
      // vertex colours are sRGB; the renderer works in linear light
      const linear = new Float32Array(colors.length);
      for (let i = 0; i < colors.length; i++) { const v = colors[i]; linear[i] = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }
      g.setAttribute('color', new THREE.BufferAttribute(linear, 3));
      m.vertexColors = true; m.color.set(0xffffff);
    } else {
      m.vertexColors = false; m.color.copy(this.color);
    }
    m.needsUpdate = true;
  }

  frame() {
    if (!this.mesh) return;
    const bb = new THREE.Box3().setFromObject(this.mesh);
    const size = bb.getSize(new THREE.Vector3());
    const c = bb.getCenter(new THREE.Vector3());
    const r = Math.max(size.x, size.y, size.z, 20);
    const bedR = this.bed ? Math.max(...this.bed) * 0.6 : r;
    const dist = Math.max(r * 1.8, bedR * 0.9);
    this.controls.target.copy(c);
    this.camera.position.set(c.x - dist * 0.35, c.y - dist * 0.95, c.z + dist * 0.75);
    this.camera.near = dist / 100; this.camera.far = dist * 20;
    this.camera.updateProjectionMatrix();
  }

  view(name) {
    if (!this.mesh) return;
    const t = this.controls.target;
    const d = this.camera.position.distanceTo(t);
    const dirs = { top: [0, -0.001, 1], front: [0, -1, 0.15], iso: [-0.35, -0.95, 0.75], side: [1, 0, 0.15] };
    const v = new THREE.Vector3(...dirs[name]).normalize().multiplyScalar(d);
    this.camera.position.copy(t).add(v);
  }

  /** Show the model in these filament colours (null = the photo's colours). */
  setPalette(palette) { this.palette = palette; if (this.mode === 'color') this.applyMode(); }

  hasColors() { return !!this.mesh?.geometry.getAttribute('pcolor'); }

  screenshot() {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }
}
