// Garage 3D preview: the car on a studio floor, slowly turning (drag to turn it yourself).
// It is a real VehiclePhysics on a flat ground in its own tiny world, so ride height, rake,
// camber, springs and dampers show exactly as they will on the track. Also used to render the
// car photos for the selection screen (see README).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PhysicsWorld, SURFACES, type Rapier } from '../physics/PhysicsWorld';
import { VehiclePhysics } from '../physics/VehiclePhysics';
import type { Setup, VehicleSpec } from '../vehicles/types';
import { VehicleView } from './VehicleView';

export class Preview {
  readonly canvas = document.createElement('canvas');
  private r: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  private pw: PhysicsWorld | null = null;
  private car: VehiclePhysics | null = null;
  private view: VehicleView | null = null;
  private yaw = 0.7;
  private drag: number | null = null;
  private running = false;
  private xray = false;
  private dist = 7;
  private hgt = 2;

  constructor(private R: Rapier) {
    this.canvas.className = 'preview';
    this.canvas.setAttribute('aria-label', '차량 3D 미리보기 (드래그해서 돌리기)');
    const r = (this.r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }));
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.9;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.enabled = true;
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 7, 3);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
    this.scene.add(key, new THREE.HemisphereLight(0xdfe6f2, 0x30343c, 0.6));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2f38, roughness: 0.85 }));
    floor.receiveShadow = true;
    this.scene.add(floor);
    this.canvas.addEventListener('pointerdown', (e) => { this.drag = e.clientX; try { this.canvas.setPointerCapture(e.pointerId); } catch { /* some phone browsers refuse capture */ } });
    this.canvas.addEventListener('pointermove', (e) => { if (this.drag === null) return; this.yaw -= (e.clientX - this.drag) * 0.01; this.drag = e.clientX; });
    this.canvas.addEventListener('pointerup', () => { this.drag = null; });
  }

  /** Show this car (rebuilt when the car or its parts change; setup changes go through setup()). */
  show(spec: VehicleSpec, setup: Setup) {
    if (this.view) this.scene.remove(this.view.root);
    this.pw?.world.free(); // Rapier worlds live in wasm memory
    const pw = (this.pw = new PhysicsWorld(this.R));
    const S = 30;
    pw.addTrimesh(new Float32Array([-S, 0, -S, S, 0, -S, S, 0, S, -S, 0, S]), new Uint32Array([0, 2, 1, 0, 3, 2]), SURFACES.asphalt);
    this.car = new VehiclePhysics(pw, spec, setup, { abs: true, tcs: true, esc: true, autoShift: true, autoClutch: true }, { x: 0, y: spec.cgHeight + 0.05, z: 0 }, 0);
    this.car.input.handbrake = 1; // not brake: held brake at a standstill means reverse
    this.view = new VehicleView(spec, this.car);
    this.view.setXray(this.xray);
    this.scene.add(this.view.root);
    this.settle(60);
    const L = spec.body.length;
    this.dist = L * 1.55;
    this.hgt = L * 0.42;
    if (!this.running) { this.running = true; requestAnimationFrame(this.loop); }
  }

  setup(setup: Setup) {
    if (!this.car) return;
    this.car.applySetup(setup);
    this.settle(30);
  }

  setXray(on: boolean) { this.xray = on; this.view?.setXray(on); }

  private settle(n: number) { for (let i = 0; i < n; i++) this.pw!.step(); }

  stop() { this.running = false; }

  /** One frame now (for photos), at a fixed yaw. */
  shot(yaw: number) { this.yaw = yaw; this.frame(0); }

  private loop = (t: number) => {
    if (!this.running) return;
    if (this.canvas.isConnected) this.frame(t);
    requestAnimationFrame(this.loop);
  };

  private frame(_t: number) {
    const w = this.canvas.clientWidth || 960, h = this.canvas.clientHeight || 540;
    if (this.canvas.width !== Math.round(w * this.r.getPixelRatio())) this.r.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
    if (this.drag === null && this.running) this.yaw += 0.003;
    if (this.pw) this.pw.step();
    this.view?.sync(1);
    // orbit the car (not the car turning: its physics stays still)
    const p = this.car?.pos ?? { x: 0, y: 0, z: 0 };
    this.cam.position.set(p.x + Math.sin(this.yaw) * this.dist, this.hgt, p.z + Math.cos(this.yaw) * this.dist);
    this.cam.lookAt(p.x, 0.45, p.z);
    this.r.render(this.scene, this.cam);
  }
}
