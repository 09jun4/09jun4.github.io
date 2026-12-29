// 발사 연출의 재료: 총구 화염, 충격파 고리, 불티, 탄피, 화면 번쩍임. 순서와 카메라는 cine.js 가 정한다.
import * as T from 'three';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), R = (a = 1) => (Math.random() * 2 - 1) * a, glow = { transparent: true, blending: T.AdditiveBlending, depthWrite: false, fog: false };
const tex = f => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128, 128); f(g); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
const soft = (g, r, ...stops) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); stops.forEach(([a, s]) => q.addColorStop(a, s)); g.fillStyle = q; };
const N = 90;
export class Blast {
  constructor(scene) {
    const star = tex(g => { for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283 + R(0.12), r = i % 3 ? 45 + Math.random() * 40 : 95 + Math.random() * 30, w = 0.07 + Math.random() * 0.06; soft(g, r, [0, 'rgba(255,240,200,.95)'], [0.45, 'rgba(255,170,60,.7)'], [1, 'rgba(255,60,10,0)']); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - w) * r * 0.5, Math.sin(a - w) * r * 0.5); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a + w) * r * 0.5, Math.sin(a + w) * r * 0.5); g.fill(); } soft(g, 60, [0, '#fff'], [0.4, 'rgba(255,220,140,.9)'], [1, 'rgba(255,110,20,0)']); g.fillRect(-128, -128, 256, 256); });
    const ball = tex(g => { soft(g, 126, [0, 'rgba(255,250,225,1)'], [0.25, 'rgba(255,190,80,.85)'], [0.6, 'rgba(240,80,15,.35)'], [1, 'rgba(120,20,0,0)']); g.fillRect(-128, -128, 256, 256); });
    const halo = tex(g => { const q = g.createRadialGradient(0, 0, 84, 0, 0, 126); [[0, 0], [0.7, 0.5], [0.86, 1], [1, 0]].forEach(([a, o]) => q.addColorStop(a, `rgba(255,255,255,${o})`)); g.fillStyle = q; g.fillRect(-128, -128, 256, 256); });
    const sprite = map => { const s = new T.Sprite(new T.SpriteMaterial({ map, ...glow })); s.visible = false; s.renderOrder = 6; scene.add(s); return s; };
    this.star = sprite(star); this.balls = Array.from({ length: 9 }, () => sprite(ball));
    this.rings = Array.from({ length: 10 }, () => { const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.MeshBasicMaterial({ map: halo, side: T.DoubleSide, ...glow })); m.visible = false; m.renderOrder = 6; m.userData = { life: 0 }; scene.add(m); return m; }); this.ri = 0;
    this.sp = Array.from({ length: N }, () => ({ p: V(), v: V(), life: 0 })); this.sparks = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ vertexColors: true, ...glow })); for (const k of ['position', 'color']) this.sparks.geometry.setAttribute(k, new T.BufferAttribute(new Float32Array(N * 6), 3)); this.sparks.frustumCulled = false; this.sparks.renderOrder = 6; this.sparks.visible = false; scene.add(this.sparks);
    const pts = [[0, 0], [0.0062, 0], [0.0062, 0.003], [0.0052, 0.0045], [0.006, 0.007], [0.006, 0.04], [0.0042, 0.047], [0.0042, 0.056], [0.0034, 0.056], [0.0034, 0.02]].map(([x, y]) => new T.Vector2(x * 1.7, (y - 0.028) * 1.7));
    this.shell = new T.Mesh(new T.LatheGeometry(pts, 20), new T.MeshStandardMaterial({ color: 0xe0a83c, metalness: 0.75, roughness: 0.22, emissive: 0x4a2a06, side: T.DoubleSide })); this.shell.castShadow = true; this.shell.visible = false; scene.add(this.shell); this.sv = V();
    this.white = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { a: { value: 0 } }, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'uniform float a; void main(){ gl_FragColor = vec4(1., .95, .84, a); }' })); this.white.frustumCulled = false; this.white.renderOrder = 9; this.white.visible = false; scene.add(this.white); this.clear();
  }
  clear() { this.f = 9; this.star.visible = this.shell.visible = this.sparks.visible = this.white.visible = false; for (const s of [...this.balls, ...this.rings]) { s.visible = false; } }
  fire(p, dir, lat) {
    this.f = 0; this.star.position.copy(p).addScaledVector(dir, 0.05); this.star.material.rotation = R(3); this.ring(p, dir, 0.04, 0.75, 0.5, 0xffd9a0);
    this.balls.forEach((b, i) => { const side = i < 5 ? 0 : i % 2 ? 1 : -1; b.position.copy(p).addScaledVector(dir, side ? -0.03 : 0.04 + i * 0.075); b.userData = { v: side ? lat.clone().multiplyScalar(side * (i > 6 ? 0.9 : 0.5)).addScaledVector(dir, -0.15) : dir.clone().multiplyScalar(0.25 + i * 0.16), s: side ? 0.2 : 0.34 - i * 0.045 }; });
    for (const s of this.sp) { s.p.copy(p); s.v.copy(dir).multiplyScalar(1 + Math.random() * 7).add(V(R(1.8), R(1.8), R(1.8))); s.life = s.max = 0.25 + Math.random() * 0.75; } this.sparks.visible = true;
  }
  ring(p, dir, r0, r1, life, color) { const m = this.rings[this.ri++ % this.rings.length]; m.position.copy(p); m.lookAt(p.clone().add(dir)); m.material.color.set(color); m.userData = { t: 0, life, r0, r1 }; m.visible = true; }
  eject(p, v) { this.shell.position.copy(p); this.sv.copy(v); this.shell.rotation.set(1.2, 0, 0.6); this.shell.visible = true; }
  /// dt: 실제 시간(번쩍임), slow: 슬로모션 배율(불티·탄피가 날아가는 속도)
  tick(dt, slow) {
    this.f += dt; const f = this.f, h = dt * slow, on = Math.max(0, 1 - f / 0.42); this.star.visible = on > 0; this.star.material.opacity = on ** 0.7; this.star.scale.setScalar(0.5 + 0.75 * (1 - on ** 3)); this.white.visible = f < 0.14; this.white.material.uniforms.a.value = 0.95 * Math.max(0, 1 - f / 0.14);
    for (const b of this.balls) { const u = f / 0.75; b.visible = u < 1; if (!b.visible) continue; b.position.addScaledVector(b.userData.v, dt * (1 - u)); b.scale.setScalar(b.userData.s * (0.6 + 1.6 * Math.sqrt(u))); b.material.opacity = (1 - u) ** 1.6; }
    for (const m of this.rings) { if (!m.visible) continue; const d = m.userData; d.t += dt; const u = d.t / d.life; if (u >= 1) { m.visible = false; continue; } m.scale.setScalar(d.r0 + (d.r1 - d.r0) * (1 - (1 - u) ** 2.4)); m.material.opacity = 0.8 * (1 - u) ** 1.5; }
    if (this.sparks.visible) { const P = this.sparks.geometry.attributes.position, C = this.sparks.geometry.attributes.color; let live = false; this.sp.forEach((s, i) => { s.life -= h * 1.6; const k = Math.max(0, s.life / s.max); if (k) live = true; s.v.y -= 4 * h; s.p.addScaledVector(s.v, h); P.setXYZ(i * 2, s.p.x, s.p.y, s.p.z); P.setXYZ(i * 2 + 1, s.p.x - s.v.x * 0.022, s.p.y - s.v.y * 0.022, s.p.z - s.v.z * 0.022); C.setXYZ(i * 2, 3 * k, 1.7 * k, 0.6 * k); C.setXYZ(i * 2 + 1, k, 0.25 * k, 0); }); P.needsUpdate = C.needsUpdate = true; this.sparks.visible = live; }
    if (this.shell.visible) { this.sv.y -= 9.8 * h; this.shell.position.addScaledVector(this.sv, h); this.shell.rotation.x += 34 * h; this.shell.rotation.z += 13 * h; if (this.shell.position.y < 1) this.shell.visible = false; }
  }
}
