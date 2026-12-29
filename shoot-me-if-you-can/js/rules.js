// 게임 규칙. 화면과 무관한 순수 계산만 둔다. (tests/rules.test.mjs 가 검사)
export const TURN = 10, LASER_DELAY = 0.5, WALL = { w: 4, h: 2.2, z: 11 }, HIDE_Z = 12, STAND_Z = 13.6, EYE_Y = 2.62, WALK = 1.7, REACH = WALL.w / 2 - 0.3;
export const GAME_VERSION = 3;

export const freshState = () => ({ hp: 100, arm: { L: 0, R: 0 }, leg: { L: 0, R: 0 } });     // 0 멀쩡, 1 골절, 2 절단

export const REGIONS = {
  head: ['머리', 100], neck: ['목', 100], chest: ['가슴', 52], belly: ['배', 40],
  upperArm: ['위팔', 25], forearm: ['아래팔', 20], hand: ['손', 15], thigh: ['허벅지', 34], shin: ['정강이', 27], foot: ['발', 17],
};
const ORGAN = { brain: 100, heart: 100, cspine: 100, tspine: 45, tspine2: 35, lspine: 30, liver: 18, lungL: 12, lungR: 12, kidneyL: 10, kidneyR: 10, stomach: 6, gut: 4, testisL: 30, testisR: 30, penis: 20 };
const BREAKS = { humerus: 'arm', ulna: 'arm', carpus: 'arm', femur: 'leg', tibia: 'leg', tarsus: 'leg' };

/// 뼈대 이름 -> 부위. side는 팔다리만.
export function regionOf(bone) {
  const side = /L$/.test(bone) ? 'L' : 'R', b = bone.replace(/^DEF-/, '');
  if (/^head/.test(b)) return { r: 'head' }; if (/^neck/.test(b)) return { r: 'neck' };
  if (/^(f_|thumb|hand)/.test(b)) return { r: 'hand', side }; if (/^forearm/.test(b)) return { r: 'forearm', side }; if (/^upper_arm/.test(b)) return { r: 'upperArm', side };
  if (/^thigh/.test(b)) return { r: 'thigh', side }; if (/^shin/.test(b)) return { r: 'shin', side }; if (/^(foot|toe)/.test(b)) return { r: 'foot', side };
  return { r: /^(hips|spine\.?001)/.test(b) ? 'belly' : 'chest' };
}

/// hits: [{ r, side, t }] 총알이 지나간 부위 순서대로, pieces: [{ id, d }] 맞은 뼈·장기와 총알 사이 거리(m).
/// 가장 심한 부위의 피해에 나머지 부위 절반을 더한다. 같은 뼈를 두 번 맞거나 정중앙을 맞으면 잘린다.
export function judge(state, hits, pieces) {
  const s = structuredClone(state), cuts = [];
  if (!hits.length) return { state: s, dmg: 0, cuts, kill: false };
  const ids = new Map(pieces.map(p => [p.id, p.d])), base = hits.map(h => REGIONS[h.r][1]).sort((a, b) => b - a);
  let dmg = base[0] + base.slice(1).reduce((a, b) => a + b / 2, 0);
  for (const [id] of ids) dmg += ORGAN[id] || 0;
  for (const h of hits) if (h.side) {
    const kind = /rm|hand/i.test(h.r) ? 'arm' : 'leg', bone = pieces.filter(p => p.id.endsWith(h.side) && BREAKS[p.id.slice(0, -1)] === kind).sort((a, b) => a.d - b.d)[0], extremity = h.r === 'hand' || h.r === 'foot', high = h.r === 'thigh' && h.t < 0.2;
    const was = s[kind][h.side];
    if (was < 2 && !high && (extremity || (bone && (was === 1 || bone.d < 0.01)))) { s[kind][h.side] = 2; cuts.push({ kind, side: h.side, t: h.t, r: h.r }); dmg += extremity ? 8 : 18; }
    else if (bone) s[kind][h.side] = Math.max(was, 1);
  }
  if (s.leg.L === 2 && s.leg.R === 2 || ids.has('testisL') && ids.has('testisR')) dmg = 100;
  dmg = Math.min(s.hp, Math.round(dmg)); s.hp -= dmg;
  if (hits[0].r === 'neck' || hits.some(h => h.r === 'neck' && ids.has('cspine'))) cuts.push({ kind: 'neck', t: 1.535, r: 'neck' });
  return { state: s, dmg, cuts, kill: s.hp <= 0 };
}

export const speedOf = s => Math.max(0.28, 1 - ['L', 'R'].reduce((a, k) => a + [0, 0.32, 0.58][s.leg[k]], 0));
/// 팔 부상에 따른 조준 흔들림(벽 위에서의 크기, m)
export const swayOf = s => ['L', 'R'].reduce((a, k) => a + [0, 0.07, 0.13][s.arm[k]], 0);
export const sway = (s, t) => { const a = swayOf(s); return a ? [(Math.sin(t * 1.9) + Math.sin(t * 3.1 + 1) * 0.6) * a, (Math.sin(t * 2.6 + 2) + Math.sin(t * 1.3) * 0.5) * a * 0.8] : [0, 0]; };

/// 숨은 사람이 구멍 뒤에 있어서 공격자에게 조금이라도 보일 수 있는가
export const exposed = (pose, holes) => holes.some(h => Math.abs(h.x * (STAND_Z + HIDE_Z) / (STAND_Z + WALL.z) - pose.x) < 0.75 && h.y < (pose.c > 0.5 ? 1.5 : 2.05));
