import * as THREE from 'three';
import { BoneName, BONES, Pose, V3 } from '../types';
import { getPose } from './Poses';

/**
 * 절차적 애니메이터.
 * - 기본 레이어(대기·걷기·달리기·방어·낙하 등)는 시간 함수로 매 프레임 포즈를 계산해요.
 * - 액션 레이어(공격·기술·피격 등)는 키포즈 타임라인을 재생하고, 'upper' 마스크면 하체는 이동 애니메이션을 유지해요.
 * - 최종 포즈는 지수 감쇠 블렌딩(crossfade)으로 이전 포즈에서 부드럽게 넘어가요.
 * GLB 모델에 애니메이션 클립이 있으면 AnimationMixer 가 이 레이어 대신 재생해요(ModelLoader 참고).
 */
export type BaseState = 'idle' | 'walk' | 'run' | 'guard' | 'fall' | 'jump' | 'down' | 'victory' | 'defeat' | 'charge' | 'stand';
const UPPER = new Set<BoneName>(['spine', 'chest', 'neck', 'head', 'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand']);
const D = THREE.MathUtils.DEG2RAD;

interface Action { keys: { t: number; pose: string }[]; dur: number; t: number; mask: 'full' | 'upper'; rate: number; loop?: boolean }

export interface AnimTarget {
  bones: Partial<Record<BoneName, THREE.Object3D>>;
  rest: Partial<Record<BoneName, THREE.Vector3>>;
  height: number;
  /** GLB 뼈대는 기본 회전이 있어서, 절차적 회전을 그 위에 곱해요. */
  bind?: Partial<Record<BoneName, THREE.Quaternion>>;
}

export class Animator {
  base: BaseState = 'idle';
  action: Action | null = null;
  speed = 0;           // 이동 속도(0~1 걷기, 1~2 달리기)
  timeScale = 1;
  victoryPose = 'victory_point';
  extraRoll = 0;       // 회피 구르기 등 추가 회전(도)
  extraYaw = 0;
  private t = 0;
  private out = new Map<string, V3>();
  private rate = 14;

  constructor(public target: AnimTarget, public stance: string, public style = { stride: 1, bounce: 1, swagger: 0 }) {}

  setBase(s: BaseState) { this.base = s; }

  play(keys: { t: number; pose: string }[], dur: number, mask: 'full' | 'upper' = 'full', rate = 26, loop = false) {
    this.action = { keys, dur: Math.max(0.05, dur), t: 0, mask, rate, loop };
  }
  stop() { this.action = null; }
  get progress() { return this.action ? this.action.t / this.action.dur : 1; }

  /** 기본 레이어 포즈 계산 */
  private basePose(): Pose {
    const t = this.t, s = this.style;
    switch (this.base) {
      case 'idle': case 'stand': {
        const p = clone(getPose('ready', this.stance));
        const br = Math.sin(t * 2.2) * s.bounce;
        add(p, 'chest', [br * 1.6, 0, 0]); add(p, 'head', [-br * 1.2, Math.sin(t * 0.7) * 3, 0]);
        add(p, 'leftUpperArm', [br * 2, 0, 0]); add(p, 'rightUpperArm', [-br * 2, 0, 0]);
        addRoot(p, [Math.sin(t * 2.2) * 0.012 * s.bounce, 0, Math.sin(t * 0.9) * 3 * s.swagger]);
        return p;
      }
      case 'walk': case 'run': {
        const run = this.base === 'run';
        const f = run ? 9.5 : 6.4, ph = t * f, sw = (run ? 48 : 30) * s.stride;
        const sn = Math.sin(ph), cs = Math.cos(ph);
        const p: Pose = {
          leftUpperLeg: [-sn * sw - (run ? 12 : 4), 0, 3], rightUpperLeg: [sn * sw - (run ? 12 : 4), 0, -3],
          leftLowerLeg: [Math.max(0, cs) * (run ? 95 : 50) + 8, 0, 0], rightLowerLeg: [Math.max(0, -cs) * (run ? 95 : 50) + 8, 0, 0],
          leftFoot: [sn * 12, 0, 0], rightFoot: [-sn * 12, 0, 0],
          leftUpperArm: [sn * sw * 0.8 - (run ? 15 : 0), 0, 10], rightUpperArm: [-sn * sw * 0.8 - (run ? 15 : 0), 0, -10],
          leftLowerArm: [run ? -85 : -25 - Math.max(0, -sn) * 15, 0, 0], rightLowerArm: [run ? -85 : -25 - Math.max(0, sn) * 15, 0, 0],
          spine: [run ? 10 : 3, sn * 6, 0], chest: [run ? 6 : 0, -sn * 8 * (1 + s.swagger), 0], head: [run ? -10 : -2, sn * 4, 0],
          root: [Math.abs(cs) * (run ? 0.05 : 0.025) * s.bounce - (run ? 0.06 : 0.01), run ? 12 : 2, sn * (run ? 8 : 5)],
        };
        return p;
      }
      case 'guard': return clone(getPose('guard', this.stance));
      case 'charge': { const p = clone(getPose('charge', this.stance)); add(p, 'chest', [Math.sin(t * 18) * 1.5, 0, 0]); return p; }
      case 'jump': return clone(getPose('jumpUp', this.stance));
      case 'fall': return clone(getPose('fall', this.stance));
      case 'down': return clone(getPose('down', this.stance));
      case 'defeat': return clone(getPose('defeat', this.stance));
      case 'victory': { const p = clone(getPose(this.victoryPose, this.stance)); add(p, 'chest', [Math.sin(t * 2) * 1.5, 0, 0]); return p; }
    }
  }

  private actionPose(a: Action): Pose {
    const u = Math.min(1, a.t / a.dur);
    const k = a.keys;
    if (u <= k[0].t) return getPose(k[0].pose, this.stance);
    for (let i = 0; i < k.length - 1; i++) {
      if (u <= k[i + 1].t) {
        const w = (u - k[i].t) / Math.max(1e-4, k[i + 1].t - k[i].t);
        return lerpPose(getPose(k[i].pose, this.stance), getPose(k[i + 1].pose, this.stance), easeInOut(w));
      }
    }
    return getPose(k[k.length - 1].pose, this.stance);
  }

  update(dt: number) {
    dt *= this.timeScale;
    this.t += dt;
    let target = this.basePose();
    let rate = this.rate;
    const a = this.action;
    if (a) {
      a.t += dt;
      if (a.t >= a.dur) { if (a.loop) a.t %= a.dur; else this.action = null; }
      if (this.action) {
        const ap = this.actionPose(a);
        if (a.mask === 'full') target = ap;
        else for (const [k, v] of Object.entries(ap)) if (UPPER.has(k as BoneName)) (target as Record<string, V3>)[k] = v;
        rate = a.rate;
      }
    }
    const f = 1 - Math.exp(-rate * dt);
    const keys = [...BONES, 'root'] as (BoneName | 'root')[];
    for (const k of keys) {
      const want = target[k] ?? [0, 0, 0];
      const cur = this.out.get(k) ?? [...want] as V3;
      for (let i = 0; i < 3; i++) cur[i] += (want[i] - cur[i]) * f;
      this.out.set(k, cur);
    }
    this.apply();
  }

  /** 정지된 시간 속에서도 포즈를 그대로 유지하도록, 계산 없이 현재 포즈만 다시 적용 */
  apply() {
    const T = this.target;
    const q = new THREE.Quaternion(), e = new THREE.Euler();
    for (const n of BONES) {
      const b = T.bones[n]; if (!b) continue;
      const v = this.out.get(n); if (!v) continue;
      // 몸통 비틀기는 골반→척추→가슴으로 누적되므로 각 단계는 절반만 적용해요.
      const tw = n === 'spine' || n === 'chest' ? 0.5 : 1;
      e.set(v[0] * D, v[1] * D * tw, v[2] * D);
      if (T.bind?.[n]) b.quaternion.copy(T.bind[n]!).multiply(q.setFromEuler(e));
      else b.rotation.copy(e);
    }
    const r = this.out.get('root');
    const hips = T.bones.hips;
    if (r && hips) {
      const rest = T.rest.hips!;
      hips.position.y = rest.y + r[0] * (T.height / 1.8);
      e.set((r[1] + this.extraRoll) * D, (r[2] * 0.5 + this.extraYaw) * D, 0, 'YXZ');
      if (T.bind?.hips) hips.quaternion.copy(T.bind.hips!).multiply(q.setFromEuler(e));
      else hips.rotation.copy(e);
    }
  }
}

const clone = (p: Pose): Pose => JSON.parse(JSON.stringify(p));
function add(p: Pose, k: BoneName, v: V3) { const c = p[k] ?? [0, 0, 0]; p[k] = [c[0] + v[0], c[1] + v[1], c[2] + v[2]]; }
function addRoot(p: Pose, v: V3) { const c = p.root ?? [0, 0, 0]; p.root = [c[0] + v[0], c[1] + v[1], c[2] + v[2]]; }
function lerpPose(a: Pose, b: Pose, w: number): Pose {
  const o: Pose = {};
  const ks = new Set([...Object.keys(a), ...Object.keys(b)]) as Set<keyof Pose>;
  for (const k of ks) {
    const x = a[k] ?? [0, 0, 0], y = b[k] ?? [0, 0, 0];
    o[k] = [x[0] + (y[0] - x[0]) * w, x[1] + (y[1] - x[1]) * w, x[2] + (y[2] - x[2]) * w];
  }
  return o;
}
const easeInOut = (x: number) => x * x * (3 - 2 * x);
