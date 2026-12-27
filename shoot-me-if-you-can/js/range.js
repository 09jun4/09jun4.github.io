// 무대: 해 질 녘 사막 사격장과, 구멍이 남는 나무벽 두 개.
import * as T from 'three';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { canvas, splatter } from './fx.js';
import { WALL, STAND_Z } from './rules.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const SUN = V(-0.88, 0.46, 0).normalize();

/// 나무벽. side는 +1 / -1, 바깥(상대 쪽) 면이 앞면.
export class Wall {
  constructor(side, res) {
    this.side = side; this.holes = []; this.root = new T.Group(); this.root.position.z = side * WALL.z; this.root.rotation.y = side > 0 ? Math.PI : 0;
    this.W = res; this.H = Math.round(res * WALL.h / WALL.w); this.face = [0, 1].map(() => { const c = canvas(this.W, this.H, () => {}), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return { c, g: c.getContext('2d', { willReadFrequently: false }), t }; });
    const N = 16, w = WALL.w / N, geo = [[], []];
    for (let i = 0; i < N; i++) { const b = new T.BoxGeometry(w + 0.008, WALL.h - rnd() * 0.05, 0.04), z = (i % 2 ? 0.006 : -0.006) + rnd() * 0.004;     // 이웃 판자와 앞뒤로 겹쳐 빛이 새지 않게
      b.translate(-WALL.w / 2 + (i + 0.5) * w, WALL.h / 2 - 0.012, z); const g = b.toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv; for (let k = 0; k < p.count; k++) uv.setXY(k, p.getX(k) / WALL.w + 0.5, p.getY(k) / WALL.h);
      const back = [], front = []; for (let k = 0; k < p.count; k += 3) (n.getZ(k) < -0.5 ? back : front).push(k); [front, back].forEach((l, j) => { const h = new T.BufferGeometry(); for (const a of ['position', 'normal', 'uv']) { const A = g.attributes[a], o = new Float32Array(l.length * 3 * A.itemSize); l.forEach((k, x) => o.set(A.array.subarray(k * A.itemSize, (k + 3) * A.itemSize), x * 3 * A.itemSize)); h.setAttribute(a, new T.BufferAttribute(o, A.itemSize)); } geo[j].push(h); }); }
    geo.forEach((l, j) => { const m = new T.Mesh(mergeGeometries(l), new T.MeshStandardMaterial({ map: this.face[j].t, bumpMap: this.face[j].t, bumpScale: 1.6, alphaTest: 0.5, roughness: 0.88 })); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: this.face[j].t, alphaTest: 0.5 }); this.root.add(m); });
    const beam = new T.MeshStandardMaterial({ color: 0x5b4029, roughness: 0.9 }), box = (x, y, z, a, b, c, r = 0) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), beam); m.position.set(x, y, z); m.rotation.x = r; m.castShadow = m.receiveShadow = true; this.root.add(m); };
    for (const s of [-1, 1]) { box(s * (WALL.w / 2 + 0.06), WALL.h / 2 + 0.04, 0, 0.12, WALL.h + 0.12, 0.12); box(s * (WALL.w / 2 + 0.06), 0.75, -0.42, 0.08, 1.75, 0.08, 0.5); }
    this.rim = new T.Group(); this.root.add(this.rim); this.rimMat = new T.MeshStandardMaterial({ color: 0xc79a62, roughness: 0.9, side: T.DoubleSide, flatShading: true });
    this.reset();
  }
  reset() {
    this.holes = []; this.rim.clear(); const N = 16;
    this.face.forEach(({ g, t }, back) => { const { W, H } = this; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) { const x = i * W / N, w = W / N, h = 27 + rnd() * 7, s = 30 + rnd() * 14, l = (back ? 34 : 44) + rnd() * 13; g.fillStyle = `hsl(${h},${s}%,${l}%)`; g.fillRect(x, 0, w + 1, H);
        for (let k = 0; k < 34; k++) { const gx = x + rnd() * w, a = rnd() * 7, f = 1 + rnd() * 2; g.strokeStyle = `hsla(${h - 4},${s}%,${l * (rnd() < 0.5 ? 0.62 : 1.16)}%,${0.12 + rnd() * 0.3})`; g.lineWidth = 0.6 + rnd() * W / 900; g.beginPath(); for (let y = 0; y <= H; y += H / 14) g.lineTo(Math.min(x + w, Math.max(x, gx + Math.sin(y / H * f * 6 + a) * w * 0.05)), y); g.stroke(); }
        if (rnd() < 0.7) { const kx = x + w * (0.25 + rnd() * 0.5), ky = rnd() * H; for (let r = 5; r > 0; r--) { g.strokeStyle = `hsla(${h - 8},45%,${l * 0.5}%,.55)`; g.lineWidth = W / 1100; g.beginPath(); g.ellipse(kx, ky, r * w * 0.035, r * w * 0.07, 0, 0, 6.3); g.stroke(); } g.fillStyle = `hsl(${h - 8},45%,${l * 0.42}%)`; g.beginPath(); g.ellipse(kx, ky, w * 0.05, w * 0.1, 0, 0, 6.3); g.fill(); }
        g.fillStyle = 'rgba(20,10,4,.75)'; g.fillRect(x, 0, Math.max(1, W / 1000), H);
        for (const y of [0.17, 0.83]) for (const o of [0.25, 0.75]) { g.fillStyle = '#2b2520'; g.beginPath(); g.arc(x + w * o, H * y, W / 700, 0, 6.3); g.fill(); g.fillStyle = 'rgba(60,30,10,.35)'; g.fillRect(x + w * o - W / 1400, H * y, W / 700, H * 0.03); } }
      const gr = g.createLinearGradient(0, H * 0.8, 0, H); gr.addColorStop(0, 'rgba(90,60,35,0)'); gr.addColorStop(1, 'rgba(90,60,35,.55)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); t.needsUpdate = true; });
  }
  /// 앞면 화가 좌표. 뒷면도 같은 자리를 쓰므로 구멍이 정확히 겹친다.
  #px(x, y) { return [(x * -this.side / WALL.w + 0.5) * this.W, (1 - y / WALL.h) * this.H]; }
  inside(x, y) { return Math.abs(x) < WALL.w / 2 && y > 0 && y < WALL.h - 0.03; }
  hole(x, y, seedling = this.holes.length) {
    if (!this.inside(x, y)) return false; const [cx, cy] = this.#px(x, y), k = this.W / WALL.w, r = 0.062 * k, pts = []; seed = 1 + Math.abs((x * 9973 + y * 7919 + seedling * 31) * 1000 | 0) % 2147483000;
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, vert = Math.abs(Math.sin(a)), d = r * (0.62 + rnd() * 0.42) * (1 + vert ** 4 * (0.35 + rnd() * 1.1)); pts.push([Math.cos(a) * d, Math.sin(a) * d]); }
    const path = (g, s) => { g.beginPath(); pts.forEach(([a, b]) => g.lineTo(cx + a * s, cy + b * s)); g.closePath(); };
    this.face.forEach(({ g, t }, back) => { g.fillStyle = back ? '#d9ae76' : '#8d6337'; path(g, back ? 1.75 : 1.28); g.fill(); g.strokeStyle = 'rgba(40,22,8,.7)'; g.lineWidth = this.W / 1000;
      for (let i = 0; i < 7; i++) { const s = i & 1 ? 1 : -1, ox = (rnd() - 0.5) * r * 1.4; g.beginPath(); g.moveTo(cx + ox, cy); g.lineTo(cx + ox + (rnd() - 0.5) * r * 0.5, cy + s * r * (1.6 + rnd() * 2.2)); g.stroke(); }
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; path(g, 1); g.fill(); g.globalCompositeOperation = 'source-over'; t.needsUpdate = true; });
    const pos = []; pts.forEach(([a, b], i) => { const [c, d] = pts[(i + 1) % pts.length], f = 1 / k, A = V(a * f, -b * f, 0.02), B = V(c * f, -d * f, 0.02), C = V(a * f * 1.02, -b * f * 1.02, -0.021), D = V(c * f * 1.02, -d * f * 1.02, -0.021), tip = C.clone().lerp(D, rnd()).multiplyScalar(1.05 + rnd() * 0.5).setZ(-0.035 - rnd() * 0.075); for (const v of [A, B, C, B, D, C, C, D, tip]) pos.push(...v.toArray()); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, this.rimMat); m.position.set(x * -this.side, y, 0); this.rim.add(m);
    this.holes.push({ x, y }); return true;
  }
  splash(x, y, size, blood) { const { g, t } = this.face[1]; if (!this.inside(x, y)) return; const [cx, cy] = this.#px(x, y); g.save(); g.globalCompositeOperation = 'source-atop'; splatter(g, cx, cy, size * this.W / WALL.w, blood ? 'rgba(82,6,9,.9)' : 'rgba(190,176,150,.8)'); g.restore(); t.needsUpdate = true; }
}

export function buildRange(scene, props, low) {
  scene.fog = new T.Fog(0xe2a878, 45, 260);
  scene.add(new T.Mesh(new T.SphereGeometry(400, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { s: { value: SUN } }, vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 s; float h(vec2 p){ return fract(sin(dot(p,vec2(41.,289.)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec3 v = normalize(d); float y = max(v.y, 0.), g = max(dot(v, s), 0.); vec3 c = mix(vec3(.80,.40,.20), vec3(.62,.42,.40), smoothstep(0.,.18,y)); c = mix(c, vec3(.17,.25,.42), smoothstep(.1,.62,y)); c += vec3(1.,.55,.22) * pow(g, 7.) * .42 + vec3(1.,.8,.5) * pow(g, 260.) * 2.5;
      vec2 p = v.xz / (v.y + .12) * vec2(1.4, 3.6); float cl = n(p) * .5 + n(p * 2.3) * .3 + n(p * 5.1) * .2; c = mix(c, mix(vec3(.55,.32,.30), vec3(1.,.66,.42), pow(g, 2.)), smoothstep(.52,.8,cl) * smoothstep(.02,.2,y) * .75); gl_FragColor = vec4(c, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` })));
  scene.add(new T.HemisphereLight(0xc4cbe0, 0x9a6a45, 1.7));
  for (const z of [1, -1]) { const f = new T.DirectionalLight(0xffd9b0, 1.15); f.position.set(-0.5, 0.5, z); scene.add(f); }     // 양쪽 벽이 똑같이 잘 보이게
  const sun = new T.DirectionalLight(0xffc48a, 3.4); sun.castShadow = true; sun.shadow.mapSize.setScalar(low ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 5, bottom: -4, near: 1, far: 50 }); scene.add(sun, sun.target);

  // 땅: 가운데는 평평하고 멀어질수록 둔덕
  const gr = new T.PlaneGeometry(420, 420, 150, 150).rotateX(-Math.PI / 2), p = gr.attributes.position, c = new Float32Array(p.count * 3), k = new T.Color();
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), far = T.MathUtils.smoothstep(Math.max(Math.abs(x) / 1.3 - 9, Math.abs(z) - 22), 0, 40), h = (Math.sin(x * 0.09) * Math.cos(z * 0.07 + 1) + Math.sin(x * 0.031 + z * 0.043) * 1.6 + 1.2) * 1.7; p.setY(i, far * h - (far ? 0 : 0)); k.setHSL(0.072 + rnd() * 0.012, 0.42, 0.41 + rnd() * 0.05 + far * 0.03); c.set([k.r, k.g, k.b], i * 3); }
  gr.setAttribute('color', new T.BufferAttribute(c, 3)); gr.computeVertexNormals();
  const gt = new T.CanvasTexture(canvas(512, 512, g => { g.fillStyle = '#e9e2d8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { const v = 150 + rnd() * 105; g.fillStyle = `rgba(${v},${v * 0.93},${v * 0.84},.4)`; const r = rnd() ** 4 * 5 + 0.7; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, r * 1.4, r, rnd() * 3, 0, 6.3); g.fill(); } })); gt.wrapS = gt.wrapT = T.RepeatWrapping; gt.repeat.setScalar(120); gt.anisotropy = 8; gt.colorSpace = T.SRGBColorSpace;
  const ground = new T.Mesh(gr, new T.MeshStandardMaterial({ vertexColors: true, map: gt, bumpMap: gt, bumpScale: 1.5, roughness: 1 })); ground.receiveShadow = true; scene.add(ground);

  // 멀리 보이는 메사
  const mesa = []; for (let i = 0; i < 17; i++) { const a = i / 17 * 6.28 + rnd() * 0.25, d = 130 + rnd() * 75, r = 11 + rnd() * 26, h = 12 + rnd() * 26, g = new T.CylinderGeometry(r * 0.72, r * 1.25, h, 9, 5).toNonIndexed(), q = g.attributes.position, col = new Float32Array(q.count * 3); for (let v = 0; v < q.count; v++) { const t = q.getY(v) / h + 0.5, s = Math.sin(Math.round(q.getX(v) * 7 + q.getZ(v) * 3)) * 0.07 + (t > 0.6 ? 1 : 1.12); q.setXYZ(v, q.getX(v) * s, q.getY(v) + h / 2 - 2, q.getZ(v) * s); } for (let v = 0; v < q.count; v += 3) { const t = (q.getY(v) + q.getY(v + 1) + q.getY(v + 2)) / 3 / h; k.setHSL(0.045 + (Math.floor(t * 9) % 2) * 0.014, 0.45, 0.34 + (Math.floor(t * 9) % 3) * 0.05); for (let e = 0; e < 3; e++) col.set([k.r, k.g, k.b], (v + e) * 3); } g.setAttribute('color', new T.BufferAttribute(col, 3)); g.deleteAttribute('uv'); g.translate(Math.cos(a) * d, 0, Math.sin(a) * d); g.computeVertexNormals(); mesa.push(g); }
  scene.add(new T.Mesh(mergeGeometries(mesa), new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })));

  // 소품 (Quaternius, CC0)
  const put = (n, x, z, s, ry = rnd() * 6.28, tint) => { const o = props[n].clone(); o.position.set(0, 0, 0); const b = new T.Box3().setFromObject(o), g = new T.Group(); o.position.set(-(b.min.x + b.max.x) / 2, -b.min.y - 0.02, -(b.min.z + b.max.z) / 2); g.add(o); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = ry; o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.material = m.material.clone(); m.material.metalness = 0; m.material.roughness = 0.9; if (tint) { m.material.color.set(tint); m.material.map = null; m.material.vertexColors = false; } } }); scene.add(g); };
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) for (const e of [-1, 1]) put('fence', e * 7.2, s * (3 + i * 2.05), 2.05, Math.PI / 2, 0x7a5636);
    put('barrels', s * 4.2, s * 12.4, 2.3, 0.4); put('barrel', s * 3.1, s * 10.2, 3.6, 1); put('barrel', -s * 5.3, s * 13.4, 3.6, 2);
    // 흙벽: 총알받이
    const berm = new T.CylinderGeometry(1, 1, 30, 14, 26, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(0), q = berm.attributes.position; for (let i = 0; i < q.count; i++) { const n = Math.sin(q.getX(i) * 0.55) * 0.1 + Math.sin(q.getX(i) * 1.3 + q.getY(i) * 3) * 0.05 + 1; q.setXYZ(i, q.getX(i), q.getY(i) * n, q.getZ(i) * n); }
    const m = new T.Mesh(berm, new T.MeshStandardMaterial({ color: 0xc18a58, roughness: 1, flatShading: true, side: T.DoubleSide })); berm.computeVertexNormals(); berm.computeBoundingBox(); m.scale.set(1, 3.1, 3.4); if (berm.boundingBox.max.y < 0.5) m.rotation.x = berm.boundingBox.max.z > 0.5 ? -Math.PI / 2 : Math.PI / 2; m.position.set(0, -0.15, s * 25); m.receiveShadow = true; scene.add(m);
    for (const x of [-9.5, 9.5]) { const pole = new T.Mesh(new T.CylinderGeometry(0.09, 0.13, 7.5, 7), new T.MeshStandardMaterial({ color: 0x5a4330, roughness: 1 })); pole.position.set(x, 3.7, s * 9); pole.castShadow = true; const bar = new T.Mesh(new T.BoxGeometry(1.7, 0.12, 0.12), pole.material); bar.position.y = 3.2; pole.add(bar); scene.add(pole); }
  }
  for (const x of [-9.5, 9.5]) for (const o of [-0.75, 0.75]) { const l = new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(V(x + o, 6.95, -9), V(x + o, 5.4, 0), V(x + o, 6.95, 9)), 16, 0.015, 4), new T.MeshBasicMaterial({ color: 0x2a2220 })); scene.add(l); }
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, d = 14 + rnd() * 48, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.abs(x) < 9) continue; const t = rnd(); t < 0.42 ? put('cactus', x, z, 2.6 + rnd() * 2.6, undefined, 0x5d7a48) : t < 0.72 ? put('rock_large', x, z, 1.5 + rnd() * 3, undefined, 0xa8714a) : t < 0.88 ? put('rock_small', x, z, 2 + rnd() * 3, undefined, 0x9b6743) : put('rock_tall', x, z, 3 + rnd() * 4, undefined, 0xa3683f); }
  // 거리 표시 표적
  for (const [x, z] of [[-5.6, -3], [5.6, 3], [5.9, -6.5], [-5.9, 6.5]]) { const g = new T.Group(), t = new T.CanvasTexture(canvas(128, 128, g => { ['#efe6d2', '#22201e', '#efe6d2', '#22201e', '#b3281e'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(64, 64, 62 - i * 12.5, 0, 6.3); g.fill(); }); })); t.colorSpace = T.SRGBColorSpace; const d = new T.Mesh(new T.CylinderGeometry(0.45, 0.45, 0.05, 20).rotateX(Math.PI / 2), [new T.MeshStandardMaterial({ color: 0x6b4c31 }), new T.MeshStandardMaterial({ map: t, roughness: 0.8 }), new T.MeshStandardMaterial({ map: t, roughness: 0.8 })]); d.position.y = 1.35; const s = new T.Mesh(new T.BoxGeometry(0.09, 1.5, 0.09), new T.MeshStandardMaterial({ color: 0x5a4330 })); s.position.set(0, 0.7, 0); d.castShadow = s.castShadow = true; g.add(d, s); g.position.set(x, 0, z); g.rotation.y = (rnd() - 0.5) * 0.5; scene.add(g); }

  // 사격대
  const stands = {}; for (const s of [1, -1]) { const g = new T.Group(), m = new T.MeshStandardMaterial({ color: 0x7d5a3a, roughness: 0.9 }); for (let i = 0; i < 7; i++) { const b = new T.Mesh(new T.BoxGeometry(1.6, 0.06, 0.17), m); b.position.set(0, 0.97, -0.55 + i * 0.185); b.castShadow = b.receiveShadow = true; g.add(b); } for (const x of [-0.7, 0.7]) for (const z of [-0.5, 0.5]) { const b = new T.Mesh(new T.BoxGeometry(0.1, 0.95, 0.1), m); b.position.set(x, 0.47, z); b.castShadow = true; g.add(b); } g.position.z = s * STAND_Z; scene.add(g); stands[s] = g; }
  return { sun, stands, aimSun(z) { sun.target.position.set(0, 0.8, z); sun.position.copy(sun.target.position).addScaledVector(SUN, 22); } };
}
