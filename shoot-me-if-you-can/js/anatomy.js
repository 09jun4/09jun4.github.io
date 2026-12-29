// 몸속 뼈와 장기. 마네킹의 기본 자세(T포즈, 미터, +z가 앞, +x가 왼쪽) 좌표에 맞춰 만든다.
// 조각마다 뼈대 하나에 고정되므로, 맞은 지점의 삼각형만 떼어 내면 그대로 "부서진 뼈"가 된다.
import * as T from 'three';

const V = (x, y, z) => new T.Vector3(x, y, z);
const BONE = 0xe9dfc6, BONE2 = 0xd6c8a8;

/// 점들을 따라가는 관. radii는 점마다의 굵기.
function tube(points, radii, sides = 7) {
  const curve = new T.CatmullRomCurve3(points), n = Math.max(6, Math.ceil(curve.getLength() / 0.018)), pos = [], idx = [];
  const fr = curve.computeFrenetFrames(n);
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = curve.getPointAt(t), f = t * (radii.length - 1), k = Math.min(radii.length - 2, f | 0), r = T.MathUtils.lerp(radii[k], radii[k + 1], T.MathUtils.smoothstep(f - k, 0, 1));
    for (let j = 0; j < sides; j++) { const a = j / sides * Math.PI * 2; pos.push(...p.clone().addScaledVector(fr.normals[i], Math.cos(a) * r).addScaledVector(fr.binormals[i], Math.sin(a) * r).toArray()); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < sides; j++) { const a = i * sides + j, b = i * sides + (j + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
  for (const [ring, flip] of [[0, 0], [n, 1]]) for (let j = 1; j < sides - 1; j++) { const b = ring * sides; flip ? idx.push(b, b + j, b + j + 1) : idx.push(b, b + j + 1, b + j); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}
function blob(c, r, detail = 2, warp) {
  const g = new T.IcosahedronGeometry(1, detail), p = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); warp?.(v); p.setXYZ(i, c.x + v.x * r.x, c.y + v.y * r.y, c.z + v.z * r.z); }
  return g;
}
const long = (a, b, r, head = 1.9, sides) => tube([a, a.clone().lerp(b, 0.12), a.clone().lerp(b, 0.5), a.clone().lerp(b, 0.88), b], [r * head, r * 1.25, r, r * 1.2, r * head * 0.95], sides);

/// J(name): 관절의 기본 위치. 돌려주는 조각: { id, name, kind, bone, color, geos }
export function buildAnatomy(J) {
  const out = [], add = (id, name, kind, bone, color, ...geos) => out.push({ id, name, kind, bone, color, geos });

  // 머리: 눈구멍과 광대가 있는 두개골, 아래턱, 뇌
  add('skull', '두개골', 'bone', 'DEF-head', BONE,
    blob(V(0, 1.742, -0.006), V(0.067, 0.071, 0.088), 5, v => {
      if (v.y < -0.35) v.x *= 1 - (-0.35 - v.y) * 0.5;
      const br = Math.exp(-((v.y + 0.3) ** 2) * 90) * Math.max(0, v.z); v.z += br * 0.07;                                                   // 눈썹뼈
      for (const s of [-1, 1]) { const d = Math.hypot(v.x - s * 0.42, (v.y + 0.5) * 1.1); if (v.z > 0 && d < 0.27) v.z -= (1 - (d / 0.27) ** 2) * 0.34; }   // 눈구멍
      for (const s of [-1, 1]) { const d = Math.hypot(v.z - 0.35, v.y + 0.3); if (v.x * s > 0.5 && d < 0.4) v.x -= s * (1 - d / 0.4) * 0.12; }             // 관자놀이
    }),
    blob(V(0, 1.672, 0.04), V(0.043, 0.036, 0.036), 4, v => { v.z = Math.min(v.z, 0.82 + v.y * 0.05); if (v.y < 0) v.x *= 1 + v.y * 0.25; const n = Math.hypot(v.x * 1.6, (v.y - 0.42) * 0.9); if (v.z > 0 && n < 0.3) v.z -= (1 - n / 0.3) * 0.4; }),
    ...[1, -1].map(s => tube([V(s * 0.03, 1.676, 0.062), V(s * 0.05, 1.686, 0.044), V(s * 0.061, 1.693, 0.012), V(s * 0.064, 1.7, -0.016)], [0.011, 0.0085, 0.005, 0.006], 6)),
    tube([V(0, 1.712, 0.083), V(0, 1.696, 0.091)], [0.005, 0.0055], 5),
    ...[-3, -2, -1, 0, 1, 2, 3].map(i => new T.BoxGeometry(0.0082, 0.012, 0.007).translate(i * 0.0092, 1.638, 0.077 - i * i * 0.0021)));
  add('sockets', '', 'deco', 'DEF-head', 0x1d1512, ...[1, -1].map(s => blob(V(s * 0.0275, 1.7065, 0.0565), V(0.014, 0.0125, 0.009), 2)), blob(V(0, 1.683, 0.0755), V(0.007, 0.011, 0.005), 1, v => { v.x *= 1 - v.y * 0.6; }));
  add('jaw', '아래턱뼈', 'bone', 'DEF-head', BONE2,
    tube([V(-0.055, 1.686, 0.004), V(-0.05, 1.638, 0.008), V(-0.04, 1.613, 0.034), V(-0.02, 1.603, 0.066), V(0, 1.601, 0.073), V(0.02, 1.603, 0.066), V(0.04, 1.613, 0.034), V(0.05, 1.638, 0.008), V(0.055, 1.686, 0.004)], [0.008, 0.0125, 0.0115, 0.0115, 0.014, 0.0115, 0.0115, 0.0125, 0.008]),
    ...[-3, -2, -1, 0, 1, 2, 3].map(i => new T.BoxGeometry(0.0075, 0.013, 0.006).translate(i * 0.0084, 1.6245, 0.0735 - i * i * 0.0022)));
  add('brain', '뇌', 'organ', 'DEF-head', 0xd98f8a, blob(V(0, 1.752, -0.008), V(0.055, 0.052, 0.072), 3, v => { v.multiplyScalar(1 + Math.sin(v.x * 17) * Math.sin(v.y * 15 + v.z * 13) * 0.05); if (Math.abs(v.x) < 0.09) v.y *= 0.92; }));

  // 척추
  const vert = (y, z, s) => [new T.CylinderGeometry(0.0165 * s, 0.0165 * s, 0.017, 8).translate(0, y, z), new T.BoxGeometry(0.007, 0.009, 0.022 * s).translate(0, y - 0.004, z - 0.024 * s), new T.BoxGeometry(0.05 * s, 0.007, 0.008).translate(0, y, z - 0.013)];
  const run = (a, b, za, zb, n, s) => Array.from({ length: n }, (_, i) => vert(a + (b - a) * i / (n - 1), za + (zb - za) * i / (n - 1), s)).flat();
  add('cspine', '목뼈', 'bone', 'DEF-neck', BONE, ...run(1.495, 1.62, -0.05, -0.022, 6, 0.85));
  add('tspine', '등뼈', 'bone', 'DEF-spine003', BONE, ...run(1.31, 1.47, -0.076, -0.056, 7, 1));
  add('tspine2', '등뼈', 'bone', 'DEF-spine002', BONE, ...run(1.19, 1.285, -0.05, -0.068, 5, 1));
  add('lspine', '허리뼈', 'bone', 'DEF-spine001', BONE, ...run(1.0, 1.165, -0.036, -0.044, 6, 1.12));

  // 갈비뼈: 등뼈에서 돌아 나와 복장뼈로
  const rib = (i, s) => {
    const t = i / 9, y = 1.468 - t * 0.215, w = 0.075 + Math.sin(Math.min(1, t * 1.5 + 0.15) * Math.PI / 2) * (i > 5 ? 0.062 - (i - 5) * 0.008 : 0.062), zc = -0.022, d = 0.085 - 0.012 * (1 - t), end = i > 7 ? 0.62 : 1, pts = [];
    for (let k = 0; k <= 8; k++) { const a = (k / 8) * end * Math.PI * 0.9 + 0.12; pts.push(V(s * Math.sin(a) * w, y - Math.sin(a * 0.75) * 0.045, zc - Math.cos(a) * d)); }
    return tube(pts, [0.0055, 0.0065, 0.0065, 0.005], 5);
  };
  for (const [s, k, ko] of [[1, 'L', '왼쪽'], [-1, 'R', '오른쪽']]) {
    add('ribs' + k, ko + ' 갈비뼈', 'bone', 'DEF-spine003', BONE, ...[0, 1, 2, 3, 4, 5].map(i => rib(i, s)));
    add('ribs2' + k, ko + ' 아래 갈비뼈', 'bone', 'DEF-spine002', BONE, ...[6, 7, 8, 9].map(i => rib(i, s)));
    add('clav' + k, ko + ' 빗장뼈', 'bone', 'DEF-shoulder.' + k, BONE2, tube([V(s * 0.018, 1.466, 0.036), V(s * 0.075, 1.474, 0.022), V(s * 0.13, 1.476, -0.02), V(s * 0.17, 1.468, -0.045)], [0.0095, 0.0075, 0.0075, 0.01]));
    add('scap' + k, ko + ' 어깨뼈', 'bone', 'DEF-shoulder.' + k, BONE2, blob(V(s * 0.108, 1.4, -0.112), V(0.045, 0.068, 0.007), 2, v => { if (v.y < 0) v.x *= 1 + v.y * 0.7; }), tube([V(s * 0.07, 1.42, -0.118), V(s * 0.12, 1.445, -0.12), V(s * 0.17, 1.462, -0.085)], [0.005, 0.007, 0.009]));
  }
  add('sternum', '복장뼈', 'bone', 'DEF-spine003', BONE2, blob(V(0, 1.4, 0.064), V(0.017, 0.072, 0.007), 2));

  // 골반
  const ilium = s => blob(V(s * 0.077, 0.975, -0.018), V(0.052, 0.058, 0.062), 3, v => { const o = v.x * s; if (o < 0.2) v.x = s * (0.2 + (o - 0.2) * 0.25); v.y += v.z * -0.15; });
  add('pelvis', '골반', 'bone', 'DEF-hips', BONE, ilium(1), ilium(-1), blob(V(0, 0.965, -0.066), V(0.036, 0.055, 0.016), 2, v => { if (v.y < 0) v.x *= 1 + v.y * 0.6; }),
    tube([V(-0.075, 0.935, 0.02), V(-0.03, 0.905, 0.045), V(0.03, 0.905, 0.045), V(0.075, 0.935, 0.02)], [0.011, 0.01, 0.01, 0.011]), ...[-1, 1].map(s => tube([V(s * 0.03, 0.905, 0.043), V(s * 0.045, 0.872, 0.012), V(s * 0.06, 0.88, -0.025), V(s * 0.08, 0.93, -0.03)], [0.009, 0.01, 0.01, 0.011])));

  // 팔다리
  for (const [s, k, ko] of [[1, 'L', '왼쪽'], [-1, 'R', '오른쪽']]) {
    const sh = J('DEF-upper_arm.' + k), el = J('DEF-forearm.' + k), wr = J('DEF-hand.' + k), hip = J('DEF-thigh.' + k), kn = J('DEF-shin.' + k), an = J('DEF-foot.' + k), toe = J('DEF-toe.' + k), o = V(0, 0, 0.011);
    add('humerus' + k, ko + ' 위팔뼈', 'bone', 'DEF-upper_arm.' + k, BONE, long(sh.clone(), el.clone().add(V(-s * 0.008, 0, 0)), 0.0105, 2));
    add('ulna' + k, ko + ' 아래팔뼈', 'bone', 'DEF-forearm.' + k, BONE, long(el.clone().add(V(s * 0.006, 0, 0)).add(o), wr.clone().add(o), 0.0068, 1.6), long(el.clone().add(V(s * 0.006, 0, 0)).sub(o), wr.clone().sub(o), 0.0068, 1.6));
    add('carpus' + k, ko + ' 손뼈', 'bone', 'DEF-hand.' + k, BONE2, blob(wr.clone().add(V(s * 0.014, 0, 0)), V(0.016, 0.009, 0.022), 2),
      ...['index', 'middle', 'ring', 'pinky'].map((f, i) => long(wr.clone().add(V(s * 0.024, 0, 0.018 - i * 0.012)), J(`DEF-f_${f}.01.${k}`), 0.0036, 1.4, 5)), long(wr.clone().add(V(s * 0.012, 0, 0.02)), J(`DEF-thumb.02.${k}`), 0.004, 1.4, 5));
    for (const f of ['f_index', 'f_middle', 'f_ring', 'f_pinky', 'thumb']) for (const n of [1, 2]) if (f !== 'thumb' || n > 1)
      add(f + n + k, ko + ' 손가락뼈', 'bone', `DEF-${f}.0${n}.${k}`, BONE2, long(J(`DEF-${f}.0${n}.${k}`), J(`DEF-${f}.0${n + 1}.${k}`), 0.003, 1.4, 5));
    add('femur' + k, ko + ' 넙다리뼈', 'bone', 'DEF-thigh.' + k, BONE, tube([hip.clone().add(V(-s * 0.022, 0.012, 0)), hip.clone().add(V(s * 0.014, -0.012, 0)), hip.clone().add(V(s * 0.008, -0.07, 0.004)), hip.clone().lerp(kn, 0.55).add(V(0, 0, 0.008)), kn.clone().add(V(0, 0.05, 0)), kn.clone().add(V(0, 0.018, 0))], [0.02, 0.018, 0.0145, 0.013, 0.017, 0.026]));
    add('tibia' + k, ko + ' 정강뼈', 'bone', 'DEF-shin.' + k, BONE, long(kn.clone().add(V(-s * 0.006, -0.008, 0.004)), an.clone().add(V(-s * 0.006, 0.012, 0)), 0.0115, 2.1), long(kn.clone().add(V(s * 0.024, -0.03, -0.012)), an.clone().add(V(s * 0.022, 0.012, -0.004)), 0.0055, 1.6), blob(kn.clone().add(V(0, 0.012, 0.036)), V(0.019, 0.021, 0.009), 2));
    add('tarsus' + k, ko + ' 발뼈', 'bone', 'DEF-foot.' + k, BONE2, blob(an.clone().add(V(0, -0.028, 0)), V(0.021, 0.022, 0.026), 2), blob(an.clone().add(V(0, -0.066, -0.03)), V(0.02, 0.023, 0.028), 2), ...[-2, -1, 0, 1, 2].map(i => long(an.clone().add(V(i * 0.008, -0.052, 0.022)), toe.clone().add(V(i * 0.014, 0.006, -0.006)), 0.0052, 1.4, 5)));
    add('toes' + k, ko + ' 발가락뼈', 'bone', 'DEF-toe.' + k, BONE2, ...[-2, -1, 0, 1, 2].map(i => long(toe.clone().add(V(i * 0.014, 0.004, 0.006)), toe.clone().add(V(i * 0.017, 0, 0.062 - Math.abs(i + s) * 0.005)), 0.0048, 1.3, 5)));
  }

  // 장기
  add('lungL', '왼쪽 폐', 'organ', 'DEF-spine003', 0xd58b86, blob(V(0.071, 1.378, -0.02), V(0.043, 0.088, 0.06), 3, v => { if (v.y > 0) { v.x *= 1 - v.y * 0.35; v.z *= 1 - v.y * 0.3; } }));
  add('lungR', '오른쪽 폐', 'organ', 'DEF-spine003', 0xd58b86, blob(V(-0.071, 1.378, -0.02), V(0.046, 0.09, 0.062), 3, v => { if (v.y > 0) { v.x *= 1 - v.y * 0.35; v.z *= 1 - v.y * 0.3; } }));
  add('heart', '심장', 'organ', 'DEF-spine003', 0xa3161c, blob(V(0.016, 1.352, 0.022), V(0.034, 0.043, 0.031), 3, v => { if (v.y < 0) { v.x = v.x * (1 + v.y * 0.5) - v.y * 0.35; } }),
    tube([V(0.008, 1.385, 0.02), V(0.004, 1.425, 0.018), V(0.012, 1.44, -0.008), V(0.014, 1.41, -0.04), V(0.01, 1.32, -0.055)], [0.013, 0.012, 0.011, 0.009, 0.008]), tube([V(-0.012, 1.38, 0.016), V(-0.02, 1.43, 0.012)], [0.009, 0.008]));
  add('liver', '간', 'organ', 'DEF-spine002', 0x6d2a1e, blob(V(-0.042, 1.228, 0.022), V(0.076, 0.04, 0.056), 3, v => { if (v.x > 0) { v.y *= 1 - v.x * 0.45; v.z *= 1 - v.x * 0.3; } }));
  add('stomach', '위', 'organ', 'DEF-spine002', 0xc77d6d, blob(V(0.058, 1.21, 0.03), V(0.04, 0.05, 0.034), 3, v => { v.x -= v.y * v.y * 0.4; }));
  add('kidneyL', '왼쪽 콩팥', 'organ', 'DEF-spine001', 0x7d2b27, blob(V(0.058, 1.135, -0.035), V(0.019, 0.034, 0.016), 2));
  add('kidneyR', '오른쪽 콩팥', 'organ', 'DEF-spine001', 0x7d2b27, blob(V(-0.058, 1.13, -0.035), V(0.019, 0.034, 0.016), 2));
  for (const [s, k, ko, y] of [[1, 'L', '왼쪽', 0.869], [-1, 'R', '오른쪽', 0.876]]) add('testis' + k, ko + ' 고환', 'organ', 'DEF-hips', 0xe3aa98, blob(V(s * 0.0185, y, 0.045), V(0.0145, 0.0195, 0.0155), 2));
  add('penis', '음경', 'organ', 'DEF-hips', 0x8fd4f2, tube([V(0, 0.912, 0.066), V(0, 0.905, 0.1), V(0, 0.886, 0.12), V(0, 0.85, 0.126), V(0, 0.826, 0.123)], [0.013, 0.0145, 0.0145, 0.0155, 0.007], 10));     // 살색 없이 유리 윤곽(body.js 의 rim)으로만, 투시 장면에서만 보인다
  const gut = []; for (let i = 0; i < 26; i++) { const r = i >> 2, c = i % 4; gut.push(V((r & 1 ? 1.5 - c : c - 1.5) * 0.04, 1.135 - r * 0.026 + (c & 1) * 0.006, 0.045 + Math.sin(i * 2.1) * 0.016)); }
  add('gut', '창자', 'organ', 'DEF-spine001', 0xcf8f7f, tube(gut, [0.0135, 0.0125, 0.0135], 7),
    tube([V(-0.085, 0.99, 0.02), V(-0.088, 1.06, 0.02), V(-0.082, 1.14, 0.025), V(0, 1.15, 0.05), V(0.082, 1.14, 0.025), V(0.088, 1.06, 0.015), V(0.08, 0.99, 0.01)], [0.018, 0.017, 0.018, 0.017]));
  return out;
}
