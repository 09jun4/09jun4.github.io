// 파편, 핏방울, 핏자국, 먼지, 떨어진 팔다리. 모두 정해진 개수를 돌려 쓴다.
import * as T from 'three';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), R = (a = 1) => (Math.random() * 2 - 1) * a;
const m4 = new T.Matrix4(), q = new T.Quaternion(), s3 = V(), col = new T.Color(), UP = V(0, 1, 0), tmp = V();

function canvas(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
export const splatter = (g, x, y, r, color = '#4d0608') => { g.fillStyle = color; const n = 26; g.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * 6.283, d = r * (0.45 + Math.random() * 0.35); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.fill();
  for (let i = 0; i < 26; i++) { const a = Math.random() * 6.283, d = r * (0.5 + Math.random() * 0.5), k = r * 0.13 * Math.random() ** 2 + 0.6; g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, k * 2, k, a, 0, 6.283); g.fill(); } };

export class Fx {
  constructor(scene, { chunks = 420, drops = 700, decals = 160, puffs = 90 } = {}) {
    this.scene = scene; this.blood = true; this.parts = []; this.emitters = []; this.debris = []; this.few = drops < 300;
    const inst = (g, m, n) => { const o = new T.InstancedMesh(g, m, n); o.frustumCulled = false; o.count = n; for (let i = 0; i < n; i++) { o.setMatrixAt(i, m4.makeScale(0, 0, 0)); o.setColorAt(i, col.set(0xffffff)); } scene.add(o); return o; };
    const shard = new T.TetrahedronGeometry(1, 0); shard.scale(1, 0.55, 0.7);
    this.chunk = inst(shard, new T.MeshStandardMaterial({ roughness: 0.7, flatShading: true, transparent: true }), chunks); this.chunk.castShadow = true; this.chunk.renderOrder = 3;
    this.drop = inst(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({ roughness: 0.18, metalness: 0.05, transparent: true }), drops); this.drop.renderOrder = 3;
    this.c = Array.from({ length: chunks }, () => ({ life: 0 })); this.d = Array.from({ length: drops }, () => ({ life: 0 })); this.ci = this.di = this.si = this.pi = 0;
    const tex = new T.CanvasTexture(canvas(128, 128, g => splatter(g, 64, 64, 60, '#fff'))); tex.colorSpace = T.SRGBColorSpace;
    this.decal = inst(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.25, polygonOffset: true, polygonOffsetFactor: -2 }), decals); this.decal.receiveShadow = true; this.decal.renderOrder = 1;
    this.grow = [];
    const pt = new T.CanvasTexture(canvas(64, 64, g => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,.85)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }));
    this.puff = Array.from({ length: puffs }, () => { const p = new T.Sprite(new T.SpriteMaterial({ map: pt, transparent: true, depthWrite: false, opacity: 0 })); p.visible = false; scene.add(p); return p; });
  }
  shard(p, v, size, color, long = 1, life = 9) { const c = this.c[this.ci]; Object.assign(c, { p: p.clone(), v, s: V(size * long, size, size), r: V(R(14), R(14), R(14)), e: new T.Euler(R(3), R(3), R(3)), life, rest: false }); this.chunk.setColorAt(this.ci, col.set(color).multiplyScalar(0.8 + Math.random() * 0.35)); this.chunk.instanceColor.needsUpdate = true; this.ci = (this.ci + 1) % this.c.length; }
  drip(p, v, size) { const c = this.d[this.di]; Object.assign(c, { p: p.clone(), v, size, life: 4 }); this.drop.setColorAt(this.di, col.set(this.blood ? 0x8a0c10 : 0xbcae94).multiplyScalar(0.7 + Math.random() * 0.6)); this.drop.instanceColor.needsUpdate = true; this.di = (this.di + 1) % this.d.length; }
  smoke(p, v, size, color, life = 1, op = 0.5) { const s = this.puff[this.pi++ % this.puff.length]; s.position.copy(p); s.scale.setScalar(size); s.material.color.set(color); s.userData = { v, life, max: life, op, size }; s.visible = true; }
  stain(p, size, spread = 0) { const i = this.si++ % this.decal.count; m4.compose(tmp.set(p.x, 0.012 + (i % 40) * 0.0004, p.z), q.setFromAxisAngle(UP, Math.random() * 6.28), s3.setScalar(spread ? 0.01 : size)); this.decal.setMatrixAt(i, m4); this.decal.setColorAt(i, col.set(this.blood ? 0x3f0406 : 0xa39678)); this.decal.instanceMatrix.needsUpdate = this.decal.instanceColor.needsUpdate = true; if (spread) this.grow.push({ i, p: p.clone(), a: 0, size, t: spread, r: Math.random() * 6.28 }); }

  /// 부드러운 것과 단단한 것이 함께 튀는 피격 분출
  burst(p, dir, n, power, size = 0.006) { for (let i = 0; i < n; i++) { const k = Math.random() ** 1.6; this.drip(p.clone().add(V(R(0.02), R(0.02), R(0.02))), dir.clone().multiplyScalar(power * (0.25 + k)).add(V(R(0.9), R(0.9) + 0.4, R(0.9)).multiplyScalar(power * 0.28)), size * (0.5 + Math.random() * 1.3)); } if (this.blood) for (let i = 0; i < 4; i++) this.smoke(p, dir.clone().multiplyScalar(power * 0.2 * i).add(V(R(0.2), R(0.2), R(0.2))), 0.12, 0x5a0a0c, 0.7, 0.45); }
  bits(points, color, dir, power, size, max = 40) { const step = Math.max(1, points.length / max); for (let i = 0; i < points.length; i += step) this.shard(points[i | 0], dir.clone().multiplyScalar(power * (0.2 + Math.random())).add(V(R(1), R(1) + 0.3, R(1)).multiplyScalar(power * 0.35)), size * (0.5 + Math.random()), color, 1.6); }
  /// 상처에서 심장 박동에 맞춰 뿜는 피. get()은 지금 상처 위치.
  spurt(get, dir, secs, power) { this.emitters.push({ get, dir, t: 0, secs, power, acc: 0 }); }

  /// 잘린 팔다리. 네 점짜리 강체 흉내로 구르고 멈춘다.
  throwPart(mesh, vel, spin) { this.scene.add(mesh); const b = new T.Box3(); mesh.children[0].geometry.computeBoundingBox(); b.copy(mesh.children[0].geometry.boundingBox); const pts = []; for (let i = 0; i < 8; i++) pts.push(V(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).multiplyScalar(0.86)); const z = b.getSize(V()); this.parts.push({ mesh, v: vel, w: spin, pts, r2: z.lengthSq() / 12 + 0.002, drip: 1.6 }); }
  /// 몸에서 떼어 낸 삼각형들을 진짜 조각으로 나눠 날린다.
  /// 뼈: 가까운 것끼리 묶인 덩어리가 돌면서 퍼진다. 장기(swell): 물풍선처럼 부풀어 출렁이다가 맞은 곳부터 찢어지며 터진다.
  fracture(m, dir, { n, power, swell = 0 }) {
    const N = m.pos.length / 9; if (!N) return; const C = Array.from({ length: N }, (_, i) => V((m.pos[i * 9] + m.pos[i * 9 + 3] + m.pos[i * 9 + 6]) / 3, (m.pos[i * 9 + 1] + m.pos[i * 9 + 4] + m.pos[i * 9 + 7]) / 3, (m.pos[i * 9 + 2] + m.pos[i * 9 + 5] + m.pos[i * 9 + 8]) / 3));
    const seeds = Array.from({ length: Math.min(n, N) }, () => C[Math.random() * N | 0]), own = C.map(c => { let b = 0, d = 9; seeds.forEach((s, i) => { const e = s.distanceToSquared(c); if (e < d) { d = e; b = i; } }); return b; }), mid = C.reduce((a, c) => a.add(c), V()).divideScalar(N), line = new T.Line3(m.a, m.b);
    const ch = seeds.map((_, k) => { const c = V(); let q0 = 0; own.forEach((o, i) => { if (o === k) { c.add(C[i]); q0++; } }); if (q0) c.divideScalar(q0); const ax = line.closestPointToPoint(c, false, V()), out = c.clone().sub(ax), near = out.length(); out.lerp(c.clone().sub(mid), swell ? 0.6 : 0.25).normalize();
      return { c, p: c.clone(), q: new T.Quaternion(), w: V(R(16), R(16), R(16)).multiplyScalar(swell ? 0.5 : 1), v: out.multiplyScalar(power * (0.5 + Math.random() * 0.6)).addScaledVector(dir, power * (swell ? 0.35 : 0.55 + Math.random() * 0.6)).add(V(R(0.3), R(0.3) + 0.25, R(0.3)).multiplyScalar(power * 0.5)), at: swell ? swell + c.distanceTo(m.a) * 1.3 : near * 0.4, s: 1, rest: false }; });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(m.pos), 3).setUsage(T.DynamicDrawUsage)); g.setAttribute('color', new T.Float32BufferAttribute(m.col, 3));
    const mesh = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide, roughness: swell ? 0.16 : 0.6, transparent: true })); if (!this.blood && swell) mesh.material.color.set(0xd8cdb8); mesh.frustumCulled = false; mesh.castShadow = !this.few; mesh.renderOrder = 3; this.scene.add(mesh);
    this.debris.push({ mesh, base: Float32Array.from(m.pos), own, ch, swell, t: 0, mid, line, dir, popped: !swell, power, color: m.color, size: Math.cbrt(N) }); while (this.debris.length > 22) this.#drop(this.debris.shift());
  }
  #drop(d) { this.scene.remove(d.mesh); d.mesh.geometry.dispose(); d.mesh.material.dispose(); }
  /// real: 연출 시간(부풀고 찢어지는 속도), dt: 물리 시간(날아가는 속도)
  #tickDebris(d, dt, real) {
    if (d.done) return; d.t += real; const a = d.mesh.geometry.attributes.position, A = a.array, B = d.base, v = V(), ax = V(), sw = d.swell; let live = false;
    const grow = sw ? Math.min(1, d.t / sw) : 0, amp = sw ? 0.55 * grow * grow * (3 - 2 * grow) : 0;
    d.ch.forEach(c => { if (d.t < c.at) { live = true; return; } if (c.rest) return; live = true; c.v.y -= 9.8 * dt; c.v.multiplyScalar(1 - 0.5 * dt); c.p.addScaledVector(c.v, dt); const w = c.w.length(); c.q.premultiply(q.setFromAxisAngle(tmp.copy(c.w).divideScalar(w || 1), w * dt)); if (sw) c.s = Math.max(0.3, c.s - real * 0.9); if (c.p.y < 0.012) { c.p.y = 0.012; c.v.multiplyScalar(0.4); c.v.y = Math.abs(c.v.y) * 0.5; c.w.multiplyScalar(0.4); if (c.v.length() < 0.12) c.rest = true; } });
    for (let i = 0; i < d.own.length; i++) { const c = d.ch[d.own[i]], fly = d.t >= c.at; for (let k = 0; k < 3; k++) { const j = i * 9 + k * 3; v.set(B[j], B[j + 1], B[j + 2]);
      if (sw) { d.line.closestPointToPoint(v, true, ax); const r = v.distanceTo(ax), wob = Math.sin(r * 130 - d.t * 34 + v.y * 60) * 0.09 * grow; v.lerp(ax, -(amp * Math.exp(-r * 9) + wob * (fly ? 0.4 : 1))); }
      if (fly) v.sub(c.c).multiplyScalar(c.s).applyQuaternion(c.q).add(c.p); A[j] = v.x; A[j + 1] = v.y; A[j + 2] = v.z; } } a.needsUpdate = true;
    if (sw && !d.popped && d.t >= sw) { d.popped = true; d.onpop?.(); const N = d.own.length, n = this.few ? 60 : 170; for (let i = 0; i < n; i++) { const j = (Math.random() * N | 0) * 9, p = V(A[j], A[j + 1], A[j + 2]).lerp(d.mid, Math.random() * 0.7), o = p.clone().sub(d.mid).normalize(), big = Math.random() ** 3; this.drip(p, o.multiplyScalar(d.power * (0.5 + Math.random() * 1.1)).addScaledVector(d.dir, d.power * 0.4 * Math.random()).add(V(R(0.4), R(0.4) + 0.3, R(0.4))), 0.0022 + big * 0.0062); } if (this.blood) for (let i = 0; i < 5; i++) this.smoke(d.mid, V(R(0.5), R(0.5), R(0.5)).addScaledVector(d.dir, 0.5), 0.1, 0x7a1014, 0.8, 0.4); }
    if (!live) d.done = true;
  }
  clearParts() { this.debris?.forEach(d => this.#drop(d)); this.debris = []; this.parts.forEach(p => { this.scene.remove(p.mesh); p.mesh.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); }); this.parts = []; this.emitters = []; }
  wipe() { this.clearParts(); this.grow = []; for (const [l, m] of [[this.c, this.chunk], [this.d, this.drop]]) l.forEach((c, i) => { c.life = 0; m.setMatrixAt(i, m4.makeScale(0, 0, 0)); }); for (let i = 0; i < this.decal.count; i++) this.decal.setMatrixAt(i, m4.makeScale(0, 0, 0)); this.chunk.instanceMatrix.needsUpdate = this.drop.instanceMatrix.needsUpdate = this.decal.instanceMatrix.needsUpdate = true; }

  tick(dt, real = dt) {
    if (!dt) return; for (const d of this.debris) this.#tickDebris(d, dt, real);
    this.c.forEach((c, i) => { if (c.life <= 0 || c.rest) return; c.life -= dt; c.v.y -= 9.8 * dt; c.p.addScaledVector(c.v, dt); if (c.p.y < c.s.y * 0.5) { c.p.y = c.s.y * 0.5; c.v.y *= -0.28; c.v.x *= 0.55; c.v.z *= 0.55; c.r.multiplyScalar(0.45); if (c.v.lengthSq() < 0.02) c.rest = true; } c.e.x += c.r.x * dt; c.e.y += c.r.y * dt; c.e.z += c.r.z * dt; this.chunk.setMatrixAt(i, m4.compose(c.p, q.setFromEuler(c.e), c.s)); }); this.chunk.instanceMatrix.needsUpdate = true;
    this.d.forEach((c, i) => { if (c.life <= 0) return; c.life -= dt; c.v.y -= 9.8 * dt; c.p.addScaledVector(c.v, dt); const sp = c.v.length();
      if (c.p.y < 0.01) { c.life = 0; if (Math.random() < 0.45) this.stain(c.p, c.size * (7 + Math.random() * 16)); }
      if (c.life <= 0) { this.drop.setMatrixAt(i, m4.makeScale(0, 0, 0)); return; }
      this.drop.setMatrixAt(i, m4.compose(c.p, q.setFromUnitVectors(UP, tmp.copy(c.v).divideScalar(sp || 1)), s3.set(c.size * 0.8, c.size * (1 + Math.min(3, sp * 0.45)), c.size * 0.8))); }); this.drop.instanceMatrix.needsUpdate = true;
    for (const p of this.puff) { if (!p.visible) continue; const u = p.userData; u.life -= dt; if (u.life <= 0) { p.visible = false; continue; } const k = 1 - u.life / u.max; p.position.addScaledVector(u.v, dt); u.v.multiplyScalar(1 - 1.8 * dt); p.scale.setScalar(u.size * (1 + k * 3.2)); p.material.opacity = u.op * (1 - k) ** 1.4; }
    this.grow = this.grow.filter(g => { g.a = Math.min(1, g.a + dt / g.t); this.decal.setMatrixAt(g.i, m4.compose(tmp.set(g.p.x, 0.013 + (g.i % 40) * 0.0004, g.p.z), q.setFromAxisAngle(UP, g.r), s3.setScalar(g.size * Math.sqrt(g.a)))); this.decal.instanceMatrix.needsUpdate = true; return g.a < 1; });
    this.emitters = this.emitters.filter(e => { e.t += dt; const beat = Math.max(0.12, Math.sin(e.t * 7.5)) * (1 - e.t / e.secs); e.acc += dt * 90 * beat; while (e.acc > 1) { e.acc--; const d = e.dir(); this.drip(e.get(), d.multiplyScalar(e.power * beat * (0.6 + Math.random() * 0.5)).add(V(R(0.16), R(0.16), R(0.16))), 0.0035 + Math.random() * 0.005); } return e.t < e.secs; });
    for (const b of this.parts) { if (b.rest) continue; const n = Math.ceil(dt * 120); for (let k = 0; k < n; k++) this.#rigid(b, dt / n); if (b.drip > 0) { b.drip -= dt; if (Math.random() < dt * 40) this.drip(b.mesh.position, b.v.clone().multiplyScalar(0.3).add(V(R(0.3), R(0.3), R(0.3))), 0.005); } }
  }
  #rigid(b, h) {
    const m = b.mesh; b.v.y -= 9.8 * h; m.position.addScaledVector(b.v, h); const w = b.w.length(); if (w > 1e-4) m.quaternion.premultiply(q.setFromAxisAngle(tmp.copy(b.w).divideScalar(w), w * h)).normalize();
    let low = 0; const cs = [];
    for (const p of b.pts) { const r = p.clone().applyQuaternion(m.quaternion), y = r.y + m.position.y; if (y < 0) { low = Math.min(low, y); cs.push(r); } }
    for (const r of cs) { const vp = b.w.clone().cross(r).add(b.v); if (vp.y < 0) { const inv = 1 + (r.x * r.x + r.z * r.z) / b.r2, j = -vp.y * 1.2 / inv / cs.length ** 0.5, f = tmp.set(-vp.x, 0, -vp.z).clampLength(0, j * 0.7); f.y = j; b.v.add(f); b.w.add(r.clone().cross(f).divideScalar(b.r2)); } }
    m.position.y -= low; if (cs.length) { b.w.multiplyScalar(1 - 3 * h); b.v.multiplyScalar(1 - 2 * h); if (b.v.length() + b.w.length() * 0.1 < 0.06 && cs.length > 2) b.rest = true; }
  }
}
export { canvas };
