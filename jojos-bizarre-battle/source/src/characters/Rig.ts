import * as THREE from 'three';
import { BodySpec, BoneName, BONES } from '../types';
import { outline, toon, standMat, standDepth, standOutline } from '../rendering/Materials';

/**
 * 관절 목각인형 모델 + 리깅.
 * 몸통·팔·다리는 하나의 Skeleton 에 묶인 SkinnedMesh 이고, 관절 부위는 두 본 사이를 부드럽게 블렌딩해요.
 * 머리·손·발·골반·장식은 각 본에 붙은 단단한(rigid) 부품이에요.
 * 캐릭터는 +Z 를 바라보고, 왼쪽은 +X 예요.
 */
export interface RigModel {
  root: THREE.Group;                       // 이 그룹을 움직이면 모델 전체가 움직여요
  bones: Record<BoneName, THREE.Bone>;
  rest: Record<BoneName, THREE.Vector3>;   // 본의 기본 위치(엉덩이 높이 조절용)
  meshes: THREE.Mesh[];
  materials: THREE.Material[];             // 스탠드 페이드용
  height: number;
}

type MatSet = { body: THREE.Material; joint: THREE.Material; accent: THREE.Material; line: THREE.Material | null; depth: boolean };

export function buildRig(spec: BodySpec, mode: 'toon' | 'stand' = 'toon', standColor = 0xffffff, opacity = 0.6, glow = 0.6): RigModel {
  const H = spec.height, bulk = spec.bulk, sw = 0.36 * spec.shoulder * H / 1.8;
  const legLen = H * spec.leg, ul = legLen * 0.5, ll = legLen * 0.44;
  const torso = H * 0.32, ua = H * 0.18, la = H * 0.16;
  const root = new THREE.Group();

  // ── 본 구성 ─────────────────────────────
  const mk = (name: BoneName, parent: THREE.Object3D, x: number, y: number, z = 0) => {
    const b = new THREE.Bone(); b.name = name; b.position.set(x, y, z); parent.add(b); return b;
  };
  const hips = mk('hips', root, 0, legLen + 0.03);
  const spine = mk('spine', hips, 0, torso * 0.28);
  const chest = mk('chest', spine, 0, torso * 0.34);
  const neck = mk('neck', chest, 0, torso * 0.38);
  const head = mk('head', neck, 0, H * 0.045);
  const lS = mk('leftShoulder', chest, sw * 0.45, torso * 0.3), rS = mk('rightShoulder', chest, -sw * 0.45, torso * 0.3);
  const lUA = mk('leftUpperArm', lS, sw * 0.55, 0), rUA = mk('rightUpperArm', rS, -sw * 0.55, 0);
  const lLA = mk('leftLowerArm', lUA, 0, -ua), rLA = mk('rightLowerArm', rUA, 0, -ua);
  const lH = mk('leftHand', lLA, 0, -la), rH = mk('rightHand', rLA, 0, -la);
  const hw = 0.1 * H / 1.8 * Math.max(0.9, bulk);
  const lUL = mk('leftUpperLeg', hips, hw, -0.04), rUL = mk('rightUpperLeg', hips, -hw, -0.04);
  const lLL = mk('leftLowerLeg', lUL, 0, -ul), rLL = mk('rightLowerLeg', rUL, 0, -ul);
  const lF = mk('leftFoot', lLL, 0, -ll), rF = mk('rightFoot', rLL, 0, -ll);
  const bones = { hips, spine, chest, neck, head, leftShoulder: lS, rightShoulder: rS, leftUpperArm: lUA, rightUpperArm: rUA, leftLowerArm: lLA, rightLowerArm: rLA, leftHand: lH, rightHand: rH, leftUpperLeg: lUL, rightUpperLeg: rUL, leftLowerLeg: lLL, rightLowerLeg: rLL, leftFoot: lF, rightFoot: rF } as Record<BoneName, THREE.Bone>;
  const rest = {} as Record<BoneName, THREE.Vector3>;
  for (const n of BONES) rest[n] = bones[n].position.clone();
  root.updateMatrixWorld(true);
  const skeleton = new THREE.Skeleton(BONES.map((n) => bones[n]));
  const idx = (b: THREE.Bone) => skeleton.bones.indexOf(b);

  // ── 재질 ────────────────────────────────
  const materials: THREE.Material[] = [];
  let mats: MatSet;
  if (mode === 'toon') {
    mats = { body: toon(spec.wood, { rim: 0.3, spec: 0.3 }), joint: toon(spec.joint, { rim: 0.5, spec: 0.6 }), accent: toon(spec.accent, { rim: 0.35, spec: 0.15 }), line: outline(0.016 * H / 1.8), depth: false };
  } else {
    const a = standMat(standColor, opacity, glow), j = standMat(new THREE.Color(standColor).offsetHSL(0, 0, 0.2).getHex(), opacity + 0.1, glow + 0.3), c = standMat(spec.accent, opacity + 0.05, glow);
    materials.push(a, j, c);
    mats = { body: a, joint: j, accent: c, line: standOutline(standColor), depth: true };
    materials.push(mats.line!);
  }
  const meshes: THREE.Mesh[] = [];

  const finish = (m: THREE.Mesh, skinned: boolean, line = true) => {
    m.castShadow = mode === 'toon';
    meshes.push(m);
    const geo = m.geometry;
    const twin = (mat: THREE.Material, order: number) => {
      const t = skinned ? new THREE.SkinnedMesh(geo, mat) : new THREE.Mesh(geo, mat);
      if (skinned) { (t as THREE.SkinnedMesh).bind(skeleton, (m as THREE.SkinnedMesh).bindMatrix); }
      t.renderOrder = order;
      t.frustumCulled = false;
      return t;
    };
    const parent = m.parent ?? root;
    if (mats.depth) { const d = twin(standDepth, 9); parent.add(d); m.renderOrder = 10; }
    if (line && mats.line) parent.add(twin(mats.line, mats.depth ? 11 : 0));
    m.frustumCulled = false;
  };

  // 세로 체인(본들이 같은 x,z 위에 일렬)에 스킨된 회전체 튜브를 만들어요.
  const tube = (chain: THREE.Bone[], y0: number, y1: number, r: (t: number) => number, mat: THREE.Material, sx = 1, sz = 1, seg = 14) => {
    const wp = chain.map((b) => b.getWorldPosition(new THREE.Vector3()));
    const pts: THREE.Vector2[] = [];
    const N = 22;
    for (let i = 0; i <= N; i++) { const t = i / N; pts.push(new THREE.Vector2(Math.max(0.001, r(t)), y0 + (y1 - y0) * t)); }
    const g = new THREE.LatheGeometry(pts, seg);
    g.scale(sx, 1, sz);
    g.translate(wp[0].x, 0, wp[0].z);
    // 2본 체인(위 본 → 아래 본). 관절 높이 근처에서만 두 본을 섞어 부드럽게 휘어요.
    const pos = g.attributes.position, n = pos.count;
    const si = new Uint16Array(n * 4), swt = new Float32Array(n * 4);
    const jointY = wp[1].y, blend = 0.05 * H;
    for (let v = 0; v < n; v++) {
      const w = THREE.MathUtils.smoothstep(pos.getY(v), jointY - blend, jointY + blend); // 1 = 위 본
      si[v * 4] = idx(chain[0]); si[v * 4 + 1] = idx(chain[1]);
      swt[v * 4] = w; swt[v * 4 + 1] = 1 - w;
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(swt, 4));
    const m = new THREE.SkinnedMesh(g, mat);
    root.add(m);
    m.bind(skeleton);
    finish(m, true);
    return m;
  };

  const rigid = (bone: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, line = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    bone.add(m);
    finish(m, false, line);
    return m;
  };
  const sph = (r: number, sx = 1, sy = 1, sz = 1) => { const g = new THREE.SphereGeometry(r, 18, 14); g.scale(sx, sy, sz); return g; };

  // ── 몸통(골반→가슴, 하나의 스킨 메시: 허리가 유연하게 휘어요) ──
  const hY = hips.getWorldPosition(new THREE.Vector3()).y, nY = neck.getWorldPosition(new THREE.Vector3()).y;
  const tw = 0.15 * H / 1.8 * bulk;
  // 하체→상체 순서. 아래쪽(골반)이 체인의 부모예요.
  tubeTorso();
  function tubeTorso() {
    const chain = [hips, spine, chest];
    const wp = chain.map((b) => b.getWorldPosition(new THREE.Vector3()).y);
    const y0 = hY - 0.06 * H, y1 = nY - 0.01;
    const N = 24, pts: THREE.Vector2[] = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      // 골반 - 잘록한 허리 - 넓은 가슴 - 어깨로 좁아지는 실루엣
      const r = tw * (0.95 - 0.28 * Math.sin(Math.min(1, t / 0.45) * Math.PI) * (t < 0.45 ? 1 : 0) + (t > 0.4 ? 0.32 * Math.sin(((t - 0.4) / 0.6) * Math.PI * 0.75) * spec.shoulder : 0)) * (t > 0.92 ? 1 - (t - 0.92) * 6 : 1);
      pts.push(new THREE.Vector2(Math.max(0.01, r), y0 + (y1 - y0) * t));
    }
    const g = new THREE.LatheGeometry(pts, 18);
    g.scale(1.25, 1, 0.78);
    const pos = g.attributes.position, n = pos.count;
    const si = new Uint16Array(n * 4), swt = new Float32Array(n * 4);
    const bl = 0.06 * H;
    for (let v = 0; v < n; v++) {
      const y = pos.getY(v);
      // 0: hips, 1: spine, 2: chest  (아래→위)
      let k = 0; if (y > wp[1]) k = 1; if (y > wp[2]) k = 2;
      let a = k, b = k, w = 0;
      if (k < 2 && wp[k + 1] - y < bl) { b = k + 1; w = 0.5 * (1 - (wp[k + 1] - y) / bl); }
      else if (k > 0 && y - wp[k] < bl) { b = k - 1; w = 0.5 * (1 - (y - wp[k]) / bl); }
      si[v * 4] = idx(chain[a]); si[v * 4 + 1] = idx(chain[b]);
      swt[v * 4] = 1 - w; swt[v * 4 + 1] = w;
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(swt, 4));
    const m = new THREE.SkinnedMesh(g, mats.body);
    root.add(m); m.bind(skeleton); finish(m, true);
  }

  // 골반 블록과 허리 관절 구슬
  rigid(hips, sph(tw * 1.05, 1.25, 0.7, 0.85), mats.body, 0, -0.03 * H, 0);
  rigid(spine, sph(tw * 0.62), mats.joint, 0, -0.01, 0, false);
  // 목과 머리(얼굴 없는 달걀형 머리 + 목 관절)
  rigid(neck, new THREE.CylinderGeometry(0.035 * H / 1.8 * bulk, 0.045 * H / 1.8 * bulk, H * 0.06, 10), mats.body, 0, 0.01, 0);
  rigid(neck, sph(0.04 * H / 1.8 * bulk), mats.joint, 0, -0.012, 0, false);
  const hr = 0.105 * H / 1.8 * spec.head;
  rigid(head, sph(hr, 0.88, 1.12, 0.98), mats.body, 0, hr * 0.95, 0.008);
  // 이마 장식선(방향 표시)
  rigid(head, new THREE.TorusGeometry(hr * 0.9, hr * 0.07, 6, 28), mats.accent, 0, hr * 1.3, 0.008, false).rotation.set(Math.PI / 2 - 0.12, 0, 0);
  // 얼굴 방향을 알 수 있게 눈 자리에 얕은 홈 두 개
  for (const s of [1, -1]) rigid(head, sph(hr * 0.13, 1.2, 0.6, 0.5), mats.joint, s * hr * 0.33, hr * 0.98, hr * 0.86, false);

  // 팔과 다리(어깨→손, 엉덩이→발 체인)
  const limbR = (t: number, r0: number, r1: number) => r0 + (r1 - r0) * t;
  for (const side of [1, -1]) {
    const S = side > 0 ? 'left' : 'right';
    const UA = bones[`${S}UpperArm` as BoneName], LA = bones[`${S}LowerArm` as BoneName], HAND = bones[`${S}Hand` as BoneName];
    const UL = bones[`${S}UpperLeg` as BoneName], LL = bones[`${S}LowerLeg` as BoneName], FOOT = bones[`${S}Foot` as BoneName];
    const sY = UA.getWorldPosition(new THREE.Vector3()).y, eY = LA.getWorldPosition(new THREE.Vector3()).y, wY = HAND.getWorldPosition(new THREE.Vector3()).y;
    const ar = 0.045 * H / 1.8 * bulk;
    // 위팔 - 팔꿈치 - 아래팔(나무 마디처럼 볼록) 하나의 스킨 메시
    tube([UA, LA], wY + 0.01, sY - 0.01, (t) => {
      const lower = t < (eY - wY) / (sY - wY);
      const tt = lower ? t / ((eY - wY) / (sY - wY)) : (t - (eY - wY) / (sY - wY)) / (1 - (eY - wY) / (sY - wY));
      return (lower ? limbR(tt, ar * 0.62, ar * 0.95) : limbR(tt, ar * 0.8, ar * 1.12)) * (0.82 + 0.18 * Math.sin(tt * Math.PI));
    }, mats.body);
    rigid(UA, sph(ar * 1.25), mats.joint, 0, 0, 0, false);     // 어깨 구슬
    rigid(LA, sph(ar * 0.9), mats.joint, 0, 0, 0, false);      // 팔꿈치 구슬
    rigid(HAND, sph(ar * 0.65), mats.joint, 0, 0.005, 0, false); // 손목 구슬
    // 손: 둥근 벙어리장갑 + 엄지
    const hand = rigid(HAND, sph(ar * 0.95, 0.75, 1.3, 1.05), mats.body, 0, -ar * 1.05, 0.004);
    rigid(hand, sph(ar * 0.38, 1, 1.4, 1), mats.body, side * ar * 0.55, ar * 0.25, ar * 0.45, false);

    const hipY = UL.getWorldPosition(new THREE.Vector3()).y, kY = LL.getWorldPosition(new THREE.Vector3()).y, aY = FOOT.getWorldPosition(new THREE.Vector3()).y;
    const lr = 0.068 * H / 1.8 * bulk;
    tube([UL, LL], aY + 0.02, hipY + 0.03, (t) => {
      const k = (kY - aY) / (hipY - aY);
      const lower = t < k;
      const tt = lower ? t / k : (t - k) / (1 - k);
      return (lower ? limbR(tt, lr * 0.55, lr * 0.9) : limbR(tt, lr * 0.85, lr * 1.12)) * (0.84 + 0.16 * Math.sin(tt * Math.PI));
    }, mats.body);
    rigid(LL, sph(lr * 0.82), mats.joint, 0, 0, 0, false);    // 무릎 구슬
    rigid(UL, sph(lr * 0.95), mats.joint, 0, 0, 0, false);    // 고관절 구슬
    rigid(FOOT, sph(lr * 0.55), mats.joint, 0, 0, 0, false);  // 발목 구슬
    // 발: 앞으로 길쭉한 블록
    const fg = new THREE.CapsuleGeometry(lr * 0.5, lr * 1.6, 4, 10); fg.rotateX(Math.PI / 2); fg.scale(1, 0.62, 1);
    rigid(FOOT, fg, mats.body, 0, -lr * 0.42, lr * 0.65);
  }

  // ── 캐릭터 고유 장식 ───────────────────
  const A = mats.accent, J = mats.joint, B = mats.body;
  for (const e of spec.extras) {
    switch (e) {
      case 'scarf': {
        rigid(neck, new THREE.TorusGeometry(0.06 * H / 1.8 * bulk, 0.028 * H / 1.8, 8, 16), A, 0, 0.0, 0).rotation.x = Math.PI / 2;
        const tail = rigid(chest, new THREE.BoxGeometry(0.06, 0.32 * H / 1.8, 0.02), A, 0.06, torso * 0.42, -tw * 0.85);
        tail.rotation.set(0.35, 0, 0.12);
        break;
      }
      case 'cape': case 'coat': {
        const long = e === 'coat';
        const g = new THREE.CylinderGeometry(tw * 1.05, tw * (long ? 1.7 : 1.5), (long ? 0.62 : 0.5) * H, 16, 1, true, Math.PI * (long ? 0.2 : 0.5), Math.PI * (long ? 1.6 : 1));
        g.translate(0, -(long ? 0.31 : 0.25) * H, 0);
        const c = rigid(chest, g, A, 0, torso * 0.36, -0.01);
        (c.material as THREE.Material).side = THREE.DoubleSide;
        c.scale.set(1.25, 1, 0.9);
        break;
      }
      case 'sash': { const s2 = rigid(spine, new THREE.TorusGeometry(tw * 1.0, 0.03 * H / 1.8, 6, 20), A); s2.rotation.x = Math.PI / 2; s2.scale.set(1.2, 0.8, 1); break; }
      case 'belt': { const b2 = rigid(hips, new THREE.TorusGeometry(tw * 1.08, 0.022 * H / 1.8, 6, 20), A, 0, 0.0, 0); b2.rotation.x = Math.PI / 2; b2.scale.set(1.2, 0.8, 1); break; }
      case 'hat': {
        rigid(head, new THREE.CylinderGeometry(hr * 0.78, hr * 0.85, hr * 0.7, 18), A, 0, hr * 2.0, 0);
        rigid(head, new THREE.CylinderGeometry(hr * 1.45, hr * 1.45, hr * 0.06, 24), A, 0, hr * 1.68, 0);
        break;
      }
      case 'crest': rigid(head, new THREE.ConeGeometry(hr * 0.22, hr * 0.9, 4), A, 0, hr * 2.1, -hr * 0.1).rotation.x = -0.4; break;
      case 'horns': for (const s of [1, -1]) rigid(head, new THREE.ConeGeometry(hr * 0.13, hr * 0.8, 8), J, s * hr * 0.55, hr * 1.85, 0).rotation.z = -s * 0.5; break;
      case 'visor': rigid(head, new THREE.BoxGeometry(hr * 1.6, hr * 0.28, hr * 0.3), A, 0, hr * 1.05, hr * 0.78); break;
      case 'pads': for (const s of [1, -1]) rigid(s > 0 ? lUA : rUA, sph(0.075 * H / 1.8 * bulk, 1.3, 0.75, 1.15), A, s * 0.02, 0.03, 0); break;
      case 'gauntlet': for (const s of [1, -1]) rigid(s > 0 ? lLA : rLA, new THREE.CylinderGeometry(0.058 * H / 1.8 * bulk, 0.05 * H / 1.8 * bulk, la * 0.55, 10), A, 0, -la * 0.6, 0); break;
      case 'kneepads': for (const s of [1, -1]) rigid(s > 0 ? lLL : rLL, sph(0.07 * H / 1.8 * bulk, 1, 1.1, 0.8), A, 0, 0, 0.03); break;
      case 'mohawk': for (let i = 0; i < 5; i++) rigid(head, new THREE.ConeGeometry(hr * 0.16, hr * (0.55 + 0.1 * Math.sin(i)), 5), A, 0, hr * 1.85 - Math.abs(i - 2) * hr * 0.12, hr * (0.5 - i * 0.28)).rotation.x = -0.3 - i * 0.18; break;
      case 'topknot': rigid(head, sph(hr * 0.35), A, 0, hr * 2.0, -hr * 0.35); break;
      case 'collar': { const c2 = rigid(chest, new THREE.CylinderGeometry(0.1 * H / 1.8 * bulk, 0.13 * H / 1.8 * bulk, 0.1 * H / 1.8, 14, 1, true), A, 0, torso * 0.42, 0); (c2.material as THREE.Material).side = THREE.DoubleSide; break; }
      case 'wings': for (const s of [1, -1]) { const w2 = rigid(chest, new THREE.ConeGeometry(0.12, 0.7 * H / 1.8, 3), A, s * 0.12, torso * 0.2, -tw); w2.rotation.set(-0.6, 0, -s * 1.0); } break;
      case 'tail': { let p: THREE.Object3D = hips; for (let i = 0; i < 4; i++) { const t2 = rigid(p, new THREE.ConeGeometry(0.07 * (1 - i * 0.2) * H / 1.8, 0.28 * H / 1.8, 8), B, 0, i === 0 ? -0.02 : -0.12 * H / 1.8, i === 0 ? -tw : -0.06); t2.rotation.x = i === 0 ? -2.2 : 0.25; p = t2; } break; }
      case 'jaw': rigid(head, new THREE.ConeGeometry(hr * 0.5, hr * 1.4, 6), B, 0, hr * 0.7, hr * 1.0).rotation.x = Math.PI / 2; break;
      case 'spikes': for (let i = 0; i < 4; i++) rigid(chest, new THREE.ConeGeometry(0.03, 0.14, 6), J, (i - 1.5) * 0.06, torso * 0.2, -tw * 0.9).rotation.x = -1.9; break;
      case 'halo': rigid(head, new THREE.TorusGeometry(hr * 0.9, hr * 0.05, 6, 30), J, 0, hr * 2.4, -hr * 0.2, false).rotation.x = Math.PI / 2.4; break;
      case 'fins': for (const s of [1, -1]) rigid(s > 0 ? lLA : rLA, new THREE.ConeGeometry(0.03, 0.18 * H / 1.8, 4), A, s * 0.05, -la * 0.4, -0.02).rotation.z = s * 1.2; break;
    }
  }

  return { root, bones, rest, meshes, materials, height: H };
}
