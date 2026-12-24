import * as THREE from 'three';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { ghostMat } from './Materials';

/**
 * 전투 이펙트(모두 오브젝트 풀링).
 * - 파티클: 하나의 Points 버퍼(가산 혼합)
 * - 충격파 고리, 별 모양 히트 스파크, 빔
 * - 파편: 작은 상자 물리
 * - 잔상: SkeletonUtils 로 현재 포즈를 복제해 서서히 사라지게
 * - 만화 의성어 텍스트·속도선은 DOM 오버레이
 */
const MAXP = 2400;

export class Effects {
  group = new THREE.Group();
  private pos = new Float32Array(MAXP * 3);
  private col = new Float32Array(MAXP * 3);
  private size = new Float32Array(MAXP);
  private vel = new Float32Array(MAXP * 3);
  private life = new Float32Array(MAXP);
  private maxLife = new Float32Array(MAXP);
  private grav = new Float32Array(MAXP);
  private baseSize = new Float32Array(MAXP);
  private pi = 0;
  private points: THREE.Points;
  private rings: { m: THREE.Mesh; t: number; dur: number; scale: number; on: boolean }[] = [];
  private sparks: { m: THREE.Mesh; t: number; dur: number; on: boolean; s: number }[] = [];
  private debris: { m: THREE.Mesh; v: THREE.Vector3; av: THREE.Vector3; t: number; on: boolean; home?: THREE.Vector3; back?: number }[] = [];
  private ghosts: { o: THREE.Object3D; t: number; mat: THREE.MeshBasicMaterial }[] = [];
  private beams: { m: THREE.Mesh; t: number; dur: number; on: boolean }[] = [];
  quality = 1;
  overlay: HTMLElement;

  constructor(overlay: HTMLElement) {
    this.overlay = overlay;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    const m = new THREE.ShaderMaterial({
      vertexShader: `attribute float size; varying vec3 vC; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * (300.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec3 vC; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard; float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (0.6 + a), a); }`,
      vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    this.points = new THREE.Points(g, m);
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
    this.group.add(this.points);

    const ringGeo = new THREE.RingGeometry(0.85, 1, 48);
    for (let i = 0; i < 24; i++) {
      const rm = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      rm.visible = false; rm.renderOrder = 21; this.group.add(rm);
      this.rings.push({ m: rm, t: 0, dur: 0.4, scale: 1, on: false });
    }
    // 만화풍 별 모양 스파크
    const star = new THREE.Shape();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 0.22 : 1; i ? star.lineTo(Math.cos(a) * r, Math.sin(a) * r) : star.moveTo(r, 0); }
    const starGeo = new THREE.ShapeGeometry(star);
    for (let i = 0; i < 20; i++) {
      const sm = new THREE.Mesh(starGeo, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      sm.visible = false; sm.renderOrder = 22; this.group.add(sm);
      this.sparks.push({ m: sm, t: 0, dur: 0.18, on: false, s: 1 });
    }
    const dg = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 90; i++) {
      const dm = new THREE.Mesh(dg, new THREE.MeshToonMaterial({ color: 0x888888 }));
      dm.visible = false; dm.castShadow = true; this.group.add(dm);
      this.debris.push({ m: dm, v: new THREE.Vector3(), av: new THREE.Vector3(), t: 0, on: false });
    }
    const bg = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true); bg.rotateX(Math.PI / 2); bg.translate(0, 0, 0.5);
    for (let i = 0; i < 6; i++) {
      const bm = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      bm.visible = false; bm.renderOrder = 21; this.group.add(bm);
      this.beams.push({ m: bm, t: 0, dur: 0.3, on: false });
    }
  }

  burst(p: THREE.Vector3, color: number, n = 20, speed = 6, size = 0.25, life = 0.5, grav = -6) {
    n = Math.ceil(n * this.quality);
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) {
      const k = this.pi = (this.pi + 1) % MAXP;
      const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize().multiplyScalar(speed * (0.3 + Math.random()));
      this.pos.set([p.x, p.y, p.z], k * 3); this.vel.set([v.x, v.y, v.z], k * 3);
      this.col.set([c.r, c.g, c.b], k * 3);
      this.life[k] = this.maxLife[k] = life * (0.6 + Math.random() * 0.6);
      this.baseSize[k] = size * (0.5 + Math.random()); this.grav[k] = grav;
    }
  }
  /** 위로 피어오르는 오라(스탠드 소환·호흡 충전) */
  aura(p: THREE.Vector3, color: number, n = 6, radius = 0.6) {
    const c = new THREE.Color(color);
    for (let i = 0; i < Math.ceil(n * this.quality); i++) {
      const k = this.pi = (this.pi + 1) % MAXP;
      const a = Math.random() * Math.PI * 2, r = radius * Math.sqrt(Math.random());
      this.pos.set([p.x + Math.cos(a) * r, p.y + Math.random() * 0.3, p.z + Math.sin(a) * r], k * 3);
      this.vel.set([0, 1.5 + Math.random() * 2, 0], k * 3);
      this.col.set([c.r, c.g, c.b], k * 3);
      this.life[k] = this.maxLife[k] = 0.7 + Math.random() * 0.5;
      this.baseSize[k] = 0.18 + Math.random() * 0.2; this.grav[k] = 0;
    }
  }
  ring(p: THREE.Vector3, color: number, scale = 3, dur = 0.4, flat = true, normal?: THREE.Vector3) {
    const r = this.rings.find((x) => !x.on) ?? this.rings[0];
    r.on = true; r.t = 0; r.dur = dur; r.scale = scale;
    r.m.visible = true; r.m.position.copy(p);
    (r.m.material as THREE.MeshBasicMaterial).color.set(color);
    if (flat) r.m.rotation.set(-Math.PI / 2, 0, 0);
    else if (normal) r.m.lookAt(p.clone().add(normal));
  }
  spark(p: THREE.Vector3, color: number, s = 1, cam?: THREE.Camera) {
    const k = this.sparks.find((x) => !x.on) ?? this.sparks[0];
    k.on = true; k.t = 0; k.s = s; k.dur = 0.12 + s * 0.05;
    k.m.visible = true; k.m.position.copy(p);
    if (cam) k.m.quaternion.copy(cam.quaternion);
    k.m.rotation.z += Math.random() * Math.PI;
    (k.m.material as THREE.MeshBasicMaterial).color.set(color);
  }
  beam(from: THREE.Vector3, to: THREE.Vector3, color: number, width = 0.15, dur = 0.25) {
    const b = this.beams.find((x) => !x.on) ?? this.beams[0];
    b.on = true; b.t = 0; b.dur = dur;
    b.m.visible = true; b.m.position.copy(from); b.m.lookAt(to);
    b.m.scale.set(width, width, from.distanceTo(to));
    (b.m.material as THREE.MeshBasicMaterial).color.set(color);
  }
  /** 파편 발사. home 을 주면 복원 능력으로 되돌릴 수 있게 원래 위치를 기억해요. */
  shatter(p: THREE.Vector3, color: number, n = 10, size = 0.25, power = 6): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (let i = 0; i < Math.ceil(n * Math.max(0.5, this.quality)); i++) {
      const d = this.debris.find((x) => !x.on); if (!d) break;
      d.on = true; d.t = 0; d.back = undefined;
      d.home = new THREE.Vector3(p.x + (Math.random() - 0.5) * size * 3, p.y + Math.random() * size * 3, p.z + (Math.random() - 0.5) * size * 3);
      d.m.position.copy(d.home); d.m.visible = true;
      d.m.scale.set(size * (0.4 + Math.random()), size * (0.4 + Math.random()), size * (0.4 + Math.random()));
      (d.m.material as THREE.MeshToonMaterial).color.set(color);
      d.v.set((Math.random() - 0.5) * power, Math.random() * power, (Math.random() - 0.5) * power);
      d.av.set(Math.random() * 10, Math.random() * 10, Math.random() * 10);
      out.push(d.m);
    }
    this.burst(p, 0xbbaa99, 14, 3, 0.5, 0.9, 1); // 먼지
    return out;
  }
  /** 복원: 흩어진 파편을 원래 자리로 되돌려요. 돌아가는 중인 파편 위치 목록을 돌려줘요. */
  recall(center: THREE.Vector3, radius: number): THREE.Mesh[] {
    const got: THREE.Mesh[] = [];
    for (const d of this.debris) if (d.on && d.home && d.home.distanceTo(center) < radius) { d.back = 0; got.push(d.m); }
    return got;
  }
  ghost(src: THREE.Object3D, color: number) {
    if (this.ghosts.length > 10 || this.quality < 0.5) return;
    const o = skClone(src);
    const mat = ghostMat(color);
    o.traverse((c) => { const m = c as THREE.Mesh; if (m.isMesh) { m.material = mat; m.castShadow = false; } });
    o.position.copy(src.getWorldPosition(new THREE.Vector3()));
    o.quaternion.copy(src.getWorldQuaternion(new THREE.Quaternion()));
    this.group.add(o);
    this.ghosts.push({ o, t: 0.35, mat });
  }

  /** 만화 의성어 텍스트(화면 좌표) */
  word(text: string, x: number, y: number, color = '#fff', size = 1) {
    const el = document.createElement('div');
    el.className = 'fx-word';
    el.textContent = text;
    el.style.left = x + 'px'; el.style.top = y + 'px';
    el.style.color = color; el.style.fontSize = 28 * size + 'px';
    el.style.setProperty('--rot', (Math.random() * 24 - 12).toFixed(0) + 'deg');
    this.overlay.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
  speedLines(dur = 300, color = 'rgba(255,255,255,.85)') {
    const el = document.createElement('div');
    el.className = 'fx-speed';
    el.style.setProperty('--c', color);
    this.overlay.appendChild(el);
    setTimeout(() => el.remove(), dur);
  }
  flash(color = '#fff', dur = 120, invert = false) {
    const el = document.createElement('div');
    el.className = 'fx-flash' + (invert ? ' invert' : '');
    el.style.background = color;
    el.style.animationDuration = dur + 'ms';
    this.overlay.appendChild(el);
    setTimeout(() => el.remove(), dur);
  }

  update(dt: number, cam: THREE.Camera) {
    for (let k = 0; k < MAXP; k++) {
      if (this.life[k] <= 0) { this.size[k] = 0; continue; }
      this.life[k] -= dt;
      const i = k * 3;
      this.vel[i + 1] += this.grav[k] * dt;
      this.pos[i] += this.vel[i] * dt; this.pos[i + 1] += this.vel[i + 1] * dt; this.pos[i + 2] += this.vel[i + 2] * dt;
      this.vel[i] *= 0.97; this.vel[i + 2] *= 0.97;
      this.size[k] = this.baseSize[k] * Math.max(0, this.life[k] / this.maxLife[k]);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = g.attributes.size.needsUpdate = true;
    for (const r of this.rings) if (r.on) {
      r.t += dt; const u = r.t / r.dur;
      if (u >= 1) { r.on = false; r.m.visible = false; continue; }
      const s = r.scale * (0.2 + Math.pow(u, 0.5));
      r.m.scale.set(s, s, s);
      (r.m.material as THREE.MeshBasicMaterial).opacity = 1 - u;
    }
    for (const k of this.sparks) if (k.on) {
      k.t += dt; const u = k.t / k.dur;
      if (u >= 1) { k.on = false; k.m.visible = false; continue; }
      k.m.quaternion.copy(cam.quaternion);
      const s = k.s * 0.5 * (0.4 + u * 1.2);
      k.m.scale.set(s, s, s);
      (k.m.material as THREE.MeshBasicMaterial).opacity = 1 - u * u;
    }
    for (const b of this.beams) if (b.on) {
      b.t += dt; const u = b.t / b.dur;
      if (u >= 1) { b.on = false; b.m.visible = false; continue; }
      (b.m.material as THREE.MeshBasicMaterial).opacity = 1 - u;
    }
    for (const d of this.debris) if (d.on) {
      d.t += dt;
      if (d.back !== undefined && d.home) {
        d.back += dt * 2.2;
        d.m.position.lerp(d.home, Math.min(1, d.back * 0.35 + 0.05));
        d.m.rotation.x *= 0.9; d.m.rotation.y *= 0.9;
        if (d.back > 1.2) { d.on = false; d.m.visible = false; }
        continue;
      }
      if (d.m.position.y > d.m.scale.y * 0.5) {
        d.v.y -= 18 * dt;
        d.m.position.addScaledVector(d.v, dt);
        d.m.rotation.x += d.av.x * dt; d.m.rotation.y += d.av.y * dt;
      } else { d.m.position.y = d.m.scale.y * 0.5; d.v.multiplyScalar(0.5); d.v.y = Math.abs(d.v.y) * 0.3; }
      if (d.t > 12) { d.on = false; d.m.visible = false; }
    }
    for (let i = this.ghosts.length - 1; i >= 0; i--) {
      const g2 = this.ghosts[i];
      g2.t -= dt; g2.mat.opacity = Math.max(0, g2.t) * 1.1;
      if (g2.t <= 0) { this.group.remove(g2.o); g2.mat.dispose(); this.ghosts.splice(i, 1); }
    }
  }

  clear() {
    this.life.fill(0);
    for (const r of this.rings) { r.on = false; r.m.visible = false; }
    for (const d of this.debris) { d.on = false; d.m.visible = false; }
    for (const g of this.ghosts) this.group.remove(g.o);
    this.ghosts.length = 0;
    this.overlay.innerHTML = '';
  }
}
