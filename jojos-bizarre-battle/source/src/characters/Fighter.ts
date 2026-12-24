import * as THREE from 'three';
import { FighterDef, MoveDef, PassiveDef, BodySpec } from '../types';
import { buildRig, RigModel } from './Rig';
import { Animator, BaseState } from './Animator';
import { Stand } from './Stand';
import { GLBModel, playClip, tryLoadGLB } from './ModelLoader';

/**
 * CharacterController: 모델(CharacterModel) · 애니메이터 · 능력치 · 전투 상태를 묶어요.
 * 모델은 교체 가능(절차적 목각인형 ↔ GLB)하고, 전투 로직은 모델이 무엇이든 같은 값(위치·방향·상태)만 써요.
 */
export type FState = 'idle' | 'move' | 'attack' | 'skill' | 'hitstun' | 'knock' | 'down' | 'dodge' | 'guard' | 'charge' | 'dead' | 'cinematic';

export interface Status { slow: number; freeze: number; stun: number; confuse: number; bomb: number; spin: number; overload: number; seal: number; root: number }

export interface ActiveMove { def: MoveDef; t: number; hitSets: Set<Fighter>[]; multi: Map<Fighter, number>; shot: boolean; tag: string; dmgMul: number; onHit?: (t: Fighter) => void }

export class Fighter {
  root = new THREE.Group();     // 위치·회전의 기준(전투 로직은 이것만 봐요)
  model!: RigModel | null;
  glb: GLBModel | null = null;
  anim!: Animator;
  stand: Stand | null = null;
  yaw = 0;
  vel = new THREE.Vector3();
  vy = 0;
  state: FState = 'idle';
  stateT = 0;
  move: ActiveMove | null = null;
  comboIdx = -1;
  queued: 'light' | 'heavy' | null = null;
  queuedT = 0;
  hp: number; maxHp: number; atk: number; defense: number; speed: number;
  res: number; ult = 0;
  cds: Record<string, number> = {};
  dodgeCd = 0;
  invuln = 0;
  armorT = 0;
  parryT = 0;
  counter: { t: number; kind: string } | null = null;
  guarding = false;
  standOn = false;
  status: Status = { slow: 0, freeze: 0, stun: 0, confuse: 0, bomb: 0, spin: 0, overload: 0, seal: 0, root: 0 };
  timers: { t: number; fn: () => void }[] = [];
  target: Fighter | null = null;
  lockOn = false;
  dead = false;
  removeT = 0;
  phase = 0;
  adapt = new Map<string, number>();  // 아자르 적응
  lastHitBy = '';
  ai: { update(f: Fighter, dt: number): void } | null = null;
  passives: PassiveDef[] = [];
  level = 1;
  team: 'player' | 'enemy';
  stopMoveT = 0;                // 적의 시간 정지 안에서 움직일 수 있는 남은 시간
  stats = { dealt: 0, taken: 0, maxCombo: 0, combo: 0, comboT: 0, parries: 0, dodges: 0, kills: 0 };
  breathStance = false;
  scale = 1;
  extra: Record<string, number> = {};

  constructor(public def: FighterDef, team: 'player' | 'enemy', level = 1, costume = 0, public mul = { hp: 1, atk: 1 }) {
    this.team = team;
    this.level = level;
    this.passives = def.passives.filter((p) => p.lv <= level);
    const L = level - 1;
    this.maxHp = Math.round(def.stats.hp * (1 + 0.06 * L) * (1 + this.pv('hp')) * mul.hp);
    this.hp = this.maxHp;
    this.atk = def.stats.atk * (1 + 0.05 * L) * (1 + this.pv('atk')) * mul.atk;
    this.defense = def.stats.def * (1 + 0.02 * L) * (1 + this.pv('def'));
    this.speed = def.stats.speed;
    this.res = def.resource.start;
    const c = def.costumes[costume] ?? def.costumes[0];
    this.setBody({ ...def.body, wood: c.wood, joint: c.joint, accent: c.accent });
  }

  /** 패시브 수치 합 */
  pv(key: string) { return this.passives.filter((p) => p.key === key).reduce((a, p) => a + p.value, 0); }

  setBody(body: BodySpec) {
    if (this.model) this.root.remove(this.model.root);
    this.model = buildRig(body);
    this.root.add(this.model.root);
    const st = this.def.stance;
    this.anim = new Animator(this.model, st, { stride: st === 'brawler' ? 1.15 : st === 'elegant' ? 0.85 : 1, bounce: st === 'boxer' ? 1.6 : 1, swagger: st === 'cool' || st === 'elegant' ? 1 : 0.3 });
    this.anim.victoryPose = { gentle: 'victory_fist', cool: 'victory_point', brawler: 'victory_fist', elegant: 'victory_point', gunslinger: 'victory_hat', regal: 'stance_regal', boxer: 'victory_fist', beast: 'stance_beast' }[st];
  }

  /** GLB 가 있으면 비동기로 교체(실패하면 목각인형 유지) */
  async tryGLB() {
    const g = await tryLoadGLB(this.def.id, this.def.body.height);
    if (!g) return;
    if (this.model) this.root.remove(this.model.root);
    this.model = null;
    this.glb = g;
    this.root.add(g.root);
    const prev = this.anim;
    this.anim = new Animator(g.target, this.def.stance, prev.style);
    if (g.mixer) playClip(g, 'idle');
  }

  attachStand(scene: THREE.Object3D) {
    if (this.def.stand) this.stand = new Stand(this.def.stand, scene, this);
  }

  get pos() { return this.root.position; }
  get forward() { return new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
  get airborne() { return this.root.position.y > 0.05 || this.vy > 0; }
  get height() { return this.def.body.height * this.scale; }
  get alive() { return !this.dead; }
  get busy() { return ['attack', 'skill', 'hitstun', 'knock', 'down', 'dodge', 'charge', 'dead', 'cinematic'].includes(this.state); }
  get disabled() { return this.status.freeze > 0 && this.def.kind !== 'boss' ? false : this.status.stun > 0 || this.status.seal > 0; }

  setState(s: FState) { this.state = s; this.stateT = 0; }
  after(t: number, fn: () => void) { this.timers.push({ t, fn }); }

  faceTo(p: THREE.Vector3, instant = false) {
    const want = Math.atan2(p.x - this.pos.x, p.z - this.pos.z);
    if (instant) this.yaw = want;
    else { let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); this.yaw += d * 0.5; }
  }

  /** 애니메이션 상태를 전투 상태에 맞게 갱신 */
  syncAnim(moving: number) {
    const a = this.anim;
    let b: BaseState = 'idle';
    if (this.dead) b = this.def.kind === 'hero' ? 'defeat' : 'down';
    else if (this.state === 'down' || this.status.seal > 0) b = this.status.seal > 0 ? 'guard' : 'down';
    else if (this.state === 'guard') b = 'guard';
    else if (this.state === 'charge') b = 'charge';
    else if (this.airborne) b = this.vy > 0 ? 'jump' : 'fall';
    else if (moving > 0.15) b = moving > 0.7 ? 'run' : 'walk';
    a.setBase(b);
    a.speed = moving;
    if (this.glb?.mixer) {
      const want = b === 'run' ? 'run' : b === 'walk' ? 'walk' : this.state === 'attack' ? 'attack' : b === 'guard' ? 'guard' : this.dead ? 'defeat' : 'idle';
      if (this.extra.clip !== want.length) { this.extra.clip = want.length; playClip(this.glb, want); }
    }
  }

  dispose(scene: THREE.Object3D) { scene.remove(this.root); this.stand?.dispose(scene); }
}
