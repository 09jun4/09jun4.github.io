// 킬캠: 발사 → 비행 → 나무벽 관통 → 투시 슬로모션 → 결과. 두 기기가 같은 판정 결과(outcome)로 각자 재생한다.
import * as T from 'three';
import { play, buzz, muffle } from './sfx.js';
import { WALL, HIDE_Z } from './rules.js';
import { Blast } from './blast.js';
const A = 0.55, B = 1.6, C = 2.15, K = 2.75;     // 발사 연출의 장면이 바뀌는 때(초): 숨 고르기 | 폭발·회전 | 탄피 | 돌진
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), ease = t => t * t * (3 - 2 * t), clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t)), UP = V(0, 1, 0);

function bulletMesh() {
  const pts = [[0, -0.017], [0.0052, -0.017], [0.0058, -0.014], [0.0058, 0.002], [0.0046, 0.01], [0.0024, 0.0165], [0, 0.0185]].map(([x, y]) => new T.Vector2(x, y));
  const m = new T.Mesh(new T.LatheGeometry(pts, 18).rotateX(Math.PI / 2), new T.MeshStandardMaterial({ color: 0xd08a4e, metalness: 0.65, roughness: 0.28, emissive: 0x3a1c08, transparent: true })); m.renderOrder = 4; m.scale.setScalar(1.7);
  const trail = new T.Mesh(new T.CylinderGeometry(0.0008, 0.0062, 1, 10, 1, true).rotateX(-Math.PI / 2).translate(0, 0, -0.52), new T.MeshBasicMaterial({ color: 0xfff1dc, transparent: true, opacity: 0.1, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); trail.renderOrder = 4; m.add(trail); m.visible = false; return m;
}
export class Cine {
  constructor(scene) { this.scene = scene; this.bullet = bulletMesh(); scene.add(this.bullet); this.on = false;
    // 투시 장면에서 세상만 어둡게: 불투명한 것 위에 깔리고, 뼈·총알·파편은 그 위에 그려진다
    this.dark = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v; uniform float a; void main(){ gl_FragColor = vec4(.012, .03, .05, a * (.8 + .12 * dot(v, v))); }' })); this.dark.frustumCulled = false; this.dark.renderOrder = 2; this.dark.visible = false; scene.add(this.dark);
    this.blast = new Blast(scene); this.flash = new T.PointLight(0xffb566, 0, 9); scene.add(this.flash);  }

  /// o: { from: 총구 위치, eye, aim(벽 위 점), side(맞는 쪽 +1/-1), out(판정), body, wall, fx, label(이름), end(결과 표시), done }
  start(o) {
    Object.assign(this, o); this.on = true; this.t = this.k = 0; this.cut = ''; this.blast.clear(); this.scale = 1; this.fired = this.pierced = this.shown = false; this.dir = o.aim.clone().sub(o.eye).normalize(); this.dw = o.eye.distanceTo(o.aim); this.muz = Math.max(0.6, o.from.clone().sub(o.eye).dot(this.dir)); this.off = o.from.clone().sub(this.pt(this.muz));
    this.hit = !!o.out.segs.length; this.miss = !this.hit; this.drop = 0; this.groin = o.out.pieces.some(p => /^(testis|penis)/.test(p.id)) && !this.legs(); this.hold = this.groin && o.out.kill ? 1.3 : 0;     // 급소: 움켜쥐고 버티다 쓰러진다
    this.lat = V().crossVectors(UP, this.dir).normalize(); this.ev = [];
    if (this.hit) { const s = o.out.segs; this.a = s[0].da; this.b = s[s.length - 1].db; this.mid = this.pt((this.a + this.b) / 2);
      s.forEach((g, i) => { this.ev.push([g.da, () => this.#enter(g, i)]); this.ev.push([g.db, () => this.#exit(g)]); }); o.out.pieces.forEach(p => this.ev.push([p.s, () => this.#break(p)])); this.ev.sort((x, y) => x[0] - y[0]);
      const c = o.body.at('DEF-spine002'); this.sg = Math.sign(c.clone().sub(this.mid).dot(this.lat)) || 1; if (Math.abs(c.clone().sub(this.mid).dot(this.lat)) < 0.12) this.sg = this.mid.x * this.lat.x > 0 ? -1 : 1; else this.sg *= -1; }
    else this.sg = o.aim.x * this.lat.x > 0 ? -1 : 1;
    const dn = this.dir.y < 0 ? -this.eye.y / this.dir.y : 99; this.stop = Math.min(dn, (25 - 1.6 + Math.abs(this.eye.z)) / Math.abs(this.dir.z));
  }
  pt(d) { return this.eye.clone().addScaledVector(this.dir, d); }
  legs() { return this.out.segs.some(g => g.li === 3 || g.li === 4) && this.out.pieces.some(p => /^(femur|tibia|tarsus)/.test(p.id)); }
  /// 맞고도 서 있을 때: 무릎이 풀리며 반대쪽 손으로 상처를 움켜쥔다
  stagger(dt) {
    const { body, out, side } = this, u = clamp((this.t - this.T3) / 0.8), g = out.segs[0], p = out.p, k = g.li === 1 ? 'R' : g.li === 2 ? 'L' : g.a[0] > 0 ? 'L' : 'R';
    body.setPose({ ...p, c: Math.max(p.c, ease(u) * (this.groin ? 0.85 : 0.62)), m: this.groin ? p.m * (1 - u) : p.m, x: p.x + (this.groin ? Math.sin(this.t * 45) * 0.006 * u : 0) }, side * (HIDE_Z + 0.22 * ease(u))); body.tickFlinch(dt);
    if (this.groin) { const fwd = V(0, 0, 1).applyQuaternion(body.root.quaternion), c = body.at('DEF-hips').addScaledVector(fwd, 0.13).add(V(0, -0.07, 0)); for (const [k, s] of [['L', 1], ['R', -1]]) if (out.state.arm[k] < 2) body.reach(k, body.at('DEF-hand' + k).lerp(c.clone().addScaledVector(V(1, 0, 0).applyQuaternion(body.root.quaternion), s * 0.045), ease(clamp(u * 2.5))), V(s, -0.3, 0).applyQuaternion(body.root.quaternion)); body.root.updateMatrixWorld(true); return; }
    if (out.state.arm[k] || g.li === 5) return;
    const w = V(...g.a).applyMatrix4(body.toWorld(g.bone)), h = body.at('DEF-hand' + k).lerp(w.addScaledVector(this.dir, -0.05), ease(u)); body.reach(k, h, V(0, -1, 0).addScaledVector(this.dir, 0.5)); body.root.updateMatrixWorld(true);
  }
  skip() { if (this.on && this.fired && this.t < this.T3) this.fast = true; }

  #enter(g, i) { const p = V(...g.pa); this.body.addWound(g.a, 0.011); this.fx.burst(p, this.dir.clone().negate(), 10, 1.6, 0.0035); if (!i) { play('flesh', 1, 0.82); buzz(60); } }
  #break(p) {
    const m = this.body.tear(p.id, p.a, p.b, { skull: 0.085, gut: 0.05, pelvis: 0.05 }[p.id] || (this.organ(p.id) ? 9 : 0.045)); if (!m.pos.length) return; this.label(m.name, m.kind);
    if (m.kind === 'organ') { this.fx.fracture(m, this.dir, { n: 46, power: 2.3, swell: 0.2 }); this.fx.debris.at(-1).onpop = () => { play('burst', 1, 0.82); if (/^(testis|penis)/.test(p.id)) play('bell'); buzz(50); }; this.kick = 1; return; }
    if (p.id === 'skull') this.fx.fracture(this.body.tear('sockets', p.a, p.b, 0.06), this.dir, { n: 3, power: 1.6 });
    const pts = Array.from({ length: 16 }, () => { const i = (Math.random() * m.pos.length / 3 | 0) * 3; return V(m.pos[i], m.pos[i + 1], m.pos[i + 2]); }); this.fx.fracture(m, this.dir, { n: p.id === 'skull' ? 30 : 15, power: 2.4 }); this.fx.bits(pts, m.color, this.dir, 3, 0.0045, 16); for (let i = 0; i < 3; i++) this.fx.smoke(this.pt(p.s), this.dir.clone().multiplyScalar(0.4 * i), 0.05, 0xe9dfc6, 0.7, 0.35); this.fx.burst(this.pt(p.s), this.dir, 8, 2, 0.003); play('bone', 1, 0.8); this.kick = 1;
  }
  organ(id) { return /^(brain|heart|liver|stomach|gut|lung|kidney|testis|penis)/.test(id); }
  #exit(g) { const p = V(...g.pb), limb = g.li && g.li < 5; this.body.addWound(g.b, limb ? 0.026 : g.r === 'head' ? 0.062 : 0.038); this.fx.burst(p, this.dir, 60, 4.6, 0.005); play('flesh', 1, 0.82);
    for (const c of this.out.cuts) if (!c.done && (c.kind === 'neck' ? g.li === 5 || g.r === 'chest' : g.side === c.side && ((c.kind === 'arm') === (g.li < 3)))) { c.done = true; this.#cut(c); } }
  #cut(c) { const limb = c.kind === 'neck' ? 'neck' : c.kind + c.side, part = this.body.sever(limb, c.t); if (!part) return; const side = this.lat.clone().multiplyScalar((Math.random() - 0.5) * 2.4);
    this.fx.throwPart(part, this.dir.clone().multiplyScalar(2.6).add(side).add(V(0, 2.1, 0)), V(Math.random() * 14 - 7, Math.random() * 10 - 5, Math.random() * 14 - 7)); this.fx.burst(this.body.stump(limb), this.dir, 70, 3.6, 0.007); const b = this.body, base = b.at(c.kind === 'neck' ? 'DEF-spine003' : (c.kind === 'arm' ? 'DEF-upper_arm' : 'DEF-thigh') + c.side);
    this.fx.spurt(() => b.stump(limb), () => { base.copy(b.at(c.kind === 'neck' ? 'DEF-spine003' : (c.kind === 'arm' ? 'DEF-upper_arm' : 'DEF-thigh') + c.side)); return b.stump(limb).sub(base).normalize(); }, 4.5, c.kind === 'neck' ? 2.4 : 1.7); play('bone', 1, 0.8); buzz([80, 40, 120]); }

  #moveBullet(d, dt) {
    const prev = this.d; this.d = d; const k = 1 - clamp((d - this.muz) / 3), p = this.pt(d).addScaledVector(this.off, k); this.bullet.position.copy(p); this.bullet.lookAt(p.clone().add(this.dir)); this.bullet.rotateZ(this.t * 30); this.bullet.children[0].scale.z = Math.min(this.t < 1.75 ? 0.3 : 0.9, d - this.muz);
    if (!this.pierced && d >= this.dw) { this.pierced = true; const { x, y } = this.aim; if (this.wall.hole(x, y)) { play('wood'); buzz(30); const at = Array.from({ length: 46 }, () => this.aim.clone().add(V((Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.16, 0))); this.fx.bits(at, 0xd2a266, this.dir, 3.4, 0.0085, 46); at.slice(0, 16).forEach(q => this.fx.shard(q, this.dir.clone().multiplyScalar(1 + Math.random() * 3).add(V((Math.random() - 0.5) * 2, Math.random() * 1.6, 0)), 0.006 + Math.random() * 0.005, 0xb98a52, 6)); for (let i = 0; i < 5; i++) this.fx.smoke(this.aim, this.dir.clone().multiplyScalar(0.3 + i * 0.22), 0.09, 0xe0bd8c, 0.9, 0.4); } }
    while (this.ev.length && this.ev[0][0] <= d) this.ev.shift()[1]();
    if (d >= this.stop && prev < this.stop) { const q = this.pt(this.stop); q.y = Math.max(0.03, q.y); for (let i = 0; i < 8; i++) this.fx.smoke(q, V((Math.random() - 0.5), 0.6 + Math.random() * 1.2, -this.dir.z * Math.random()), 0.25, 0xd9ab7c, 1.3, 0.6); play('dirt'); this.bullet.visible = false; }
  }

  /// 발사 연출. 카메라 네 컷을 돌리고 [슬로모션 배율, 화각]을 돌려준다.
  #shot(dt, cam, look) {
    const { k, dir, blast, fx } = this, m = this.from, l = this.lat.clone().multiplyScalar(this.sg), s = k - A, cut = k < A ? 'a' : k < B ? 'b' : k < C ? 'c' : 'd', first = cut !== this.cut, breech = m.clone().addScaledVector(dir, -0.66).add(V(0, 0.01, 0)), kick = s < 0 ? 0 : Math.min(1, s / 0.05) * Math.exp(-Math.max(0, s - 0.05) * 2.1); let slow = 0.1, fov = 40; this.cut = cut; this.roll = 0; this.dim = 0;
    if (first && cut === 'a') { muffle(true); play('heart', 0.9, 0.85); }
    if (!this.fired && s >= 0) { this.fired = true; this.bullet.visible = true; this.d = this.muz; play('shot'); buzz([70, 30, 40]); blast.fire(m, dir, this.lat); this.flash.position.copy(m).addScaledVector(dir, 0.12); for (let i = 0; i < 14; i++) { const a = i % 3 - 1; fx.smoke(m, dir.clone().multiplyScalar(a ? -0.2 : 0.6 + i * 0.3).addScaledVector(this.lat, a * (1.4 + Math.random())).add(V((Math.random() - 0.5) * 0.7, Math.random() * 0.8, (Math.random() - 0.5) * 0.7)), 0.07, 0xd8c8b4, 0.9, 0.3); } }
    this.recoil(kick, s >= 0 && s < 0.05); this.flash.intensity = s < 0 ? 0 : 55 * Math.exp(-s * 5);
    if (cut === 'a') { const u = k / A; this.dim = 0.35 * u; cam.position.copy(breech).addScaledVector(l, 0.62 - 0.16 * u).addScaledVector(dir, 0.42 - 0.1 * u).add(V(0, 0.07, 0)); look.copy(breech).add(V(0, 0.03, 0)); fov = 34 - 6 * u; this.roll = 0.05 * u; }
    else if (cut === 'b') {
      const u = s / (B - A), e = 1 - (1 - u) ** 2, th = 0.42 + e * 1.75, rad = 1.05 - 0.2 * e, shake = Math.exp(-s * 7) * 0.045; slow = 0.09; this.dim = 0.5 * clamp(s / 0.1) * (1 - 0.5 * u);
      this.#moveBullet(this.muz + 0.04 + 0.5 * u, dt); if ((this.vap = (this.vap || 0) + dt) > 0.13 && s > 0.1) { this.vap = 0; blast.ring(this.bullet.position.clone().addScaledVector(dir, -0.02), dir, 0.012, 0.11, 0.7, 0xcfe6ff); }
      cam.position.copy(m).addScaledVector(dir, Math.cos(th) * rad + 0.12).addScaledVector(l, Math.sin(th) * rad).add(V(Math.sin(s * 91) * shake, -0.14 + 0.34 * e + Math.sin(s * 77) * shake, 0)); look.copy(m).addScaledVector(dir, 0.16 * e - 0.05); fov = 46 - 4 * e; this.roll = -0.12 + 0.16 * e; }
    else if (cut === 'c') { const u = (k - B) / (C - B); if (first) { play('scope', 2.2, 1.5); blast.eject(breech.clone().addScaledVector(l, 0.03).add(V(0, 0.03, 0)), l.clone().multiplyScalar(1.5).addScaledVector(dir, 0.3).add(V(0, 1.9, 0))); for (let i = 0; i < 5; i++) fx.smoke(breech, l.clone().multiplyScalar(0.5 + i * 0.2).add(V(0, 0.8, 0)), 0.035, 0xe6dccb, 0.7, 0.4); } slow = 0.24; this.dim = 0.15;
      cam.position.copy(breech).addScaledVector(l, 0.58).addScaledVector(dir, 0.34 - 0.08 * u).add(V(0, 0.1 + 0.04 * u, 0)); look.copy(breech).addScaledVector(l, 0.08).add(V(0, 0.07 + 0.03 * u, 0)); fov = 36; this.roll = 0.08 - 0.1 * u; }
    else { const u = clamp((k - C) / (K - C)); if (first) { muffle(false); play('dirt', 0.8, 0.7); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; fx.smoke(m.clone().addScaledVector(dir, 0.9).add(V(Math.cos(a) * 0.3, -0.42, 0)), V(Math.cos(a) * 3.4, 0.5 + Math.random() * 0.9, Math.sin(a) * 1.2).addScaledVector(dir, 1), 0.2, 0xdcb586, 1, 0.45); } for (let i = 0; i < 2; i++) blast.ring(m.clone().addScaledVector(dir, 0.3 + i * 0.5), dir, 0.05, 0.55 - i * 0.2, 0.45 + i * 0.12, 0x8a6a48); }
      slow = 0.3; this.dim = 0.35; this.#moveBullet(this.muz + 0.55 + 1.15 * u * u, dt); cam.position.copy(this.pt(this.muz + 1.93)).addScaledVector(l, 0.05).add(V(0, -0.03, 0)); look.copy(m).lerp(this.bullet.position, 0.5 + 0.3 * u); fov = 48 - 8 * u; this.roll = 0.14 * (1 - u); }
    blast.tick(dt, slow); return [slow, fov];
  }

  /// 매 프레임. 카메라를 움직이고, 이번 프레임에 물리가 흘러야 할 시간을 돌려준다.
  tick(dt, cam) {
    if (this.fast) dt *= 5; if (this.t >= 0.8) this.t += dt; const { t, dir, lat, sg, body } = this, T0 = 0.8, T1 = 1.75, T2 = 2.6, T3 = this.T3 = this.hit ? 5.5 : T2, T4 = this.T4 = T3 + (this.hit ? (this.out.kill ? 3.4 : 2.5) + this.hold : 1.9), look = V();
    let slow = 0.1, fov = 40;
    if (t < T0) { this.k += dt; this.t = T0 * Math.min(1, this.k / K); [slow, fov] = this.#shot(dt, cam, look); }
    else if (t < T1) { const u = (t - T0) / (T1 - T0); this.#moveBullet(this.muz + 1.7 + (this.dw - 0.5 - this.muz - 1.7) * (u * u * 0.75 + u * 0.25), dt); if (!this.fly) { this.fly = true; play('fly'); } const p = this.bullet.position; cam.position.copy(p).addScaledVector(dir, -0.42 - 0.2 * Math.sin(u * 3.1)).addScaledVector(lat, 0.13 * sg * (1 - u)).add(V(0, 0.07, 0)); look.copy(p).addScaledVector(dir, 1.2); fov = 48 + u * 16; slow = 0.25; }
    else if (t < T2) { const u = (t - T1) / (T2 - T1), gap = this.hit ? Math.min(0.55, this.a - this.dw - 0.08) : 0.75; this.#moveBullet(this.dw - 0.5 + (0.5 + gap) * u, dt); cam.position.copy(this.aim).addScaledVector(lat, (0.72 - u * 0.1) * sg).addScaledVector(dir, 0.62 + u * 0.2).add(V(0, 0.16, 0)); look.copy(this.aim).addScaledVector(dir, 0.08 + u * 0.22); fov = 40; slow = 0.13; body.root.visible = true; }
    else if (this.hit && t < T3) {
      const u = (t - T2) / (T3 - T2), k = clamp(u * 6), sp = Math.max(0.3, this.b - this.a), from = this.dw + Math.min(0.55, this.a - this.dw - 0.08), d = u < 0.16 ? T.MathUtils.lerp(from, this.a - 0.015, u / 0.16) : T.MathUtils.lerp(this.a - 0.015, this.b + 0.34, clamp((u - 0.16) / 0.8));
      if (!this.xr) { this.xr = true; muffle(true); play('sting', 0.9, 0.8); play('heart', 1, 0.75); } this.#moveBullet(d, dt); body.scan(this.mid, ease(k) * 3); const inside = d > this.a && d < this.b + 0.1, bi = this.#bind(d); body.u.uBulge.value.set(...bi, inside ? 0.02 : body.u.uBulge.value.w * Math.exp(-dt * 6));
      const torso = this.out.segs.some(g => g.li === 0), dist = 0.6 + sp * 0.75, ang = torso ? -0.85 + u * 0.5 : (u - 0.5) * 0.5; this.kick = (this.kick || 0) * Math.exp(-dt * 9); cam.position.copy(this.mid).addScaledVector(lat, dist * sg * Math.cos(ang)).addScaledVector(dir, 0.1 + dist * Math.sin(ang) * 0.8).add(V(0, 0.1 + u * 0.06 + Math.sin(t * 70) * 0.006 * this.kick, 0)); look.copy(this.mid).addScaledVector(dir, (u - 0.4) * 0.12); fov = 42 - 2 * this.kick; slow = 0.13; }
    else {
      const u = (t - T3) / (T4 - T3), k = clamp((t - T3) / 0.7);
      if (!this.shown) { this.shown = true; muffle(false); body.scan(this.mid || this.aim, 0); body.u.uBulge.value.w = 0; if (this.hit) { if (this.out.kill || this.legs()) this.drop = T3 + this.hold; else for (const g of this.out.segs) body.hurt(g.li ? g.bone : 'DEF-spine002', dir, g.li ? 9 : 5); } this.end(this.out); }
      if (this.drop && t >= this.drop) { this.drop = 0; body.collapse(this.hold ? body.at('DEF-spine003') : this.mid, dir, this.hold ? 1.2 : this.out.kill ? 3.4 : 1.8, this.side * WALL.z); setTimeout(() => play('fall'), 700); }
      if (this.d < this.stop) this.#moveBullet(this.d + dt * 60, dt); slow = this.hit ? 0.22 + 0.78 * ease(clamp((t - T3 - 0.35) / 0.9)) : 0.6;
      if (this.out.kill && !this.pool && t > T3 + 1.7 + this.hold) { this.pool = true; if (this.fx.blood) this.fx.stain(body.at('DEF-spine003').setY(0), 1.25, 5); }
      const c = this.hit ? body.at('DEF-spine001') : V(body.root.position.x, 1, body.root.position.z), away = V(0, 0, this.side), r = 2.5 + 0.5 * ease(k); this.cc ??= c.clone(); this.cc.lerp(c, 1 - Math.exp(-dt * 5));
      cam.position.copy(this.cc).add(V(sg * lat.x * r * 0.8, 0.75 + (this.out.kill ? 0.45 * u : 0), 0)).addScaledVector(away, r * 0.72); look.copy(this.cc); if (this.miss) look.lerp(this.aim, 0.4); fov = 46; }
    const dk = this.hit && t > T2 - 0.12 && t < T3 ? Math.min(clamp((t - T2 + 0.12) / 0.3), clamp((T3 - t) / 0.04)) : 0; this.dark.visible = dk > 0 || t < T0; this.dark.material.uniforms.a.value = t < T0 ? this.dim : dk;
    if (t >= T0) { this.blast.tick(dt, 1); this.flash.intensity = 0; } cam.up.set(0, 1, 0); cam.lookAt(look); if (t < T0) cam.rotateZ(this.roll); if (this.fov(fov), t >= T4) this.#finish(); return dt * slow;
  }
  #bind(d) { const s = this.out.segs, g = s.find(x => d <= x.db) || s[s.length - 1], u = clamp((d - g.da) / Math.max(0.001, g.db - g.da)); return g.a.map((v, i) => v + (g.b[i] - v) * u); }
  #finish() { this.on = this.fast = this.fly = this.xr = this.pool = this.dark.visible = false; this.cc = null; this.bullet.visible = false; this.flash.intensity = 0; this.blast.clear(); this.done(); }
}
