// Visual car. Placeholder bodies (extruded side profiles) until real models
// arrive: drop `models/<vehicle-id>.glb` in place and it is used instead.
// GLB convention: forward +Z, up +Y, origin on the ground at the wheelbase
// centre; optional nodes `wheel_FL/FR/RL/RR` (replace the stock wheels) and
// `wing` (rotated by the wing setting). Physics never reads the model.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import type { BodySpec, VehicleSpec } from '../vehicles/types';
import { loftBody } from './BodyLoft';

const PROFILES: Record<BodySpec['style'], { body: number[][]; glass: number[][] }> = {
  // [z (0 = rear, 1 = front), y] normalized by length / height
  'gt-mid': {
    body: [[0, 0.3], [0.02, 0.62], [0.12, 0.68], [0.3, 0.72], [0.36, 0.86], [0.6, 1.0], [0.74, 0.72], [0.88, 0.58], [0.98, 0.42], [1, 0.26], [0.97, 0.14], [0.05, 0.14]],
    glass: [[0.36, 0.86], [0.44, 0.97], [0.6, 1.0], [0.74, 0.72], [0.6, 0.8], [0.44, 0.86]],
  },
  'gt-front': {
    body: [[0, 0.32], [0.02, 0.64], [0.1, 0.7], [0.22, 0.86], [0.42, 1.0], [0.55, 0.96], [0.63, 0.72], [0.9, 0.62], [1, 0.42], [0.98, 0.15], [0.04, 0.15]],
    glass: [[0.22, 0.86], [0.42, 1.0], [0.55, 0.96], [0.63, 0.72], [0.45, 0.82]],
  },
  coupe: {
    body: [[0, 0.3], [0.01, 0.6], [0.12, 0.66], [0.24, 0.8], [0.4, 1.0], [0.6, 0.98], [0.72, 0.66], [0.96, 0.56], [1, 0.36], [0.98, 0.14], [0.03, 0.14]],
    glass: [[0.24, 0.8], [0.4, 1.0], [0.6, 0.98], [0.72, 0.66], [0.5, 0.7]],
  },
  sedan: {
    body: [[0, 0.32], [0.01, 0.62], [0.15, 0.66], [0.26, 0.92], [0.36, 1.0], [0.62, 1.0], [0.74, 0.66], [0.96, 0.58], [1, 0.38], [0.98, 0.14], [0.03, 0.14]],
    glass: [[0.26, 0.92], [0.36, 1.0], [0.62, 1.0], [0.74, 0.66], [0.5, 0.68]],
  },
  hatch: {
    body: [[0, 0.3], [0.02, 0.9], [0.12, 1.0], [0.6, 0.98], [0.74, 0.66], [0.96, 0.56], [1, 0.36], [0.98, 0.14], [0.03, 0.14]],
    glass: [[0.03, 0.88], [0.12, 1.0], [0.6, 0.98], [0.74, 0.66], [0.3, 0.7]],
  },
  dragster: {
    body: [[0, 0.3], [0.02, 0.6], [0.2, 0.7], [0.35, 0.95], [0.55, 0.95], [0.68, 0.64], [0.98, 0.5], [1, 0.3], [0.97, 0.12], [0.03, 0.12]],
    glass: [[0.35, 0.95], [0.55, 0.95], [0.68, 0.64], [0.5, 0.7]],
  },
};

function extrudeProfile(pts: number[][], L: number, H: number, width: number, bevel: number) {
  const shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2((z - 0.5) * L, y * H)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 4, curveSegments: 4 });
  g.rotateY(-Math.PI / 2); // shape x → +Z (forward), extrusion → −X
  g.translate(width / 2 - bevel, 0, 0);
  g.computeVertexNormals();
  return g;
}

function makeWheel(radius: number, width: number, front: boolean) {
  const g = new THREE.Group();
  // Tire: lathe of a rounded section profile around the axle (X axis).
  const sec: THREE.Vector2[] = [];
  const rim = radius * 0.72, w = width / 2;
  for (let i = 0; i <= 16; i++) {
    const a = -Math.PI / 2 + (i / 16) * Math.PI;
    sec.push(new THREE.Vector2(radius - 0.035 + Math.cos(a) * 0.035 * 1.0, Math.sin(a) * w * 0.92));
  }
  sec.unshift(new THREE.Vector2(rim, -w * 0.9));
  sec.push(new THREE.Vector2(rim, w * 0.9));
  const tire = new THREE.Mesh(new THREE.LatheGeometry(sec, 40).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: 0.88 }));
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.9, roughness: 0.28 });
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(rim, rim, width * 0.86, 32, 1, true).rotateZ(Math.PI / 2), rimMat);
  const spokes = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, rim * 1.9, 0.07), rimMat);
    s.rotation.x = (i / 5) * Math.PI * 2;
    spokes.add(s);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16).rotateZ(Math.PI / 2), rimMat);
  const spinner = new THREE.Group();
  spinner.add(tire, barrel, spokes, hub);
  spokes.position.x = hub.position.x = width * 0.3;
  // Brake disc + caliper do not spin
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(rim * 0.88, rim * 0.88, 0.03, 32).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6b6b6e, metalness: 0.85, roughness: 0.45 }));
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.06, rim * 0.5, rim * 0.34), new THREE.MeshStandardMaterial({ color: front ? 0xd9b21f : 0xd9b21f, roughness: 0.4, metalness: 0.2 }));
  caliper.position.set(0.02, rim * 0.62, -rim * 0.25);
  disc.position.x = caliper.position.x - 0.02;
  g.add(spinner, disc, caliper);
  tire.castShadow = true;
  return { group: g, spinner };
}

interface WheelRig { steer: THREE.Group; spinner: THREE.Object3D; side: number }
/** One corner's visible suspension: coilover (damper body + spring) and a lower arm, re-aimed each frame */
interface Strut { damper: THREE.Mesh; spring: THREE.Mesh; arm: THREE.Mesh; upper: THREE.Vector3; armIn: THREE.Vector3; key: string; mat: THREE.MeshStandardMaterial }

const UP = new THREE.Vector3(0, 1, 0);
/** A coil spring of unit height along +Y (wire thickness shows the rate) */
function coil(radius: number, wire: number) {
  const turns = 7, pts: THREE.Vector3[] = [];
  for (let i = 0; i <= turns * 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * radius, i / (turns * 16), Math.sin(a) * radius)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, wire, 6, false);
}
/** Stretch a unit +Y mesh between two points */
function aim(m: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, k = 1) {
  const d = b.clone().sub(a);
  m.position.copy(a).addScaledVector(d, 0.5 * (1 - k)); // k < 1: the segment ends at b
  m.quaternion.setFromUnitVectors(UP, d.clone().normalize());
  m.scale.set(1, d.length() * k, 1);
}
/** Merge every static mesh (not under a wheel or the wing) per material, once per model:
 *  ~60 parts → ~11 draw calls a car, shared by every clone. The hidden engine bay is dropped. */
function mergeStatic(scene: THREE.Object3D) {
  scene.getObjectByName('EngineBay')?.removeFromParent();
  scene.updateMatrixWorld(true);
  const groups = new Map<THREE.Material, THREE.BufferGeometry[]>(), done: THREE.Mesh[] = [];
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh || Array.isArray(mesh.material)) return;
    for (let p: THREE.Object3D | null = mesh; p; p = p.parent) if (/^(wheel_|wing)/i.test(p.name)) return;
    const g = mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    (groups.get(mesh.material) ?? groups.set(mesh.material, []).get(mesh.material)!).push(g);
    done.push(mesh);
  });
  for (const m of done) m.removeFromParent();
  for (const [mat, gs] of groups) { const merged = mergeGeometries(gs); if (merged) scene.add(new THREE.Mesh(merged, mat)); }
  return scene;
}

const MODELS = new Map<string, Promise<THREE.Object3D | null>>(); // one download + parse per model

export class VehicleView {
  readonly root = new THREE.Group(); // at the CoG, follows the physics body
  readonly body = new THREE.Group(); // swappable visual
  private bodyPos = new THREE.Vector3();
  private lean = new THREE.Quaternion();
  private leanE = new THREE.Euler();
  readonly interior = new THREE.Group(); // shown in cockpit view
  readonly steeringWheel: THREE.Group;
  private wheels: WheelRig[] = [];
  private wing: THREE.Object3D | null = null;
  private brakeLights: THREE.MeshStandardMaterial;
  private tmpQ = new THREE.Quaternion();
  private outer: THREE.Object3D[] = [];
  private inner: THREE.Object3D[] = [this.interior];
  private struts: Strut[] = [];
  private shellMats: THREE.Material[] = [];
  private xray = false;
  private tmpV = new THREE.Vector3();
  private tmpV2 = new THREE.Vector3();

  constructor(public spec: VehicleSpec, public phys: VehiclePhysics) {
    const s = spec, b = s.body;
    const groundY = -s.cgHeight; // ground at design ride height in the body frame
    const midZ = (s.wheelbase * (1 - s.frontWeight) - s.wheelbase * s.frontWeight) / 2; // wheelbase centre in CoG frame
    this.body.position.set(0, groundY, midZ);
    this.root.add(this.body);
    this.bodyPos.copy(this.body.position);
    this.root.add(this.interior);

    const paint = new THREE.MeshPhysicalMaterial({ color: b.color, metalness: 0.5, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
    const prof = PROFILES[b.style];
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b0f14, metalness: 0.2, roughness: 0.05, clearcoat: 1 });
    const loft = loftBody(s, prof);
    const shell = new THREE.Mesh(loft.geometry, [paint, glassMat]);
    shell.castShadow = shell.receiveShadow = true;
    const dark = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.7 });
    const under = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.8, 0.05, b.length * 0.78), dark);
    under.position.y = 0.16;
    this.body.add(shell, under);
    this.outer = [shell];
    // Cockpit view hides the shell (the eye sits inside it) and shows the bonnet ahead of the windscreen instead.
    const zw = Math.max(...prof.glass.map((p) => p[0]));
    const front = prof.body.filter((p) => p[0] >= zw);
    const bonnet = new THREE.Mesh(extrudeProfile([[zw, prof.glass.find((p) => p[0] === zw)![1]], ...front, [zw, 0.14]], b.length, b.height, b.width, 0.12), paint);
    bonnet.visible = false;
    this.body.add(bonnet);
    this.inner.push(bonnet);
    // lights
    const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 1.2 });
    this.brakeLights = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.4 });
    // lamps sit where the plan-view width reaches them, so they hug the rounded nose / tail
    const find = (from: number, dir: number, x: number) => { let u = from; while (u > 0 && u < 1 && loft.at(u).hw < x) u += dir * 0.002; return loft.at(u); };
    const hl = find(0.999, -1, b.width * 0.36), tl = find(0.001, 1, b.width * 0.36); // lamp centre ~0.31 W, outer edge ~0.38 W
    const trim = new THREE.MeshStandardMaterial({ color: 0x0d0d0f, roughness: 0.5, metalness: 0.3 });
    const chrome = new THREE.MeshStandardMaterial({ color: 0xd0d4da, metalness: 1, roughness: 0.18 });
    for (const side of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.22, 4, 12).rotateZ(Math.PI / 2), head);
      h.position.set(side * b.width * 0.31, hl.top - 0.07, hl.z + 0.01);
      const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.26, 4, 12).rotateZ(Math.PI / 2), this.brakeLights);
      t.position.set(side * b.width * 0.31, tl.top - 0.08, tl.z - 0.01);
      // mirror at the base of the A-pillar
      const zw = Math.max(...prof.glass.map((p) => p[0])) - 0.04, mw = loft.at(zw);
      const mirror = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10).scale(0.06, 0.045, 0.075), paint);
      mirror.position.set(side * (mw.hw * 0.9 + 0.05), mw.belt + 0.04, mw.z);
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.04), trim);
      stalk.position.set(side * (mw.hw * 0.9 + 0.01), mw.belt + 0.03, mw.z);
      // exhaust tip
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.12, 16, 1, true).rotateX(Math.PI / 2), chrome);
      ex.position.set(side * b.width * 0.24, 0.26, -b.length / 2 + 0.04);
      this.body.add(h, t, mirror, stalk, ex);
    }
    // grille in the nose
    const gr = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.42, 0.12, 0.05), trim);
    gr.position.set(0, Math.max(0.24, hl.top - 0.22), b.length / 2 - 0.06);
    this.body.add(gr);
    if (s.aero.wingRange[1] > 0) {
      const wing = new THREE.Group();
      const blade = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.9, 0.025, 0.28), dark);
      wing.add(blade);
      for (const side of [-1, 1]) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.14), dark);
        st.position.set(side * b.width * 0.28, -0.12, 0);
        this.body.add(st);
        st.position.y += b.height * (b.style === 'gt-mid' ? 0.75 : 0.7) + 0.12;
        st.position.z = -b.length * 0.44;
      }
      wing.position.set(0, b.height * (b.style === 'gt-mid' ? 0.75 : 0.7) + 0.22, -b.length * 0.44);
      this.body.add(wing);
      this.wing = wing;
    }

    // Wheels hang off the CoG frame at the suspension hardpoints.
    for (let i = 0; i < 4; i++) {
      const ax = i < 2 ? s.front : s.rear;
      const w = makeWheel(ax.tire.radius, ax.tire.width, i < 2);
      const steer = new THREE.Group();
      const side = phys.corners[i].side;
      w.group.rotation.y = side > 0 ? Math.PI : 0; // outboard face out on both sides
      steer.add(w.group);
      this.root.add(steer);
      this.wheels.push({ steer, spinner: w.spinner, side });
    }
    this.shellMats = [paint, glassMat];
    this.buildStruts();

    // Minimal cockpit (seat, dash, wheel) for the cockpit camera.
    const eye = this.eyeLocal();
    const dash = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.86, 0.12, 0.35), new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.8 }));
    dash.position.set(0, eye.y - 0.3, eye.z + 0.78);
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 16, 1, true, -Math.PI / 2, Math.PI), dash.material);
    hood.rotation.x = Math.PI / 2; // cluster binnacle over the gauges
    hood.position.set(eye.x, eye.y - 0.26, eye.z + 0.68);
    this.interior.add(hood);
    this.steeringWheel = new THREE.Group();
    const rimG = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 32), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.6 }));
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.02), rimG.material);
    this.steeringWheel.add(rimG, spoke);
    this.steeringWheel.position.set(eye.x, eye.y - 0.36, eye.z + 0.5);
    this.steeringWheel.rotation.x = -0.35;
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.9 });
    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.06), pillarMat);
      p.position.set(side * b.width * 0.42, eye.y + 0.02, eye.z + 0.62);
      p.rotation.x = -0.65;
      this.interior.add(p);
    }
    const roofIn = new THREE.Mesh(new THREE.BoxGeometry(b.width * 0.86, 0.04, 0.7), pillarMat);
    roofIn.position.set(0, eye.y + 0.3, eye.z - 0.1); // header rail ~0.25 m ahead of the eye
    for (const side of [-1, 1]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 1.6), paint);
      door.position.set(side * b.width * 0.45, eye.y - 0.4, eye.z - 0.1);
      this.interior.add(door);
    }
    this.interior.add(dash, this.steeringWheel, roofIn);
    this.interior.visible = false;
    this.tryLoadModel();
  }

  /** Coilovers + lower arms: the upper mount is fixed on the body, the lower one rides on the wheel,
   *  so ride height, camber and track show as the strut's length and angle; the spring's wire
   *  thickness follows the spring rate and the damper colour the bump damping (blue soft → red stiff). */
  private buildStruts() {
    const s = this.spec;
    const steel = new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.8, roughness: 0.4 });
    for (let i = 0; i < 4; i++) {
      const ax = i < 2 ? s.front : s.rear, track = i < 2 ? s.trackFront : s.trackRear;
      const ox = this.phys.corners[i].hp.x >= 0 ? 1 : -1, z = this.phys.corners[i].hp.z;
      const wc = ax.tire.radius - s.cgHeight; // wheel centre height at the design ride height
      const mat = new THREE.MeshStandardMaterial({ color: 0x4f7bd9, metalness: 0.5, roughness: 0.35 });
      const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 12).translate(0, 0.5, 0), mat);
      const spring = new THREE.Mesh(coil(0.05, 0.008), new THREE.MeshStandardMaterial({ color: 0xe8c547, metalness: 0.4, roughness: 0.4 }));
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1, 0.07).translate(0, 0.5, 0), steel);
      this.root.add(damper, spring, arm);
      this.struts.push({ damper, spring, arm, mat, key: '', upper: new THREE.Vector3(ox * (track / 2 - ax.tire.width / 2 - 0.2), wc + 0.38, z), armIn: new THREE.Vector3(ox * (track / 2 - ax.tire.width / 2 - 0.42), wc - 0.06, z) });
    }
  }

  /** See-through body (garage preview): shows the suspension. */
  setXray(on: boolean) {
    this.xray = on;
    for (const m of this.shellMats) { m.transparent = on; m.opacity = on ? 0.18 : 1; m.depthWrite = !on; m.needsUpdate = true; }
  }

  setCockpit(on: boolean) {
    for (const o of this.outer) o.visible = !on;
    for (const o of this.inner) o.visible = on;
  }

  /** Profile point (normalized z 0 = rear … 1 = front, y by height) in the CoG frame. */
  private at(zn: number, yn: number, x = 0) {
    const s = this.spec;
    const midZ = (s.wheelbase * (1 - s.frontWeight) - s.wheelbase * s.frontWeight) / 2;
    return new THREE.Vector3(x, yn * s.body.height - s.cgHeight, (zn - 0.5) * s.body.length + midZ);
  }

  /** Windscreen base (the cowl) from the placeholder profile. */
  private cowl() {
    const g = PROFILES[this.spec.body.style].glass;
    return g.reduce((a, p) => (p[0] > a[0] ? p : a));
  }

  /** Driver eye in the CoG frame (left-hand drive: driver on +X), ~22 cm over the cowl, behind the screen. */
  eyeLocal() {
    const [zn, yn] = this.cowl();
    const e = this.at(zn, yn, this.spec.body.width * 0.2);
    e.y += 0.22;
    e.z -= 0.95;
    return e;
  }

  hoodLocal() {
    const [zn, yn] = this.cowl();
    const e = this.at(zn + 0.02, yn);
    e.y += 0.16;
    return e;
  }

  bumperLocal() {
    const e = this.at(1, 0.3);
    e.z += 0.05;
    return e;
  }

  private async tryLoadModel() {
    const url = `./models/${this.spec.id}.glb`;
    try {
      let load = MODELS.get(url);
      if (!load) {
        load = fetch(url, { method: 'HEAD' }).then((head) => (head.ok && (head.headers.get('content-type') ?? '').match(/gltf|octet|model/) ? new GLTFLoader().loadAsync(url).then((g) => mergeStatic(g.scene)) : null));
        MODELS.set(url, load);
      }
      const src = await load;
      if (!src) return;
      const m = src.clone(true); // shares geometry and materials with other cars of this model
      m.updateMatrixWorld(true);
      // the engine bay sits under a closed bonnet: never visible, so don't draw it
      const bay = m.getObjectByName('EngineBay');
      if (bay) bay.visible = false;
      m.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true; mesh.receiveShadow = true;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat?.name === 'Paint') { mesh.material = mat.clone(); (mesh.material as THREE.MeshStandardMaterial).color.setHex(this.spec.body.color); }
        if (mat?.name === 'Brake') mesh.material = this.brakeLights; // lit by the brake pedal like the stock lamps
      });
      this.body.clear();
      this.shellMats = [];
      m.traverse((o) => { const mm = (o as THREE.Mesh).material as THREE.Material; if ((o as THREE.Mesh).isMesh && mm && mm !== this.brakeLights && !this.shellMats.includes(mm)) this.shellMats.push(mm); });
      if (this.xray) this.setXray(true); // the model can arrive after x-ray was switched on
      this.interior.visible = false;
      this.outer = this.inner = []; // a real model brings its own cockpit
      this.body.add(m);
      this.wing = m.getObjectByName('wing') ?? null;
      for (let i = 0; i < 4; i++) {
        const k = ['FL', 'FR', 'RL', 'RR'][i];
        const w = m.getObjectByName('wheel_' + k) ?? m.getObjectByName('Wheel_' + k);
        if (!w) continue;
        // re-pivot on the wheel centre (in the corner node's own frame — models may bake the
        // geometry in car space, or mirror the right side with a 180° turn about Y)
        w.matrixWorld.identity();
        const box = new THREE.Box3();
        for (const ch of w.children) box.expandByObject(ch, true);
        const c = box.getCenter(new THREE.Vector3());
        const spin = w.getObjectByName(`Wheel_${k}_Spin`) ?? w;
        for (const ch of w.children) if (ch !== spin) ch.position.sub(c);
        if (spin !== w) for (const ch of spin.children) ch.position.sub(c);
        this.wheels[i].spinner.parent!.visible = false;
        w.removeFromParent();
        this.wheels[i].steer.add(w);
        w.position.set(0, 0, 0);
        this.wheels[i].spinner = spin;
        // spin sign follows the wheel's axle direction (mirrored wheels turn the other way locally)
        this.wheels[i].side = new THREE.Vector3(1, 0, 0).applyQuaternion(w.quaternion).x < 0 ? 1 : -1;
      }
    } catch {
      /* no model: keep the placeholder */
    }
  }

  /** Copy interpolated physics state into the scene graph. */
  sync(alpha: number) {
    const p = this.phys;
    this.root.position.set(
      p.prevPos.x + (p.pos.x - p.prevPos.x) * alpha,
      p.prevPos.y + (p.pos.y - p.prevPos.y) * alpha,
      p.prevPos.z + (p.pos.z - p.prevPos.z) * alpha,
    );
    this.tmpQ.set(p.prevRot.x, p.prevRot.y, p.prevRot.z, p.prevRot.w);
    this.root.quaternion.set(p.rot.x, p.rot.y, p.rot.z, p.rot.w);
    this.root.quaternion.slerpQuaternions(this.tmpQ, this.root.quaternion.clone(), alpha);
    // x-ray: the body's lean on its springs drawn 2.5× (the real travel is a few cm), turned about
    // the centre of gravity; the struts' top mounts go with it (nose up = −x, left side up = −z)
    const ex = this.xray ? 1.5 : 0, E = this.lean.setFromEuler(this.leanE.set(-(p.m.leanP ?? 0) * ex, 0, -(p.m.leanR ?? 0) * ex));
    this.body.quaternion.copy(E);
    this.body.position.copy(this.bodyPos).applyQuaternion(E);
    for (let i = 0; i < 4; i++) {
      const c = p.corners[i], w = this.wheels[i];
      const ax = i < 2 ? this.spec.front : this.spec.rear;
      w.steer.position.set(c.hp.x, c.hp.y - (ax.travel - c.comp), c.hp.z);
      w.steer.rotation.set(0, c.steer, c.side * -c.camber);
      w.spinner.rotation.x = c.spin * (w.side > 0 ? -1 : 1);
      const st = this.struts[i];
      if (!st) continue;
      const ox = Math.sign(c.hp.x) || 1, tw = ax.tire.width;
      // lower mounts on the knuckle, inboard of the wheel (tilted with the camber)
      const lower = new THREE.Vector3(-ox * (tw / 2 + 0.06), 0.06, 0).applyEuler(w.steer.rotation).add(w.steer.position);
      const ball = new THREE.Vector3(-ox * (tw / 2 + 0.05), -0.1, 0).applyEuler(w.steer.rotation).add(w.steer.position);
      const up = this.tmpV.copy(st.upper).applyQuaternion(E), inb = this.tmpV2.copy(st.armIn).applyQuaternion(E);
      aim(st.damper, lower, up);
      aim(st.spring, lower, up, 0.62);
      aim(st.arm, ball, inb);
      const rate = p.setup.spring[c.axle], bump = p.setup.bump[c.axle];
      if (`${rate}/${bump}` !== st.key) {
        st.key = `${rate}/${bump}`;
        st.spring.geometry.dispose();
        st.spring.geometry = coil(0.05, 0.006 + 0.006 * Math.min(2, Math.max(0.4, rate / ax.spring)));
        const k = Math.min(1, Math.max(0, (bump / ax.bump - 0.5) / 1.5)); // 0.5× stock = blue … 2× = red
        st.mat.color.setRGB(0.3 + 0.6 * k, 0.48 - 0.25 * k, 0.85 - 0.6 * k);
      }
    }
    if (this.wing) this.wing.rotation.x = -(p.setup.wing * Math.PI) / 180;
    this.brakeLights.emissiveIntensity = p.tel.brake > 0.05 ? 3 : 0.4;
    this.steeringWheel.rotation.z = -p.input.steer * ((this.spec.steering.wheelLock * Math.PI) / 180);
  }
}
