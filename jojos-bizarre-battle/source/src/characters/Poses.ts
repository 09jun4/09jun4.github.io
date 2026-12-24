import { Pose, V3 } from '../types';

/*
 * 키포즈 라이브러리(도 단위). 오른손잡이 동작으로 정의하고, 이름 끝이 _L 이면 좌우를 뒤집어 자동 생성해요.
 * 규칙: 위팔 x(-) = 앞으로 들기, z = 옆으로(왼쪽 +, 오른쪽 -), 아래팔 x(-) = 팔꿈치 굽힘
 *       허벅지 x(-) = 앞으로, 정강이 x(+) = 무릎 굽힘, 척추·가슴 x(+) = 앞으로 숙임, 가슴 y(+) = 왼쪽으로 비틀기
 *       root = [엉덩이 높이(m), 앞 기울기, 비틀기]
 */
const legsReady: Pose = { leftUpperLeg: [-18, 0, 5], leftLowerLeg: [24, 0, 0], rightUpperLeg: [12, 0, -5], rightLowerLeg: [20, 0, 0], leftFoot: [-6, 0, 0], rightFoot: [-8, 0, 0] };
const legsWide: Pose = { leftUpperLeg: [-28, 0, 14], leftLowerLeg: [44, 0, 0], rightUpperLeg: [-20, 0, -14], rightLowerLeg: [40, 0, 0], leftFoot: [-14, 0, 0], rightFoot: [-14, 0, 0] };
const guardL: Pose = { leftUpperArm: [-50, 0, 15], leftLowerArm: [-115, 0, 0] };

const P: Record<string, Pose> = {
  // ── 자세(스탠스별 전투 대기) ──
  stance_boxer: { ...legsReady, ...guardL, rightUpperArm: [-45, 0, -14], rightLowerArm: [-122, 0, 0], chest: [4, 12, 0], head: [6, -8, 0], root: [-0.05, 6, -10] },
  stance_gentle: { ...legsReady, leftUpperArm: [-38, 0, 12], leftLowerArm: [-72, 0, 0], rightUpperArm: [-22, 0, -10], rightLowerArm: [-64, 0, 0], chest: [-3, 8, 0], head: [-2, -6, 0], root: [-0.03, 0, -6] },
  stance_cool: { ...legsReady, leftUpperArm: [8, 0, 12], leftLowerArm: [-35, 0, 0], rightUpperArm: [-30, 0, -8], rightLowerArm: [-95, 0, 20], chest: [-6, -6, 0], head: [-4, 10, 4], root: [-0.02, -4, 4] },
  stance_brawler: { ...legsWide, leftUpperArm: [-32, 0, 26], leftLowerArm: [-92, 0, 0], rightUpperArm: [-28, 0, -26], rightLowerArm: [-96, 0, 0], spine: [10, 0, 0], chest: [6, 10, 0], head: [-6, 0, 0], root: [-0.1, 10, -8] },
  stance_elegant: { ...legsReady, leftUpperArm: [6, 0, 16], leftLowerArm: [-20, 0, 0], rightUpperArm: [-34, 0, -6], rightLowerArm: [-118, 0, 34], chest: [-4, 18, 0], head: [-3, -14, -4], root: [-0.02, -2, -16] },
  stance_gunslinger: { ...legsReady, leftUpperArm: [-28, 0, 14], leftLowerArm: [-50, 0, 0], rightUpperArm: [-8, 0, -22], rightLowerArm: [-34, 0, 0], chest: [2, 14, 0], head: [2, -10, 0], root: [-0.04, 4, -12] },
  stance_beast: { ...legsWide, leftUpperArm: [-58, 0, 22], leftLowerArm: [-42, 0, 0], rightUpperArm: [-58, 0, -22], rightLowerArm: [-42, 0, 0], spine: [24, 0, 0], chest: [16, 0, 0], head: [-30, 0, 0], root: [-0.16, 18, 0] },
  stance_regal: { ...legsReady, leftUpperArm: [-36, 0, -18], leftLowerArm: [-108, 0, 0], rightUpperArm: [-36, 0, 18], rightLowerArm: [-104, 0, 0], chest: [-8, 0, 0], head: [-8, 0, 0], root: [0, -6, 0] },

  // ── 주먹·손 ──
  jab_R: { ...legsReady, ...guardL, rightUpperArm: [-88, -5, -5], rightLowerArm: [-5, 0, 0], chest: [0, 26, 0], spine: [5, 10, 0], root: [-0.05, 8, 10] },
  cross_R: { ...legsReady, ...guardL, rightUpperArm: [-90, 0, -2], rightLowerArm: [-2, 0, 0], chest: [4, 40, 0], spine: [8, 16, 0], root: [-0.07, 12, 22] },
  hook_R: { ...legsReady, ...guardL, rightUpperArm: [-30, 0, -82], rightLowerArm: [-92, 0, 0], chest: [0, 46, 0], spine: [6, 12, 0], root: [-0.06, 8, 26] },
  wind_R: { ...legsReady, leftUpperArm: [-62, 0, 10], leftLowerArm: [-58, 0, 0], rightUpperArm: [26, 0, -26], rightLowerArm: [-112, 0, 0], chest: [-2, -36, 0], root: [-0.07, 0, -22] },
  straight_R: { leftUpperLeg: [-42, 0, 5], leftLowerLeg: [42, 0, 0], rightUpperLeg: [26, 0, -5], rightLowerLeg: [10, 0, 0], leftUpperArm: [12, 0, 20], leftLowerArm: [-82, 0, 0], rightUpperArm: [-93, 0, 0], rightLowerArm: [0, 0, 0], chest: [4, 46, 0], spine: [10, 16, 0], root: [-0.13, 18, 26] },
  upperPrep_R: { leftUpperLeg: [-46, 0, 6], leftLowerLeg: [72, 0, 0], rightUpperLeg: [-10, 0, -6], rightLowerLeg: [62, 0, 0], ...guardL, rightUpperArm: [22, 0, -16], rightLowerArm: [-102, 0, 0], chest: [10, -20, 0], root: [-0.2, 16, -12] },
  upper_R: { leftUpperLeg: [-10, 0, 4], leftLowerLeg: [6, 0, 0], rightUpperLeg: [10, 0, -4], rightLowerLeg: [6, 0, 0], leftUpperArm: [-20, 0, 20], leftLowerArm: [-90, 0, 0], rightUpperArm: [-152, 0, -10], rightLowerArm: [-70, 0, 0], chest: [-12, 30, 0], spine: [-8, 0, 0], root: [0.03, -8, 16] },
  hammerUp_R: { ...legsReady, rightUpperArm: [-172, 0, -10], rightLowerArm: [-40, 0, 0], leftUpperArm: [-152, 0, 10], leftLowerArm: [-40, 0, 0], spine: [-12, 0, 0], chest: [-6, 0, 0], root: [0, -8, 0] },
  hammer_R: { ...legsWide, rightUpperArm: [-42, 0, -5], rightLowerArm: [-10, 0, 0], leftUpperArm: [-42, 0, 5], leftLowerArm: [-10, 0, 0], spine: [30, 0, 0], chest: [12, 0, 0], root: [-0.17, 22, 0] },
  palm_R: { ...legsReady, ...guardL, rightUpperArm: [-86, 0, -5], rightLowerArm: [-4, 0, 0], rightHand: [70, 0, 0], chest: [2, 30, 0], spine: [6, 10, 0], root: [-0.1, 14, 16] },
  palms: { ...legsWide, leftUpperArm: [-86, 0, -8], leftLowerArm: [-4, 0, 0], rightUpperArm: [-86, 0, 8], rightLowerArm: [-4, 0, 0], leftHand: [70, 0, 0], rightHand: [70, 0, 0], spine: [8, 0, 0], root: [-0.12, 12, 0] },
  shoot_R: { ...legsReady, leftUpperArm: [-22, 0, 16], leftLowerArm: [-62, 0, 0], rightUpperArm: [-91, 0, 0], rightLowerArm: [0, 0, 0], chest: [0, 16, 0], head: [0, -6, 0], root: [-0.03, 2, 12] },
  aim_R: { ...legsReady, leftUpperArm: [-82, 0, -16], leftLowerArm: [-40, 0, 0], rightUpperArm: [-92, 0, 0], rightLowerArm: [0, 0, 0], chest: [0, 26, 0], head: [4, -10, 0], root: [-0.05, 4, 18] },
  chopPrep_R: { ...legsReady, ...guardL, rightUpperArm: [-60, 0, -92], rightLowerArm: [-32, 0, 0], chest: [0, -32, 0], root: [-0.04, 0, -18] },
  chop_R: { ...legsReady, leftUpperArm: [-20, 0, 30], leftLowerArm: [-60, 0, 0], rightUpperArm: [-82, 0, 12], rightLowerArm: [-20, 0, 0], chest: [4, 42, 0], spine: [8, 10, 0], root: [-0.06, 8, 24] },
  clawPrep_R: { ...legsWide, ...guardL, rightUpperArm: [-122, 0, -72], rightLowerArm: [-52, 0, 0], chest: [-4, -32, 0], spine: [-6, 0, 0], root: [-0.06, 0, -18] },
  claw_R: { ...legsWide, leftUpperArm: [-30, 0, 30], leftLowerArm: [-70, 0, 0], rightUpperArm: [-78, 0, 26], rightLowerArm: [-30, 0, 0], chest: [8, 46, 0], spine: [16, 0, 0], root: [-0.12, 18, 26] },
  throwPrep_R: { ...legsReady, leftUpperArm: [-82, 0, 10], leftLowerArm: [-10, 0, 0], rightUpperArm: [-152, 0, -30], rightLowerArm: [-102, 0, 0], chest: [-4, -32, 0], root: [-0.04, -6, -26] },
  throw_R: { ...legsReady, leftUpperArm: [-10, 0, 30], leftLowerArm: [-50, 0, 0], rightUpperArm: [-62, 0, -10], rightLowerArm: [-8, 0, 0], chest: [6, 42, 10], spine: [16, 0, 0], root: [-0.09, 16, 26] },
  rushA: { ...legsWide, rightUpperArm: [-90, -10, 0], rightLowerArm: [0, 0, 0], leftUpperArm: [-60, 0, 22], leftLowerArm: [-104, 0, 0], chest: [6, 22, 0], spine: [10, 0, 0], root: [-0.08, 10, 6] },

  // ── 발차기 ──
  kickPrep_R: { ...guardL, rightUpperArm: [-40, 0, -20], rightLowerArm: [-100, 0, 0], leftUpperLeg: [-6, 0, 4], leftLowerLeg: [20, 0, 0], rightUpperLeg: [-72, 0, 0], rightLowerLeg: [104, 0, 0], root: [0, -5, 0] },
  kick_R: { leftUpperArm: [-30, 0, 42], leftLowerArm: [-60, 0, 0], rightUpperArm: [-30, 0, -42], rightLowerArm: [-60, 0, 0], leftUpperLeg: [-4, 0, 4], leftLowerLeg: [16, 0, 0], rightUpperLeg: [-96, 0, 0], rightLowerLeg: [4, 0, 0], rightFoot: [-20, 0, 0], spine: [-6, 0, 0], root: [0.02, -16, 0] },
  round_R: { leftUpperArm: [-20, 0, 50], leftLowerArm: [-50, 0, 0], rightUpperArm: [-10, 0, -40], rightLowerArm: [-80, 0, 0], leftUpperLeg: [-6, 0, 6], leftLowerLeg: [14, 0, 0], rightUpperLeg: [-78, 0, -72], rightLowerLeg: [10, 0, 0], spine: [-10, 0, -12], root: [0.02, -16, 62] },
  sweep_R: { leftUpperArm: [-30, 0, 40], leftLowerArm: [-40, 0, 0], rightUpperArm: [-60, 0, -30], rightLowerArm: [-30, 0, 0], leftUpperLeg: [-82, 0, 10], leftLowerLeg: [140, 0, 0], rightUpperLeg: [-62, 0, -52], rightLowerLeg: [6, 0, 0], spine: [16, 0, 0], root: [-0.42, 12, 40] },
  knee_R: { leftUpperArm: [-72, 0, 10], leftLowerArm: [-62, 0, 0], rightUpperArm: [-72, 0, -10], rightLowerArm: [-62, 0, 0], leftUpperLeg: [4, 0, 4], leftLowerLeg: [10, 0, 0], rightUpperLeg: [-112, 0, 0], rightLowerLeg: [132, 0, 0], spine: [10, 0, 0], root: [0, 10, 0] },
  diveKick: { leftUpperArm: [30, 0, 30], leftLowerArm: [-30, 0, 0], rightUpperArm: [30, 0, -30], rightLowerArm: [-30, 0, 0], rightUpperLeg: [-30, 0, 0], rightLowerLeg: [0, 0, 0], leftUpperLeg: [-92, 0, 0], leftLowerLeg: [122, 0, 0], root: [0, 32, 0] },

  // ── 전신·특수 ──
  charge: { ...legsWide, leftUpperArm: [10, 0, 26], leftLowerArm: [-30, 0, 0], rightUpperArm: [10, 0, -26], rightLowerArm: [-30, 0, 0], spine: [-10, 0, 0], chest: [-8, 0, 0], head: [-16, 0, 0], root: [-0.16, 4, 0] },
  pose_A: { ...legsReady, leftUpperArm: [-76, 0, -26], leftLowerArm: [-100, 0, 0], rightUpperArm: [-76, 0, 26], rightLowerArm: [-100, 0, 0], head: [12, 0, 0], spine: [6, 0, 0], root: [-0.05, 6, 0] },
  pose_B: { leftUpperLeg: [-6, 0, 12], leftLowerLeg: [6, 0, 0], rightUpperLeg: [-6, 0, -12], rightLowerLeg: [6, 0, 0], leftUpperArm: [-22, 0, 82], leftLowerArm: [-20, 0, 0], rightUpperArm: [-22, 0, -82], rightLowerArm: [-20, 0, 0], chest: [-12, 0, 0], head: [-12, 0, 0], root: [0, -6, 0] },
  pose_point: { leftUpperLeg: [-24, 0, 4], leftLowerLeg: [10, 0, 0], rightUpperLeg: [8, 20, -8], rightLowerLeg: [16, 0, 0], rightUpperArm: [-102, 0, -20], rightLowerArm: [0, 0, 0], leftUpperArm: [12, 0, 14], leftLowerArm: [-92, 0, 0], chest: [-4, 22, 6], head: [-4, 16, 8], root: [0, -3, 16] },
  slamPrep: { ...legsReady, leftUpperArm: [-172, 0, 16], leftLowerArm: [-30, 0, 0], rightUpperArm: [-172, 0, -16], rightLowerArm: [-30, 0, 0], spine: [-12, 0, 0], root: [0.05, -10, 0] },
  slam: { leftUpperLeg: [-52, 0, 12], leftLowerLeg: [82, 0, 0], rightUpperLeg: [-52, 0, -12], rightLowerLeg: [82, 0, 0], leftUpperArm: [-30, 0, 10], leftLowerArm: [-10, 0, 0], rightUpperArm: [-30, 0, -10], rightLowerArm: [-10, 0, 0], spine: [36, 0, 0], chest: [16, 0, 0], root: [-0.32, 26, 0] },
  guard: { ...legsWide, leftUpperArm: [-96, 0, -24], leftLowerArm: [-112, 0, 0], rightUpperArm: [-96, 0, 24], rightLowerArm: [-112, 0, 0], head: [12, 0, 0], spine: [10, 0, 0], root: [-0.1, 8, 0] },
  parry_R: { ...legsReady, leftUpperArm: [-50, 0, 20], leftLowerArm: [-100, 0, 0], rightUpperArm: [-102, 0, -62], rightLowerArm: [-62, 0, 0], chest: [-4, -32, 0], root: [-0.06, -2, -22] },
  lunge: { leftUpperLeg: [-62, 0, 8], leftLowerLeg: [62, 0, 0], rightUpperLeg: [42, 0, -8], rightLowerLeg: [12, 0, 0], leftUpperArm: [-92, 0, 15], leftLowerArm: [-12, 0, 0], rightUpperArm: [-92, 0, -15], rightLowerArm: [-12, 0, 0], spine: [16, 0, 0], head: [-26, 0, 0], root: [-0.22, 40, 0] },
  taunt: { ...legsReady, leftUpperArm: [6, 0, 14], leftLowerArm: [-40, 0, 0], rightUpperArm: [-70, 0, -10], rightLowerArm: [-62, 0, 0], rightHand: [60, 0, 0], chest: [-6, 10, 0], head: [-8, 12, 6], root: [0, -6, 8] },
  jumpUp: { leftUpperLeg: [-72, 0, 6], leftLowerLeg: [112, 0, 0], rightUpperLeg: [-52, 0, -6], rightLowerLeg: [92, 0, 0], leftUpperArm: [-122, 0, 22], leftLowerArm: [-30, 0, 0], rightUpperArm: [-122, 0, -22], rightLowerArm: [-30, 0, 0], root: [0, -5, 0] },
  fall: { leftUpperLeg: [-22, 0, 6], leftLowerLeg: [32, 0, 0], rightUpperLeg: [10, 0, -6], rightLowerLeg: [22, 0, 0], leftUpperArm: [-100, 0, 50], leftLowerArm: [-20, 0, 0], rightUpperArm: [-100, 0, -50], rightLowerArm: [-20, 0, 0], root: [0, 4, 0] },
  land: { ...legsWide, leftUpperArm: [-30, 0, 30], leftLowerArm: [-40, 0, 0], rightUpperArm: [-30, 0, -30], rightLowerArm: [-40, 0, 0], spine: [20, 0, 0], root: [-0.28, 18, 0] },
  dodge: { ...legsWide, ...guardL, rightUpperArm: [-50, 0, -20], rightLowerArm: [-110, 0, 0], spine: [18, 0, 0], head: [10, 0, 0], root: [-0.22, 16, 0] },
  hitF: { ...legsReady, leftUpperArm: [-30, 0, 46], leftLowerArm: [-40, 0, 0], rightUpperArm: [-30, 0, -46], rightLowerArm: [-40, 0, 0], spine: [-20, 0, 0], chest: [-16, 0, 0], head: [-26, 0, 0], root: [-0.02, -12, 0] },
  knock: { leftUpperLeg: [-42, 0, 6], leftLowerLeg: [32, 0, 0], rightUpperLeg: [-20, 0, -6], rightLowerLeg: [22, 0, 0], leftUpperArm: [-150, 0, 40], leftLowerArm: [-20, 0, 0], rightUpperArm: [-150, 0, -40], rightLowerArm: [-20, 0, 0], spine: [-20, 0, 0], head: [-20, 0, 0], root: [0, -36, 0] },
  down: { leftUpperArm: [-160, 0, 20], rightUpperArm: [-160, 0, -20], leftUpperLeg: [0, 0, 6], rightUpperLeg: [0, 0, -6], leftLowerLeg: [6, 0, 0], rightLowerLeg: [6, 0, 0], head: [-10, 0, 0], root: [-0.82, -88, 0] },
  defeat: { leftUpperLeg: [-90, 0, 5], leftLowerLeg: [92, 0, 0], rightUpperLeg: [10, 0, -5], rightLowerLeg: [122, 0, 0], leftUpperArm: [10, 0, 5], leftLowerArm: [-10, 0, 0], rightUpperArm: [10, 0, -5], rightLowerArm: [-10, 0, 0], spine: [30, 0, 0], head: [30, 0, 0], root: [-0.46, 20, 0] },
  victory_point: { leftUpperLeg: [-24, 0, 4], leftLowerLeg: [10, 0, 0], rightUpperLeg: [8, 20, -8], rightLowerLeg: [16, 0, 0], rightUpperArm: [-130, 0, -20], rightLowerArm: [0, 0, 0], leftUpperArm: [12, 0, 14], leftLowerArm: [-92, 0, 0], chest: [-10, 22, 6], head: [-14, 16, 8], root: [0, -6, 16] },
  victory_fist: { ...legsReady, rightUpperArm: [-172, 0, -10], rightLowerArm: [-20, 0, 0], leftUpperArm: [10, 0, 20], leftLowerArm: [-90, 0, 0], chest: [-10, 0, 0], head: [-16, 0, 0], root: [0, -6, 0] },
  victory_hat: { ...legsReady, rightUpperArm: [-142, 0, -30], rightLowerArm: [-122, 0, 0], leftUpperArm: [6, 0, 16], leftLowerArm: [-30, 0, 0], chest: [-6, -12, 0], head: [8, -16, 0], root: [0, -2, -10] },
};

// 왼쪽 버전 자동 생성
const swap = (k: string) => k.startsWith('left') ? 'right' + k.slice(4) : k.startsWith('right') ? 'left' + k.slice(5) : k;
export function mirror(p: Pose): Pose {
  const o: Pose = {};
  for (const [k, v] of Object.entries(p) as [keyof Pose, V3][]) {
    if (k === 'root') o.root = [v[0], v[1], -v[2]];
    else (o as Record<string, V3>)[swap(k)] = [v[0], -v[1], -v[2]];
  }
  return o;
}
for (const k of Object.keys(P)) if (k.endsWith('_R')) P[k.slice(0, -2) + '_L'] = mirror(P[k]);
P.rushB = mirror(P.rushA);

export function getPose(name: string, stance: string): Pose {
  if (name === 'ready') return P['stance_' + stance] ?? P.stance_boxer;
  return P[name] ?? P['stance_' + stance] ?? P.stance_boxer;
}
export const poseNames = () => Object.keys(P);
