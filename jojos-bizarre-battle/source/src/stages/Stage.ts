import * as THREE from 'three';
import { PropDef, PropType, StageDef } from '../data/stages';
import { outline, toon } from '../rendering/Materials';
import { Effects } from '../rendering/Effects';

/**
 * 아레나 생성 + 파괴 시스템.
 * 소품은 원기둥 충돌체(x, z, 반지름, 높이)를 가지고, 이동·카메라 충돌·히트 판정에 써요.
 * 파괴된 소품은 충돌체가 꺼져 전투를 방해하지 않고, 복원(restore)으로 되살릴 수 있어요.
 */
export interface Prop {
  def: PropDef; group: THREE.Group; radius: number; height: number; color: number;
  hp: number; maxHp: number; destroyed: boolean; destructible: boolean; bomb: boolean; pop: number;
  pos: THREE.Vector3;
}

const geoCache = new Map<string, THREE.BufferGeometry>();
const G = (key: string, make: () => THREE.BufferGeometry) => { let g = geoCache.get(key); if (!g) { g = make(); geoCache.set(key, g); } return g; };

function part(g: THREE.Group, geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0, line = true) {
  const m = new THREE.Mesh(geo, toon(color, { rim: 0.15, spec: 0.1 }));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  g.add(m);
  if (line) { const o = new THREE.Mesh(geo, outline(0.03)); o.position.copy(m.position); g.add(o); }
  return m;
}

/** 소품 모양 만들기. [반지름, 높이, 대표색] 을 돌려줘요. */
function buildProp(t: PropType, g: THREE.Group, pal: { a: number; b: number; c: number }): [number, number, number] {
  const box = (w: number, h: number, d: number) => G(`b${w}_${h}_${d}`, () => new THREE.BoxGeometry(w, h, d));
  const cyl = (r1: number, r2: number, h: number, s = 12) => G(`c${r1}_${r2}_${h}_${s}`, () => new THREE.CylinderGeometry(r1, r2, h, s));
  switch (t) {
    case 'pillar': part(g, cyl(0.7, 0.8, 6, 14), 0xd8c8a0, 0, 3); part(g, box(2, 0.5, 2), 0xc8b890, 0, 0.25); part(g, box(1.9, 0.4, 1.9), 0xc8b890, 0, 6.1); return [0.9, 6.3, 0xd8c8a0];
    case 'column': part(g, cyl(0.45, 0.5, 5, 12), 0xd0d0d8, 0, 2.5); part(g, box(1.2, 0.4, 1.2), 0xb0b0b8, 0, 0.2); part(g, box(1.2, 0.3, 1.2), 0xb0b0b8, 0, 5.1); return [0.65, 5.3, 0xd0d0d8];
    case 'obelisk': part(g, cyl(0.3, 0.9, 7, 4), 0xc0a070, 0, 3.5); part(g, G('ob', () => new THREE.ConeGeometry(0.3, 0.8, 4)), 0xffe08a, 0, 7.4); return [0.9, 7.8, 0xc0a070];
    case 'crate': part(g, box(1.2, 1.2, 1.2), 0xa0703a, 0, 0.6); part(g, box(1.25, 0.12, 1.25), 0x6a4a2a, 0, 1.15, 0, false); part(g, box(1.25, 0.12, 1.25), 0x6a4a2a, 0, 0.05, 0, false); return [0.8, 1.2, 0xa0703a];
    case 'barrel': part(g, cyl(0.45, 0.42, 1.1, 14), 0x8a5a30, 0, 0.55); part(g, cyl(0.47, 0.47, 0.08, 14), 0x333333, 0, 0.85, 0, false); part(g, cyl(0.47, 0.47, 0.08, 14), 0x333333, 0, 0.25, 0, false); return [0.5, 1.1, 0x8a5a30];
    case 'statue': part(g, box(1.4, 1.2, 1.4), 0x9a9aa8, 0, 0.6); part(g, cyl(0.3, 0.4, 1.4, 8), 0xb8b8c8, 0, 1.9); part(g, G('sh', () => new THREE.SphereGeometry(0.32, 12, 10)), 0xb8b8c8, 0, 2.85); part(g, box(1.2, 0.2, 0.3), 0xb8b8c8, 0, 2.3); return [0.9, 3.2, 0xb8b8c8];
    case 'lamp': part(g, cyl(0.08, 0.12, 4, 8), 0x2a2a30, 0, 2); part(g, box(0.5, 0.6, 0.5), 0xffe8a0, 0, 4.2); { const l = new THREE.PointLight(0xffd890, 6, 9, 2); l.position.set(0, 4, 0); g.add(l); } return [0.3, 4.5, 0x2a2a30];
    case 'candle': part(g, cyl(0.12, 0.15, 1.4, 8), 0x2a2a2a, 0, 0.7); part(g, G('fl', () => new THREE.SphereGeometry(0.12, 8, 6)), 0xffb040, 0, 1.55, 0, false); return [0.3, 1.6, 0x2a2a2a];
    case 'wall': part(g, box(9, 1.4, 0.6), 0x5a5a66, 0, 0.7); return [0.5, 1.4, 0x5a5a66];
    case 'house': part(g, box(6, 5, 5), 0xe8d8c8, 0, 2.5); part(g, G('roof', () => { const r = new THREE.ConeGeometry(4.6, 2.4, 4); r.rotateY(Math.PI / 4); return r; }), 0x8a3a3a, 0, 6.2); part(g, box(1.2, 2, 0.2), 0x6a4a3a, 0, 1, 2.55, false); return [3.6, 7.4, 0xe8d8c8];
    case 'tree': part(g, cyl(0.25, 0.35, 3, 8), 0x6a4a2a, 0, 1.5); part(g, G('tr', () => new THREE.IcosahedronGeometry(1.6, 0)), 0x5a9a4a, 0, 3.8); return [0.6, 5.2, 0x5a9a4a];
    case 'cactus': part(g, cyl(0.3, 0.35, 3, 10), 0x5a9a5a, 0, 1.5); part(g, cyl(0.2, 0.2, 1.2, 8), 0x5a9a5a, 0.55, 1.8); part(g, cyl(0.2, 0.2, 1, 8), 0x5a9a5a, -0.5, 2.2); return [0.6, 3, 0x5a9a5a];
    case 'rock': part(g, G('rk', () => new THREE.DodecahedronGeometry(1.2, 0)), 0x9a7a5a, 0, 0.7); return [1.2, 1.8, 0x9a7a5a];
    case 'fence': part(g, box(3, 0.15, 0.12), 0x8a6a4a, 0, 0.9); part(g, box(3, 0.15, 0.12), 0x8a6a4a, 0, 0.5); part(g, box(0.15, 1.2, 0.15), 0x6a4a2a, -1.4, 0.6); part(g, box(0.15, 1.2, 0.15), 0x6a4a2a, 1.4, 0.6); return [0.4, 1.2, 0x8a6a4a];
    case 'arch': part(g, box(1, 6, 1.2), 0xc8b08a, -2, 3); part(g, box(1, 6, 1.2), 0xc8b08a, 2, 3); part(g, box(5, 1, 1.4), 0xb89a7a, 0, 6.3); return [0.8, 6.8, 0xc8b08a];
    case 'tank': part(g, cyl(1.2, 1.2, 2.2, 16), 0x7a8a9a, 0, 3); for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) part(g, box(0.15, 2, 0.15), 0x4a4a4a, x, 1, z, false); return [1.3, 4.2, 0x7a8a9a];
    case 'chimney': part(g, box(1, 2.4, 1), 0x8a4a3a, 0, 1.2); return [0.7, 2.4, 0x8a4a3a];
    case 'car': part(g, box(2, 0.8, 4), 0x3a6aa0, 0, 0.7); part(g, box(1.8, 0.7, 2.2), 0xa0c0e0, 0, 1.4, -0.2); for (const [x, z] of [[-1, 1.3], [1, 1.3], [-1, -1.3], [1, -1.3]]) part(g, G('wh', () => { const w = new THREE.CylinderGeometry(0.35, 0.35, 0.25, 12); w.rotateZ(Math.PI / 2); return w; }), 0x1a1a1a, x, 0.35, z, false); return [1.6, 1.8, 0x3a6aa0];
    case 'bench': part(g, box(2, 0.12, 0.6), 0x8a5a30, 0, 0.5); part(g, box(2, 0.5, 0.1), 0x8a5a30, 0, 0.8, -0.28); return [0.8, 1, 0x8a5a30];
    case 'cart': part(g, box(1.8, 0.9, 2.6), 0x8a6040, 0, 0.9); for (const s of [1, -1]) part(g, G('cw', () => { const w = new THREE.TorusGeometry(0.5, 0.08, 6, 16); w.rotateY(Math.PI / 2); return w; }), 0x4a3020, s * 1, 0.5, 0, false); return [1.3, 1.6, 0x8a6040];
  }
  void pal;
  return [0.5, 1, 0x888888];
}

export class Stage {
  root = new THREE.Group();
  props: Prop[] = [];
  key!: THREE.DirectionalLight;
  constructor(public def: StageDef, scene: THREE.Scene, public fx: Effects) {
    scene.background = new THREE.Color(def.sky[0]);
    scene.fog = new THREE.FogExp2(def.fog, def.fogDensity);
    // 하늘 돔(그라데이션)
    const sky = new THREE.Mesh(new THREE.SphereGeometry(140, 24, 12), new THREE.ShaderMaterial({
      uniforms: { a: { value: new THREE.Color(def.sky[0]) }, b: { value: new THREE.Color(def.sky[1]) } },
      vertexShader: 'varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 a; uniform vec3 b; varying float vY; void main(){ gl_FragColor = vec4(mix(b, a, smoothstep(-0.05, 0.6, vY)), 1.0); }',
      side: THREE.BackSide, depthWrite: false, fog: false,
    }));
    this.root.add(sky);
    // 바닥: 동심원 무늬가 있는 캔버스 텍스처
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const x = c.getContext('2d')!;
    x.fillStyle = '#' + new THREE.Color(def.ground).lerp(new THREE.Color(0xffffff), 0.12).getHexString(); x.fillRect(0, 0, 512, 512);
    x.strokeStyle = '#' + new THREE.Color(def.groundLine).lerp(new THREE.Color(def.ground), 0.45).getHexString(); x.lineWidth = 1.2;
    for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(256, 256, 28 * i + 20, 0, Math.PI * 2); x.stroke(); }
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; x.beginPath(); x.moveTo(256 + Math.cos(a) * 40, 256 + Math.sin(a) * 40); x.lineTo(256 + Math.cos(a) * 256, 256 + Math.sin(a) * 256); x.stroke(); }
    for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`; x.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const ground = new THREE.Mesh(new THREE.CircleGeometry(def.radius * 3, 64), new THREE.MeshToonMaterial({ map: tex, color: 0xffffff }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(4, 4);
    this.root.add(ground);
    // 아레나 경계 표시(은은한 고리)
    const edge = new THREE.Mesh(new THREE.RingGeometry(def.radius - 0.15, def.radius + 0.15, 96), new THREE.MeshBasicMaterial({ color: def.rim, transparent: true, opacity: 0.35 }));
    edge.rotation.x = -Math.PI / 2; edge.position.y = 0.02; this.root.add(edge);

    // 조명: 키·필·림·환경광
    // 캐릭터가 가장 돋보이도록 조명은 스테이지 색을 은은하게만 섞어요.
    const W = new THREE.Color(0xffffff);
    this.root.add(new THREE.HemisphereLight(new THREE.Color(def.sky[1]).lerp(W, 0.65), new THREE.Color(def.ground).lerp(W, 0.3), def.ambient * 1.8));
    const key = new THREE.DirectionalLight(new THREE.Color(def.key).lerp(W, 0.55), def.keyIntensity * 1.1);
    key.position.set(12, 22, 10); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    const sc = key.shadow.camera; sc.left = sc.bottom = -26; sc.right = sc.top = 26; sc.near = 1; sc.far = 70;
    key.shadow.bias = -0.0008; key.shadow.normalBias = 0.03;
    this.root.add(key, key.target); this.key = key;
    const fill = new THREE.DirectionalLight(def.fill, 0.8); fill.position.set(-10, 6, -4); this.root.add(fill);
    const rim = new THREE.DirectionalLight(def.rim, 0.9); rim.position.set(-6, 8, -14); this.root.add(rim);

    for (const p of def.props) this.addProp(p);
    scene.add(this.root);
  }

  private addProp(d: PropDef) {
    const g = new THREE.Group();
    const [r, h, color] = buildProp(d.type, g, { a: 0, b: 0, c: 0 });
    const s = d.s ?? 1;
    g.scale.setScalar(s);
    g.position.set(d.x, 0, d.z);
    g.rotation.y = d.r ?? 0;
    this.root.add(g);
    // 벽처럼 긴 소품은 충돌체를 여러 개의 원으로 나눠요.
    const mk = (x: number, z: number, rr: number): Prop => ({ def: d, group: g, radius: rr * s, height: h * s, color, hp: 60 * s * (h > 3 ? 2 : 1), maxHp: 60 * s * (h > 3 ? 2 : 1), destroyed: false, destructible: !!d.d, bomb: false, pop: 0, pos: new THREE.Vector3(x, 0, z) });
    if (d.type === 'wall') {
      for (let i = -4; i <= 4; i += 1.6) this.props.push(mk(d.x + Math.cos(d.r ?? 0) * i * s, d.z - Math.sin(d.r ?? 0) * i * s, r));
    } else this.props.push(mk(d.x, d.z, r));
  }

  /** 소품에 피해. 파괴되면 true */
  hitProp(p: Prop, dmg: number, from?: THREE.Vector3): boolean {
    if (!p.destructible || p.destroyed) return false;
    p.hp -= dmg;
    p.group.position.x = p.pos.x + (Math.random() - 0.5) * 0.12;
    if (p.hp > 0) return false;
    this.destroy(p, from);
    return true;
  }
  destroy(p: Prop, from?: THREE.Vector3) {
    p.destroyed = true; p.group.visible = false;
    const c = p.pos.clone().setY(p.height * 0.4);
    const pw = from ? 4 : 7;
    this.fx.shatter(c, p.color, Math.min(16, 6 + p.height * 2), Math.min(0.5, 0.18 + p.radius * 0.15), pw);
    this.fx.ring(new THREE.Vector3(c.x, 0.1, c.z), 0xffffff, 3, 0.5);
  }
  restore(p: Prop) {
    if (!p.destroyed) return;
    p.destroyed = false; p.hp = p.maxHp; p.bomb = false; p.group.visible = true; p.pop = 0.001;
  }

  update(dt: number) {
    for (const p of this.props) {
      if (p.pop > 0) { p.pop = Math.min(1, p.pop + dt * 3); const s = (p.def.s ?? 1) * (0.6 + 0.4 * easeBack(p.pop)); p.group.scale.setScalar(s); if (p.pop >= 1) p.pop = 0; }
      if (!p.destroyed) p.group.position.x += (p.pos.x - p.group.position.x) * Math.min(1, dt * 20);
    }
  }

  /** 원기둥 충돌: 위치를 소품·경계 밖으로 밀어내요. */
  collide(pos: THREE.Vector3, r: number) {
    for (const p of this.props) {
      if (p.destroyed || pos.y > p.height) continue;
      const dx = pos.x - p.pos.x, dz = pos.z - p.pos.z, d = Math.hypot(dx, dz), m = p.radius + r;
      if (d < m && d > 1e-4) { pos.x = p.pos.x + (dx / d) * m; pos.z = p.pos.z + (dz / d) * m; }
    }
    const R = this.def.radius, d = Math.hypot(pos.x, pos.z);
    if (d > R - r) { pos.x *= (R - r) / d; pos.z *= (R - r) / d; }
  }

  /** 카메라용: 목표→카메라 선분이 소품을 지나면 거리를 줄여요. */
  rayClear(from: THREE.Vector3, to: THREE.Vector3): number {
    let best = 1;
    const dir = to.clone().sub(from);
    for (const p of this.props) {
      if (p.destroyed || p.height < 2) continue;
      // 수평면에서 원과 선분 교차
      const fx = from.x - p.pos.x, fz = from.z - p.pos.z;
      const a = dir.x * dir.x + dir.z * dir.z, b = 2 * (fx * dir.x + fz * dir.z), c = fx * fx + fz * fz - (p.radius + 0.3) ** 2;
      const disc = b * b - 4 * a * c;
      if (disc < 0 || a < 1e-6) continue;
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      if (t > 0 && t < best && from.y + dir.y * t < p.height) best = t;
    }
    return Math.max(0.25, best * 0.92);
  }

  dispose(scene: THREE.Scene) { scene.remove(this.root); }
}

const easeBack = (x: number) => 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2);
