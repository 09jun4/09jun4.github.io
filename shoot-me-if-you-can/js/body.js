// 마네킹 한 명: 겉껍질 · 살 · 뼈와 장기, 자세, 총상, 절단, 랙돌.
import * as T from 'three';
import { clone } from '../vendor/SkeletonUtils.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { buildAnatomy } from './anatomy.js';
import { regionOf } from './rules.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), Q = () => new T.Quaternion();
const LIMB = { armL: 1, armR: 2, legL: 3, legR: 4, neck: 5 }, MAXW = 14, UP = V(0, 1, 0);
const nm = s => s.replace(/\./g, '');
const _v = V(), _q = Q(), _q2 = Q(), _m = new T.Matrix4();

// ---------------------------------------------------------------- 셰이더: 총상 구멍, 절단면, 투시

const NOISE = `
float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float ns(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
/// layer: 0 겉껍질, 1 살, 2 뼈·장기
function gore(mat, u, layer) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec2 limb; varying vec3 vB; varying vec2 vL; varying vec3 vWp; uniform vec4 uBulge;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      vB = position; vL = limb; ${layer === 1 ? 'transformed -= normal * (limb.x > .5 && limb.x < 2.5 && limb.y > .73 ? .003 : .008);' : ''}
      { float d = distance(position, uBulge.xyz); transformed += normalize(position - uBulge.xyz + 1e-4) * uBulge.w * exp(-d * d * 260.); }`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vB; varying vec2 vL; varying vec3 vWp; uniform vec4 uW[${MAXW}]; uniform float uCut[6]; uniform vec4 uScan; uniform vec3 uFlesh, uBlood;${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { float n = ns(vB * 85.), n2 = ns(vB * 32.); int li = int(vL.x + .5); float cut = 99.;
        for (int i = 1; i < 6; i++) if (i == li) cut = uCut[i];
        float over = vL.y - cut - (n - .5) * ${layer === 2 ? '.03' : '.022'} - ${['0.', '.006', '.028'][layer]};
        if (over > 0. || li == 6) discard;
        float wet = smoothstep(-.09, -.0, over) * .9;
        for (int i = 0; i < ${MAXW}; i++) { if (uW[i].w <= 0.) continue; float r = uW[i].w * (.7 + .6 * n2), d = distance(vB, uW[i].xyz);
          if (d < r * ${['1.', '.62', '.0'][layer]}) discard;
          wet = max(wet, 1. - smoothstep(r, r * (1.7 + n), d));
          ${layer === 0 ? 'vec3 q = vB - uW[i].xyz; float run = (1. - smoothstep(.004, .012 + n2 * .012, abs(q.x + sin(q.y * 40.) * .004))) * step(q.y, 0.) * (1. - smoothstep(.05, .16 + n2 * .1, -q.y)) * step(abs(q.z), .06); wet = max(wet, run * .85);' : ''}
          ${layer === 2 ? 'float cr = abs(ns(vB * 150.) - .5); wet = max(wet, (1. - smoothstep(.0, .07, cr)) * (1. - smoothstep(r, r * 3.5, d)));' : ''} }
        ${layer === 0 ? 'if (!gl_FrontFacing) diffuseColor.rgb = uFlesh * (.55 + .5 * n);' : layer === 1 ? 'diffuseColor.rgb = uFlesh * (.6 + .7 * n * n2 + .25 * step(.62, n));' : ''}
        diffuseColor.rgb = mix(diffuseColor.rgb, uBlood * (.6 + .5 * n), wet * ${layer === 2 ? '.75' : '.95'});
        ${layer < 2 ? 'float sd = distance(vWp, uScan.xyz); if (sd < uScan.w) discard;' : ''} }`);
  };
  mat.customProgramCacheKey = () => 'gore' + layer; return mat;
}
/// 투시 영역 안에서만 보이는 유리 같은 겉모습
const glassMat = u => new T.ShaderMaterial({
  uniforms: u, transparent: true, depthWrite: false, side: T.FrontSide, blending: T.AdditiveBlending,
  vertexShader: `#include <common>
    #include <skinning_pars_vertex>
    attribute vec2 limb; varying vec2 vL; varying vec3 vN, vE, vWp, vB; uniform vec4 uBulge;
    void main(){ vL = limb; vB = position;
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <begin_vertex>
    { float d = distance(position, uBulge.xyz); transformed += normalize(position - uBulge.xyz + 1e-4) * uBulge.w * exp(-d * d * 260.); }
    #include <skinning_vertex>
    vec4 mv = modelViewMatrix * vec4(transformed, 1.); vWp = (modelMatrix * vec4(transformed, 1.)).xyz; vN = normalize(normalMatrix * objectNormal); vE = -normalize(mv.xyz); gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `varying vec2 vL; varying vec3 vN, vE, vWp, vB; uniform float uCut[6]; uniform vec4 uScan; uniform vec4 uW[${MAXW}];
    void main(){ int li = int(vL.x + .5); for (int i = 1; i < 6; i++) if (i == li && vL.y > uCut[i]) discard;
      for (int i = 0; i < ${MAXW}; i++) if (uW[i].w > 0. && distance(vB, uW[i].xyz) < uW[i].w) discard;
      float d = distance(vWp, uScan.xyz); if (d > uScan.w) discard;
      float f = pow(1. - abs(dot(normalize(vN), vE)), 2.2), edge = smoothstep(uScan.w - .03, uScan.w, d) * step(uScan.w, 1.4);
      gl_FragColor = vec4(mix(vec3(.08,.34,.55), vec3(.55,.85,1.), f) * (f * .8 + .07) + vec3(.5,.9,1.) * edge, 1.);
      #include <colorspace_fragment>
    }`,
});

// ---------------------------------------------------------------- 공용 기하: 한 번만 만든다

let shared;
function prepare(gltf) {
  if (shared) return shared;
  gltf.scene.updateMatrixWorld(true);
  const skins = []; gltf.scene.traverse(o => { if (o.isSkinnedMesh) skins.push(o); });
  const sk = skins[0].skeleton, idx = new Map(sk.bones.map((b, i) => [b.name, i])), rest = new Map(sk.bones.map((b, i) => [b.name, sk.boneInverses[i].clone().invert()]));
  const J = n => V().setFromMatrixPosition(rest.get(nm(n)));
  const limbOf = (bone, p) => { const g = regionOf(bone); return g.r === 'head' || g.r === 'neck' ? [5, p.y] : /arm|hand/i.test(g.r) ? [g.side === 'L' ? 1 : 2, Math.abs(p.x)] : g.side ? [g.side === 'L' ? 3 : 4, 1 - p.y] : [0, 0]; };
  const label = (g, boneAt) => { const p = g.attributes.position, l = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i += 3) { const b = boneAt(i); for (let k = 0; k < 3; k++) { _v.fromBufferAttribute(p, i + k); const [a, t] = limbOf(b, _v); l[(i + k) * 2] = a; l[(i + k) * 2 + 1] = t; } } g.setAttribute('limb', new T.BufferAttribute(l, 2)); return g; };
  const shell = mergeGeometries(skins.map((m, mi) => {
    const g = m.geometry.toNonIndexed(), n = g.attributes.position.count, c = new Float32Array(n * 3);
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'skinIndex', 'skinWeight'].includes(k)) g.deleteAttribute(k);
    g.setAttribute('color', new T.BufferAttribute(c, 3)); g.userData.joint = /Joint/.test(m.material.name); for (let i = 0; i < n; i++) c[i * 3] = g.userData.joint ? 1 : 0;
    return label(g, i => { const si = g.attributes.skinIndex, sw = g.attributes.skinWeight; let k = 0; for (let j = 1; j < 4; j++) if (sw.getComponent(i, j) > sw.getComponent(i, k)) k = j; return sk.bones[si.getComponent(i, k)].name; });
  }));
  const pieces = [], geos = [];
  let at = 0;
  for (const p of buildAnatomy(J)) {
    const g = mergeGeometries(p.geos.map(x => { x.computeVertexNormals(); const y = x.index ? x.toNonIndexed() : x; for (const k of Object.keys(y.attributes)) if (k !== 'position' && k !== 'normal') y.deleteAttribute(k); return y; }));
    const n = g.attributes.position.count, b = idx.get(nm(p.bone)), c = new T.Color(p.color), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { si[i * 4] = b; sw[i * 4] = 1; const f = 0.93 + ((i / 3 | 0) * 7919 % 13) / 90; col.set([c.r * f, c.g * f, c.b * f], i * 3); }
    g.setAttribute('skinIndex', new T.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(sw, 4)); g.setAttribute('color', new T.BufferAttribute(col, 3)); label(g, () => nm(p.bone)); if (p.id === 'penis') for (let i = 0; i < n; i++) g.attributes.limb.setX(i, 6);     // 6: 몸속 재질로는 그리지 않는다
    geos.push(g); pieces.push({ id: p.id, name: p.name, kind: p.kind, bone: nm(p.bone), color: p.color, start: at, count: n }); at += n;
  }
  return shared = { shell, guts: mergeGeometries(geos), pieces, rest, idx };
}

// ---------------------------------------------------------------- 마네킹

export class Body {
  constructor(gltf, { main = 0xd9bd8b, joint = 0x3d5a80 } = {}) {
    const S = prepare(gltf); this.S = S; this.root = new T.Group();
    const rig = clone(gltf.scene), skins = []; rig.traverse(o => { if (o.isSkinnedMesh) skins.push(o); });
    this.skeleton = skins[0].skeleton; const host = skins[0].parent; skins.forEach(m => m.removeFromParent());
    this.bones = Object.fromEntries(this.skeleton.bones.map(b => [b.name, b])); this.root.add(rig);
    this.u = { uW: { value: Array.from({ length: MAXW }, () => new T.Vector4(0, 0, 0, 0)) }, uCut: { value: [99, 99, 99, 99, 99, 99] }, uScan: { value: new T.Vector4(0, 0, 0, 0) }, uBulge: { value: new T.Vector4(0, 0, 0, 0) }, uFlesh: { value: new T.Color() }, uBlood: { value: new T.Color() } };
    const shell = S.shell.clone(), c = shell.attributes.color, a = new T.Color(main), b = new T.Color(joint); for (let i = 0; i < c.count; i++) { const k = c.getX(i) > 0.5 ? b : a; c.setXYZ(i, k.r, k.g, k.b); }
    const mk = (g, m, order = 0) => { const s = new T.SkinnedMesh(g, m); s.frustumCulled = false; s.castShadow = s.receiveShadow = true; s.renderOrder = order; host.add(s); s.bind(this.skeleton, new T.Matrix4()); return s; };
    this.outer = mk(shell, gore(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: T.DoubleSide }), this.u, 0));
    this.flesh = mk(shell, gore(new T.MeshStandardMaterial({ roughness: 0.32, side: T.DoubleSide }), this.u, 1));
    this.guts = mk(S.guts.clone(), gore(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, flatShading: true, side: T.DoubleSide, transparent: true }), this.u, 2), 3);
    this.glass = mk(shell, glassMat(this.u), 5);
    const rg = new T.BufferGeometry(), rp = S.pieces.find(p => p.id === 'penis'); rg.attributes = this.guts.geometry.attributes; rg.setDrawRange(rp.start, rp.count); this.rim = mk(rg, glassMat(this.u), 5); this.rim.castShadow = this.rim.receiveShadow = this.rim.visible = false;
    this.flesh.castShadow = this.guts.castShadow = this.glass.castShadow = this.glass.receiveShadow = false; this.flesh.visible = this.guts.visible = this.glass.visible = false;
    this.mixer = new T.AnimationMixer(rig); this.act = {};
    for (const k of ['Idle_Loop', 'Walk_Loop', 'Crouch_Idle_Loop', 'Crouch_Fwd_Loop']) { const clip = gltf.animations.find(x => x.name === k), x = this.act[k] = this.mixer.clipAction(clip); x.play(); x.paused = true; x.len = clip.duration; }
    this.flinch = []; this.wounds = 0; this.setGore(true); this.setPose({ x: 0, yaw: 0, c: 0, m: 0, ph: 0 });
  }
  setGore(on) { this.gore = on; this.u.uFlesh.value.set(on ? 0x8e1b16 : 0xb9b2a4); this.u.uBlood.value.set(on ? 0x4c0506 : 0x8f8777); }

  /// 게임을 새로 시작할 때 몸을 온전하게 되돌린다.
  heal() {
    this.u.uW.value.forEach(w => w.set(0, 0, 0, 0)); this.u.uCut.value.fill(99); this.u.uScan.value.w = this.u.uBulge.value.w = 0; this.wounds = 0; this.rag = null; this.flinch = [];
    this.guts.geometry.attributes.position.copy(this.S.guts.attributes.position).needsUpdate = true; this.flesh.visible = this.guts.visible = this.glass.visible = this.rim.visible = false; this.injury = null;
  }

  // ---- 자세. 같은 값이면 어느 기기에서나 같은 모습이 된다.
  setPose(p, z = 0, y = 0) {
    if (this.base) this.skeleton.bones.forEach((b, i) => { b.quaternion.copy(this.base[i].q); b.position.copy(this.base[i].p); });     // 지난 프레임의 보정(부상·조준·랙돌)을 걷어 낸다
    this.pose = p; const { c = 0, m = 0, ph = 0 } = p, w = { Idle_Loop: (1 - c) * (1 - m), Walk_Loop: (1 - c) * m, Crouch_Idle_Loop: c * (1 - m), Crouch_Fwd_Loop: c * m };
    for (const k in w) { const a = this.act[k]; a.setEffectiveWeight(w[k]); a.time = (ph * (k.includes('Idle') ? 1 : k.includes('Crouch') ? 1.5 : 1.25)) % a.len; }
    this.root.position.set(p.x, y, z); this.root.rotation.set(0, p.yaw || 0, 0); this.mixer.update(0);
    this.base ??= this.skeleton.bones.map(() => ({ q: Q(), p: V() })); this.skeleton.bones.forEach((b, i) => { this.base[i].q.copy(b.quaternion); this.base[i].p.copy(b.position); });
    const inj = this.injury; if (inj) this.#limp(inj, ph, m, c);
    this.root.updateMatrixWorld(true);
  }
  #limp(s, ph, m, c) {
    const B = this.bones, hip = B['DEF-hips'];
    for (const [k, sg] of [['L', 1], ['R', -1]]) {
      if (s.leg[k]) { const st = Math.sin(ph * 9.4) * m; hip.rotateZ(-sg * (0.05 + 0.1 * m)); hip.position.y += (s.leg[k] === 2 ? Math.abs(st) * 0.05 : Math.min(0, st) * 0.05);
        B['DEF-thigh' + k].rotateX(-0.25 * s.leg[k] * (1 - c)); B['DEF-shin' + k].rotateX(0.5 * s.leg[k] * (1 - c)); }
      if (s.arm[k]) { B['DEF-upper_arm' + k].rotateZ(sg * -0.1); B['DEF-forearm' + k].rotateX(-0.5); }
    }
  }
  /// 맞은 순간의 반사: 상체와 맞은 팔다리가 총알 방향으로 튕겼다가 돌아온다.
  hurt(bone, dir, power) { this.flinch.push({ bone, axis: V().crossVectors(UP, dir).normalize(), a: 0, v: power }); }
  tickFlinch(dt) {
    if (!this.flinch.length || this.rag) return;
    for (const f of this.flinch) { f.v += (-120 * f.a - 9 * f.v) * dt; f.a += f.v * dt; this.#turnWorld(this.bones[f.bone], f.axis, f.a); }
    this.flinch = this.flinch.filter(f => Math.abs(f.a) + Math.abs(f.v) > 0.01); this.root.updateMatrixWorld(true);
  }
  #turnWorld(b, axis, angle) { b.getWorldQuaternion(_q); _q.premultiply(_q2.setFromAxisAngle(axis, angle)); this.#setWorld(b, _q); }
  #setWorld(b, q) { b.parent.getWorldQuaternion(_q2); b.quaternion.copy(_q2.invert().multiply(q)); b.updateMatrixWorld(true); }
  at(name, out = V()) { return out.setFromMatrixPosition(this.bones[nm(name)].matrixWorld); }
  /// 관절에서 다음 관절로 향하는 방향을 정한다. base는 몸통이 돌아간 정도.
  #point(name, child, dir, base) {
    const r = this.S.rest, a = V().setFromMatrixPosition(r.get(name)), d0 = V().setFromMatrixPosition(r.get(child)).sub(a).normalize().applyQuaternion(base), rq = Q().setFromRotationMatrix(_m.extractRotation(r.get(name)));
    this.#setWorld(this.bones[name], Q().setFromUnitVectors(d0, dir).multiply(base).multiply(rq));
  }
  /// 손을 목표점에 갖다 댄다(위팔·아래팔 두 마디).
  reach(k, target, elbowHint) {
    const S = 'DEF-upper_arm' + k, E = 'DEF-forearm' + k, W = 'DEF-hand' + k, a = this.at(S), L1 = 0.274, L2 = 0.273, d = target.clone().sub(a), len = Math.min(d.length(), L1 + L2 - 0.004); d.normalize();
    const ca = (L1 * L1 + len * len - L2 * L2) / (2 * L1 * len), side = elbowHint.clone().addScaledVector(d, -elbowHint.dot(d)).normalize(), el = a.clone().addScaledVector(d, L1 * ca).addScaledVector(side, L1 * Math.sqrt(Math.max(0, 1 - ca * ca))), base = this.root.quaternion;
    this.#point(S, E, el.clone().sub(a).normalize(), base); this.#point(E, W, a.clone().addScaledVector(d, len).sub(el).normalize(), base);
  }

  /// 왼손을 펴서 받친다. f: 손끝 방향, n: 손바닥이 향하는 쪽. 손가락은 마디마다 n 쪽으로 굽는다. (기본 자세의 왼손: 손끝 +x, 손바닥 -y)
  cradle(f, n) {
    const M = Q().setFromRotationMatrix(_m.makeBasis(f, n.clone().negate(), V().crossVectors(n, f))), ax = V().crossVectors(f, n).normalize(), set = (name, curl) => { const k = nm(name); this.#setWorld(this.bones[k], Q().setFromAxisAngle(ax, curl).multiply(M).multiply(Q().setFromRotationMatrix(_m.extractRotation(this.S.rest.get(k))))); };
    set('DEF-hand.L', 0); for (const q of ['index', 'middle', 'ring', 'pinky']) [0.85, 1.75, 2.3].forEach((c, i) => set(`DEF-f_${q}.0${i + 1}.L`, c)); [0.5, 0.9].forEach((c, i) => set(`DEF-thumb.0${i + 2}.L`, c));
  }

  // ---- 피격 판정: 지금 자세의 겉껍질과 총알 길의 교차를 삼각형 단위로 구한다.
  trace(origin, dir) {
    const { outer, S } = this, g = outer.geometry, ray = new T.Raycaster(origin, dir); outer.boundingSphere = null; outer.geometry.boundingSphere ??= null; outer.updateMatrixWorld(true); this.skeleton.update();
    outer.computeBoundingSphere(); outer.computeBoundingBox(); const L = g.attributes.limb, P = g.attributes.position, cut = this.u.uCut.value;
    const hits = ray.intersectObject(outer, false).map(h => { const b = V(), w = h.face, t = new T.Triangle(...['a', 'b', 'c'].map(k => outer.getVertexPosition(w[k], V()).applyMatrix4(outer.matrixWorld))), bc = t.getBarycoord(h.point, V()) || V(1, 0, 0);
      ['a', 'b', 'c'].forEach((k, i) => b.addScaledVector(V().fromBufferAttribute(P, w[k]), bc.getComponent(i)));
      const li = L.getX(w.a), lt = li === 5 ? b.y : li > 2 ? 1 - b.y : Math.abs(b.x); return { d: h.distance, p: h.point, b, li, lt, bone: this.#boneOf(w.a) }; }).filter(h => !(h.li && h.lt > cut[h.li]));
    if (!hits.length) return null;
    const segs = [];
    for (const h of hits) { const last = segs[segs.length - 1]; const r = regionOf(h.bone); if (last && last.li === h.li && h.d - last.out.d < (h.li % 5 ? 0.16 : 0.42)) last.out = h; else segs.push({ li: h.li, in: h, out: h, bone: h.bone, r: r.r, side: r.side, t: h.lt }); }
    // 몸속: 조각은 뼈대에 고정돼 있으므로 총알 길을 뼈대의 기본 좌표로 옮겨 거리를 잰다
    const pieces = [], a = segs[0].in.d - 0.08, z = segs[segs.length - 1].out.d + 0.02, gp = S.guts.attributes.position;
    for (const p of S.pieces) {
      if (p.kind === 'deco') continue;
      const inv = _m.copy(this.bones[p.bone].matrixWorld).multiply(this.skeleton.boneInverses[S.idx.get(p.bone)]).invert(), A = origin.clone().addScaledVector(dir, a).applyMatrix4(inv), line = new T.Line3(A, origin.clone().addScaledVector(dir, z).applyMatrix4(inv)), q = V(), v = V(), c = V();
      const len = line.distance(); let best = 9, n = 0, t0 = 1, t1 = 0; c.set(0, 0, 0); const lim = S.guts.attributes.limb, L0 = lim.getX(p.start);
      for (let i = p.start; i < p.start + p.count; i++) { v.fromBufferAttribute(gp, i); if (L0 && lim.getY(i) > cut[L0]) continue; line.closestPointToPoint(v, true, q); const d = q.distanceTo(v); if (d < 0.024) { c.add(q); n++; const t = q.distanceTo(line.start) / len; t0 = Math.min(t0, t); t1 = Math.max(t1, t); } best = Math.min(best, d); }
      if (best > (p.kind === 'bone' ? 0.013 : 0.02)) continue;
      const m = c.divideScalar(n), R = v => v.toArray().map(x => +x.toFixed(4)), at = t => line.at(t, V()), d = +this.#axisDist(p, m, line).toFixed(4), s0 = a + t0 * (z - a), s1 = a + t1 * (z - a);
      // 두개골처럼 속이 빈 조각은 들어갈 때와 나올 때 따로 깨진다
      if (s1 - s0 > 0.06) { const h = (t0 + t1) / 2; pieces.push({ id: p.id, a: R(at(t0)), b: R(at(h)), d, s: s0 }, { id: p.id, a: R(at(h)), b: R(at(t1)), d, s: s1 }); } else pieces.push({ id: p.id, a: R(at(t0)), b: R(at(t1)), d, s: s0 });
    }
    pieces.sort((x, y) => x.s - y.s);
    return { segs: segs.map(s => ({ li: s.li, bone: s.bone, r: s.r, side: s.side, t: +s.t.toFixed(3), a: s.in.b.toArray(), b: s.out.b.toArray(), pa: s.in.p.toArray(), pb: s.out.p.toArray(), da: s.in.d, db: s.out.d })), pieces };
  }
  toWorld(bone) { return new T.Matrix4().copy(this.bones[bone].matrixWorld).multiply(this.skeleton.boneInverses[this.S.idx.get(bone)]); }
  #boneOf(i) { const g = this.outer.geometry.attributes, si = g.skinIndex, sw = g.skinWeight; let k = 0; for (let j = 1; j < 4; j++) if (sw.getComponent(i, j) > sw.getComponent(i, k)) k = j; return this.skeleton.bones[si.getComponent(i, k)].name; }
  /// 조각 단면의 중심에서 총알 길까지의 거리 = 정중앙을 맞았는지
  #axisDist(p, m, line) { const gp = this.S.guts.attributes.position, c = V(), v = V(); let n = 0; for (let i = p.start; i < p.start + p.count; i++) if (v.fromBufferAttribute(gp, i).distanceTo(m) < 0.03) { c.add(v); n++; } if (!n) return 1; c.divideScalar(n); return line.closestPointToPoint(c, true, v).distanceTo(c); }

  // ---- 손상
  addWound(b, r) { this.u.uW.value[this.wounds++ % MAXW].set(...b, r); this.flesh.visible = this.guts.visible = true; }
  /// 총알이 지나간 선분에서 반지름 r 안의 삼각형을 몸에서 떼어, 월드 좌표의 조각 재료로 돌려준다.
  tear(id, from, to, r) {
    const p = this.S.pieces.find(x => x.id === id), g = this.guts.geometry.attributes, a = g.position, seg = new T.Line3(V(...from), V(...to)), c = V(), t = V(), pos = [], col = [], M = this.toWorld(p.bone);
    for (let i = p.start; i < p.start + p.count; i += 3) { if (a.getY(i) < -10) continue; t.set(0, 0, 0); for (let k = 0; k < 3; k++) t.add(_v.fromBufferAttribute(a, i + k)); t.divideScalar(3); if (t.distanceTo(seg.closestPointToPoint(t, true, c)) > r) continue;
      for (let k = 0; k < 3; k++) { _v.fromBufferAttribute(a, i + k).applyMatrix4(M); pos.push(_v.x, _v.y, _v.z); col.push(g.color.getX(i + k), g.color.getY(i + k), g.color.getZ(i + k)); a.setXYZ(i + k, 0, -50, 0); } }
    a.needsUpdate = true; return { pos, col, color: p.color, kind: p.kind, name: p.name, a: seg.start.applyMatrix4(M), b: seg.end.applyMatrix4(M) };
  }
  /// 자른다. 잘려 나간 부분은 지금 자세 그대로 굳힌 덩어리로 돌려준다.
  sever(limb, t) {
    const li = LIMB[limb], grp = new T.Group(), wp = V(); this.skeleton.update(); let n = 0;
    const layers = [this.outer, this.flesh, this.guts].map((m, layer) => { const g = m.geometry.attributes, pos = [], nor = [], col = [], cut = t + [0, 0.006, -0.03][layer];
      for (let i = 0; i < g.position.count; i += 3) { if (g.limb.getX(i) !== li || Math.min(g.limb.getY(i), g.limb.getY(i + 1), g.limb.getY(i + 2)) < cut || g.position.getY(i) < -10) continue;
        for (let k = 0; k < 3; k++) { m.getVertexPosition(i + k, wp).applyMatrix4(m.matrixWorld); pos.push(wp.x, wp.y, wp.z); if (layer === 1) col.push(...this.u.uFlesh.value.toArray()); else col.push(g.color.getX(i + k), g.color.getY(i + k), g.color.getZ(i + k)); } }
      return { pos, col, nor }; });
    const c = V(), P = layers[0].pos; for (let i = 0; i < P.length; i += 3) { c.x += P[i]; c.y += P[i + 1]; c.z += P[i + 2]; n++; } if (!n) return null; c.divideScalar(n);
    layers.forEach((l, i) => { if (!l.pos.length) return; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(l.pos, 3).applyMatrix4(new T.Matrix4().makeTranslation(-c.x, -c.y, -c.z))); g.setAttribute('color', new T.Float32BufferAttribute(l.col, 3)); g.computeVertexNormals(); if (i === 1) for (let k = 0, q = g.attributes.position, w = g.attributes.normal; k < q.count; k++) q.setXYZ(k, q.getX(k) - w.getX(k) * 0.007, q.getY(k) - w.getY(k) * 0.007, q.getZ(k) - w.getZ(k) * 0.007);
      const m = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: i ? 0.35 : 0.55, side: i ? T.DoubleSide : T.FrontSide, transparent: true })); m.renderOrder = 3; m.castShadow = !i; grp.add(m); });
    // 껍질 안쪽 면은 살색으로
    const inner = new T.Mesh(grp.children[0].geometry, new T.MeshStandardMaterial({ color: this.u.uFlesh.value, roughness: 0.35, side: T.BackSide, transparent: true })); inner.renderOrder = 3; grp.add(inner);
    grp.position.copy(c); this.u.uCut.value[li] = Math.min(this.u.uCut.value[li], t); this.flesh.visible = this.guts.visible = true;
    return grp;
  }
  stump(limb) { const t = this.u.uCut.value[LIMB[limb]], k = limb.slice(-1), sg = k === 'L' ? 1 : -1; const [bone, b] = limb === 'neck' ? ['DEF-neck', V(0, t, -0.02)] : limb.startsWith('arm') ? [t > 0.466 ? (t > 0.739 ? 'DEF-hand' + k : 'DEF-forearm' + k) : 'DEF-upper_arm' + k, V(sg * t, 1.441, -0.067)] : [1 - t < 0.532 ? (1 - t < 0.11 ? 'DEF-foot' + k : 'DEF-shin' + k) : 'DEF-thigh' + k, V(sg * 0.089, 1 - t, 0)];
    return b.applyMatrix4(this.toWorld(bone)); }
  scan(center, r) { this.u.uScan.value.set(center.x, center.y, center.z, r); this.glass.visible = this.rim.visible = r > 0; if (r > 0) this.guts.visible = true; else this.guts.visible = this.flesh.visible = this.wounds > 0 || this.u.uCut.value.some(c => c < 99); }

  // ---- 랙돌
  collapse(point, dir, power, wallZ) { this.rag = new Ragdoll(this, point, dir, power, wallZ); }
  tick(dt) { this.rag.step(dt); this.rag.apply(); }
  basis(name, q) { const rq = Q().setFromRotationMatrix(_m.extractRotation(this.S.rest.get(name))); this.#setWorld(this.bones[name], q.clone().multiply(rq)); }
  pointBone(a, b, dir, base) { this.#point(a, b, dir, base); }
}

// ---------------------------------------------------------------- 관절 물리 (Verlet)

const NODES = { hip: 'DEF-hips', chest: 'DEF-spine003', neck: 'DEF-neck', head: null, sL: 'DEF-upper_armL', eL: 'DEF-forearmL', wL: 'DEF-handL', sR: 'DEF-upper_armR', eR: 'DEF-forearmR', wR: 'DEF-handR', tL: 'DEF-thighL', kL: 'DEF-shinL', aL: 'DEF-footL', oL: 'DEF-toeL', tR: 'DEF-thighR', kR: 'DEF-shinR', aR: 'DEF-footR', oR: 'DEF-toeR' };
const RAD = { hip: 0.11, chest: 0.13, neck: 0.07, head: 0.09, sL: 0.07, sR: 0.07, tL: 0.09, tR: 0.09, kL: 0.06, kR: 0.06, aL: 0.05, aR: 0.05, oL: 0.025, oR: 0.025 };
const LINKS = 'hip-chest chest-neck hip-neck neck-head chest-head sL-sR neck-sL neck-sR chest-sL chest-sR hip-sL hip-sR tL-tR hip-tL hip-tR chest-tL chest-tR sL-tR sR-tL sL-tL sR-tR sL-eL eL-wL sR-eR eR-wR tL-kL kL-aL aL-oL tR-kR kR-aR aR-oR kL-oL kR-oR'.split(' ').map(s => s.split('-'));
const SPREAD = [['head', 'sL', 0.2], ['head', 'sR', 0.2], ['kL', 'kR', 0.13], ['aL', 'aR', 0.1], ['tL', 'aL', 0.32], ['tR', 'aR', 0.32], ['wL', 'sL', 0.16], ['wR', 'sR', 0.16], ['wL', 'chest', 0.16], ['wR', 'chest', 0.16], ['eL', 'hip', 0.17], ['eR', 'hip', 0.17], ['kL', 'chest', 0.32], ['kR', 'chest', 0.32]];

class Ragdoll {
  constructor(body, point, dir, power, wallZ) {
    this.body = body; this.wall = wallZ; this.acc = 0; this.age = 0; this.n = {}; body.root.updateMatrixWorld(true);
    for (const k in NODES) { const p = k === 'head' ? V(0, 1.75, 0).applyMatrix4(_m.copy(body.bones['DEF-head'].matrixWorld).multiply(body.skeleton.boneInverses[body.S.idx.get('DEF-head')])) : body.at(NODES[k]); this.n[k] = { p, o: p.clone(), s: p.clone(), r: RAD[k] || 0.045 }; }
    this.rest = LINKS.map(([a, b]) => this.n[a].p.distanceTo(this.n[b].p));
    for (const k in this.n) { const x = this.n[k], w = Math.exp(-x.p.distanceToSquared(point) * 14); x.o.addScaledVector(dir, -power * (0.12 + w) / 120); x.o.y -= power * w * 0.18 / 120; }
    this.hold = 0.55;             // 힘이 풀리기까지: 바로 무너지지 않고 잠깐 버틴다
  }
  step(dt) { this.acc = Math.min(this.acc + dt, 0.05); while (this.acc > 1 / 120) { this.#sub(1 / 120); this.acc -= 1 / 120; } }
  #sub(h) {
    this.age += h; const N = this.n, d = V(), stiff = Math.max(0, 1 - this.age / this.hold) ** 2 * 0.12;
    for (const k in N) { const x = N[k]; d.subVectors(x.p, x.o).multiplyScalar(0.996); x.o.copy(x.p); x.p.add(d); x.p.y -= 9.8 * h * h; if (stiff && /^[tkao]|hip/.test(k)) { d.subVectors(x.s, x.p); x.p.y += d.y * stiff; } }
    for (let it = 0; it < 10; it++) {
      LINKS.forEach(([a, b], i) => { const A = N[a].p, B = N[b].p, l = d.subVectors(B, A).length() || 1e-5, f = (l - this.rest[i]) / l / 2; A.addScaledVector(d, f); B.addScaledVector(d, -f); });
      for (const [a, b, m] of SPREAD) { const A = N[a].p, B = N[b].p, l = d.subVectors(B, A).length() || 1e-5; if (l < m) { const f = (l - m) / l / 2; A.addScaledVector(d, f); B.addScaledVector(d, -f); } }
      // 무릎과 팔꿈치는 반대로 꺾이지 않는다
      const f = this.#frame(N.tL.p, N.tR.p, N.hip.p, N.chest.p).z;
      for (const k of 'LR') { d.addVectors(N['t' + k].p, N['a' + k].p).multiplyScalar(0.5); const e = d.sub(N['k' + k].p).dot(f); if (e > -0.01) { N['k' + k].p.addScaledVector(f, (e + 0.01) * 0.5); N['t' + k].p.addScaledVector(f, -(e + 0.01) * 0.2); N['a' + k].p.addScaledVector(f, -(e + 0.01) * 0.2); } }
      for (const k in N) { const x = N[k]; if (x.p.y < x.r) { x.p.y = x.r; x.o.x += (x.p.x - x.o.x) * 0.09; x.o.z += (x.p.z - x.o.z) * 0.09; } const s = Math.sign(this.wall), lim = Math.abs(this.wall) + 0.06 + x.r; if (x.p.y < 2.2 && Math.abs(x.p.x) < 2.1 && x.p.z * s < lim) { x.p.z = lim * s; } }
    }
  }
  #frame(l, r, lo, hi) { const x = V().subVectors(l, r).normalize(), y = V().subVectors(hi, lo), z = V().crossVectors(x, y).normalize(); y.crossVectors(z, x).normalize(); return { x, y, z, q: Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)) }; }
  apply() {
    const N = this.n, B = this.body, H = this.#frame(N.tL.p, N.tR.p, N.hip.p, N.chest.p).q, C = this.#frame(N.sL.p, N.sR.p, N.chest.p, N.neck.p).q, hip = B.bones['DEF-hips'];
    hip.position.copy(hip.parent.worldToLocal(N.hip.p.clone())); hip.updateMatrixWorld(true);
    B.basis('DEF-hips', H); B.basis('DEF-spine001', H.clone().slerp(C, 0.3)); B.basis('DEF-spine002', H.clone().slerp(C, 0.65)); B.basis('DEF-spine003', C);
    const hd = V().subVectors(N.head.p, N.neck.p).normalize(), hq = Q().setFromUnitVectors(V(0, 1, 0).applyQuaternion(C), hd).multiply(C); B.basis('DEF-neck', C.clone().slerp(hq, 0.6)); B.basis('DEF-head', hq);
    const dir = (a, b) => V().subVectors(N[b].p, N[a].p).normalize();
    for (const k of 'LR') { B.basis('DEF-shoulder' + k, C); B.pointBone('DEF-upper_arm' + k, 'DEF-forearm' + k, dir('s' + k, 'e' + k), C); B.pointBone('DEF-forearm' + k, 'DEF-hand' + k, dir('e' + k, 'w' + k), C);
      B.pointBone('DEF-thigh' + k, 'DEF-shin' + k, dir('t' + k, 'k' + k), H); B.pointBone('DEF-shin' + k, 'DEF-foot' + k, dir('k' + k, 'a' + k), H); B.pointBone('DEF-foot' + k, 'DEF-toe' + k, dir('a' + k, 'o' + k), H); }
  }
}
