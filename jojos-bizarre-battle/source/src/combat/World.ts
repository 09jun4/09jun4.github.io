import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import { HitDef, MoveDef } from '../types';
import { Stage, Prop } from '../stages/Stage';
import { Effects } from '../rendering/Effects';
import { audio, Sfx } from '../core/Audio';
import { toon } from '../rendering/Materials';

/**
 * 전투 월드: 히트 판정 · 피해 · 방어/패링/반격 · 투사체 · 소환물 · 함정 · 시간 제어(정지/삭제/슬로모션/히트스톱).
 * 시간 제어는 객체별 timeScale 로 처리해서, 애니메이션·AI·투사체·타이머가 모두 같은 규칙으로 멈춰요.
 */
export interface Projectile {
  owner: Fighter; kind: string; pos: THREE.Vector3; vel: THREE.Vector3; life: number; radius: number;
  hit: HitDef; color: number; mesh: THREE.Object3D; homing?: Fighter | null; pierce?: boolean; hitSet: Set<Fighter>;
  onHit?: (t: Fighter, p: Projectile) => void; stopT: number; spin: number; dmgMul: number;
}
export interface Hazard {
  kind: string; owner: Fighter; pos: THREE.Vector3; t: number; radius: number; mesh?: THREE.Object3D;
  target?: Fighter | null; prop?: Prop; data?: Record<string, number>;
}
export interface Summon { kind: string; owner: Fighter; pos: THREE.Vector3; t: number; hp: number; mesh: THREE.Object3D; cd: number; angle: number }

export interface WorldEvents {
  shake(a: number): void;
  word(text: string, at: THREE.Vector3, color?: string, size?: number): void;
  banner(text: string, sub?: string): void;
  flash(color: string, dur: number, invert?: boolean): void;
  speed(dur?: number): void;
  hit(attacker: Fighter, target: Fighter, dmg: number, heavy: boolean): void;
  kill(target: Fighter, by: Fighter): void;
  cinematic(f: Fighter, kind: string, dur: number): void;
  phase(f: Fighter, n: number): void;
}

const tmp = new THREE.Vector3();

export class World {
  fighters: Fighter[] = [];
  projectiles: Projectile[] = [];
  hazards: Hazard[] = [];
  summons: Summon[] = [];
  time = 0;
  hitstop = 0;
  slow = { t: 0, scale: 1 };
  stop: { owner: Fighter; t: number; total: number } | null = null;
  erase: { owner: Fighter; t: number } | null = null;
  ripple = -1;
  difficulty = 1;
  camera!: THREE.Camera;

  constructor(public scene: THREE.Scene, public stage: Stage, public fx: Effects, public ev: WorldEvents) {}

  add(f: Fighter) {
    this.fighters.push(f);
    this.scene.add(f.root);
    f.attachStand(this.scene);
    f.tryGLB();
  }
  remove(f: Fighter) { f.dispose(this.scene); this.fighters = this.fighters.filter((x) => x !== f); }
  enemiesOf(f: Fighter) { return this.fighters.filter((x) => x.team !== f.team && x.alive); }
  alliesOf(f: Fighter) { return this.fighters.filter((x) => x.team === f.team && x.alive && x !== f); }
  nearestEnemy(f: Fighter, max = 99) {
    let best: Fighter | null = null, bd = max;
    for (const e of this.enemiesOf(f)) { const d = e.pos.distanceTo(f.pos); if (d < bd) { bd = d; best = e; } }
    return best;
  }

  /** 객체별 시간 배율: 시간 정지·슬로모션·감각 폭주·동결을 한곳에서 계산 */
  scaleFor(f: Fighter): number {
    if (this.stop && this.stop.owner !== f) {
      if (f.stopMoveT > 0) return 1;
      return 0;
    }
    let s = this.slow.t > 0 ? this.slow.scale : 1;
    if (f.status.overload > 0) s *= 0.25;
    if (f.status.freeze > 0) s *= 0.5;
    if (f.status.slow > 0) s *= 0.6;
    return s;
  }
  ownerScale(o: Fighter) { return this.stop ? (this.stop.owner === o || (this.stop.owner.team === o.team && o.def.kind !== 'hero') ? 1 : 0) : this.slow.t > 0 ? this.slow.scale : 1; }

  // ── 동작 실행 ─────────────────────────────
  doMove(f: Fighter, m: MoveDef, tag = 'move', dmgMul = 1, onHit?: (t: Fighter) => void) {
    f.move = { def: m, t: 0, hitSets: (m.hits ?? []).map(() => new Set()), multi: new Map(), shot: false, tag, dmgMul, onHit };
    f.setState(tag === 'skill' ? 'skill' : 'attack');
    const auto = f.target && f.target.alive ? f.target : this.nearestEnemy(f, 7);
    if (auto) f.faceTo(auto.pos, true);
    const keys = m.keys;
    if (m.by === 'stand' && f.stand) {
      f.stand.play(keys, m.dur);
      f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.3, pose: 'pose_A' }, { t: 1, pose: 'ready' }], m.dur, 'upper', 18);
    } else f.anim.play(keys, m.dur, m.air ? 'full' : f.state === 'skill' ? 'full' : 'full');
    if (m.sfx) this.sfx(f, m.sfx === 'rush' ? 'whoosh' : m.sfx);
  }

  sfx(f: Fighter, s: Sfx, gain = 1) { audio.play(s, { pitch: f.def.voice.pitch, tone: f.def.voice.tone, gain }); }

  /** 이번 프레임의 동작 진행: 판정 창이 열린 시간에만 맞아요(애니메이션 시간과 동기화) */
  private stepMove(f: Fighter, dt: number) {
    const mv = f.move!;
    const m = mv.def;
    mv.t += dt;
    if (m.step && mv.t < m.dur * 0.5) {
      const near = this.nearestEnemy(f, 1.3);
      if (!near) f.pos.addScaledVector(f.forward, (m.step / (m.dur * 0.5)) * dt);
    }
    if (m.shot && !mv.shot && mv.t >= m.shot.t) {
      mv.shot = true;
      const n = m.shot.count ?? 1, sp = m.shot.spread ?? 0;
      for (let i = 0; i < n; i++) {
        const a = n > 1 ? (i / (n - 1) - 0.5) * sp * THREE.MathUtils.DEG2RAD : 0;
        this.shoot(f, m.shot.kind, a, mv.dmgMul);
      }
    }
    m.hits?.forEach((h, i) => {
      if (mv.t < h.t0 || mv.t > h.t1) return;
      const origin = m.by === 'stand' && f.stand ? f.stand.worldPos().setY(f.pos.y) : f.pos.clone();
      origin.addScaledVector(f.forward, h.offset ?? 0.3);
      for (const e of this.enemiesOf(f)) {
        if (h.every) {
          const last = mv.multi.get(e) ?? -1;
          if (mv.t - last < h.every) continue;
        } else if (mv.hitSets[i].has(e)) continue;
        if (!this.inArc(origin, f.forward, e, h.range, h.arc, f)) continue;
        mv.hitSets[i].add(e); mv.multi.set(e, mv.t);
        const r = this.applyHit(f, e, h, origin, mv.dmgMul * (m.by === 'stand' ? 1 + f.pv('standDmg') : 1), mv.tag + ':' + m.name);
        if (r === 'hit' && mv.onHit) mv.onHit(e);
      }
      // 소품 파괴
      for (const p of this.stage.props) {
        if (p.destroyed || !p.destructible) continue;
        if (origin.distanceTo(p.pos) - p.radius < h.range && this.angleOk(origin, f.forward, p.pos, h.arc)) {
          if (!mv.hitSets[i].has(p as unknown as Fighter)) {
            mv.hitSets[i].add(p as unknown as Fighter);
            this.damageProp(f, p, f.atk * h.dmg * 0.6 * (h.heavy ? 2 : 1));
          }
        }
      }
    });
    if (mv.t >= m.dur) { f.move = null; if (f.state === 'attack' || f.state === 'skill') f.setState('idle'); }
  }

  damageProp(f: Fighter, p: Prop, dmg: number) {
    if (p.bomb) { this.explode(p.pos.clone().setY(0.6), 3.2, f.team === 'player' ? this.fighters.find((x) => x.def.id === 'keene') ?? f : f, 1.8); this.stage.destroy(p); p.bomb = false; return; }
    if (this.stage.hitProp(p, dmg, f.pos)) {
      this.sfx(f, 'break');
      this.ev.shake(0.25);
      f.res = Math.min(f.def.resource.max, f.res + (f.def.id === 'daichi' ? 8 + f.pv('breakGain') : 0));
    }
  }

  angleOk(origin: THREE.Vector3, fwd: THREE.Vector3, p: THREE.Vector3, arc: number) {
    if (arc >= 359) return true;
    tmp.copy(p).sub(origin).setY(0);
    if (tmp.lengthSq() < 0.3) return true;
    return tmp.normalize().dot(fwd) >= Math.cos((arc / 2) * THREE.MathUtils.DEG2RAD);
  }
  inArc(origin: THREE.Vector3, fwd: THREE.Vector3, e: Fighter, range: number, arc: number, f: Fighter) {
    const d = Math.hypot(e.pos.x - origin.x, e.pos.z - origin.z) - 0.35 * e.def.body.height / 1.8 * e.scale;
    if (d > range) return false;
    if (Math.abs(e.pos.y - f.pos.y) > 2.2) return false;
    return this.angleOk(origin, fwd, e.pos, arc);
  }

  /**
   * 피해 적용. 반환값: 'hit' | 'guard' | 'parry' | 'dodge' | 'counter' | 'immune'
   */
  applyHit(a: Fighter, t: Fighter, h: HitDef, origin: THREE.Vector3, mul = 1, tag = ''): string {
    if (!t.alive) return 'immune';
    if (this.erase && this.erase.owner === t) return 'immune';            // 위상을 벗어난 보스에겐 닿지 않아요
    if (t.invuln > 0) { if (t.state === 'dodge') this.perfectDodge(t, a); return 'dodge'; }
    const at = t.pos.clone().setY(t.pos.y + t.height * 0.6);
    // 반격 자세(수 읽기·정밀 반격)
    if (t.counter && t.counter.t > 0) { this.triggerCounter(t, a); return 'counter'; }
    // 선견(일 판타스마)
    if (t.def.id === 'fantasma' && t.state !== 'attack' && t.state !== 'skill' && !t.disabled && Math.random() < (t.phase >= 1 ? 0.5 : 0.35)) {
      const side = new THREE.Vector3(-t.forward.z, 0, t.forward.x).multiplyScalar(Math.random() < 0.5 ? 2.6 : -2.6);
      this.fx.ghost(t.root, 0xc060ff);
      t.pos.add(side); this.stage.collide(t.pos, 0.5);
      this.ev.word('선견', at, '#d9a0ff', 0.9);
      return 'dodge';
    }
    // 패링
    if (t.parryT > 0 && !h.unblockable) { this.parry(t, a); return 'parry'; }
    let dmg = a.atk * h.dmg * mul * (0.92 + Math.random() * 0.16);
    // 호흡 실은 공격
    if ((a.def.id === 'edmund' || a.def.id === 'leo') && a.res >= 20 && !tag.startsWith('skill')) {
      a.res -= 4; dmg *= 1.4 * (1 + a.pv('breathDmg'));
      if (t.def.undead) dmg *= 2;
      this.fx.burst(at, a.def.ripple ?? 0xffc83d, 8, 5, 0.25, 0.4, 0);
    }
    if (Math.random() < 0.05 + a.pv('crit')) { dmg *= 1.5; this.ev.word('치명!', at, '#ffe14d', 1.1); }
    dmg /= t.defense;
    // 적응(아자르): 같은 기술 연속 피격 시 감소
    if (t.def.id === 'ahzar' && tag) {
      const n = t.adapt.get(tag) ?? 0; t.adapt.set(tag, n + 1);
      if (t.lastHitBy !== tag) t.adapt.set(t.lastHitBy, 0);
      t.lastHitBy = tag;
      dmg *= 1 - Math.min(0.6, n * 0.15);
      if (n === 3) this.ev.word('적응', at, '#fff0a0', 1);
    }
    // 방어
    const guarding = t.state === 'guard' && !h.unblockable && t.forward.dot(tmp.copy(origin).sub(t.pos).setY(0).normalize()) > -0.2;
    if (guarding) {
      dmg *= 1 - Math.min(0.95, t.def.guard + t.pv('guard'));
      this.damage(a, t, dmg, false);
      t.vel.addScaledVector(tmp.copy(t.pos).sub(origin).setY(0).normalize(), h.kb * 0.3);
      this.fx.spark(at, 0x9fc8ff, 0.8, this.camera);
      this.sfx(t, 'guard');
      this.hitstop = Math.max(this.hitstop, 0.03);
      return 'guard';
    }
    // 반사 나방(루카)
    const moth = this.summons.find((s) => s.owner === t && s.kind === 'moth');
    if (moth) {
      moth.hp = 0;
      this.fx.burst(moth.pos, 0xb6ff7a, 14, 4);
      this.damage(t, a, dmg * 1.0, true);
      this.ev.word('반사', a.pos.clone().setY(a.height), '#b6ff7a', 1);
      return 'counter';
    }
    if (t.def.id === 'leo' && Math.random() < t.pv('luck')) { this.ev.word('운 좋게 빗나감', at, '#6fe0ff', 0.8); return 'dodge'; }
    this.damage(a, t, dmg, true, h.heavy);
    if (a.def.id === 'luca' && a.pv('lifesteal')) a.hp = Math.min(a.maxHp, a.hp + dmg * a.pv('lifesteal'));
    if (a.def.id === 'vallis' && a.phase >= 1) { a.hp = Math.min(a.maxHp, a.hp + dmg * 0.3); }

    // 반응: 경직·넉백·띄우기 (슈퍼아머는 일반 공격 경직 무시)
    const dir = tmp.copy(t.pos).sub(origin).setY(0);
    if (dir.lengthSq() < 1e-4) dir.copy(a.forward);
    dir.normalize();
    const armored = (t.def.armor ?? 0) > 0 && !h.heavy && t.state === 'attack';
    if (!armored && t.alive) {
      t.vel.addScaledVector(dir, h.kb);
      if (h.up && h.up > 0) t.vy = Math.max(t.vy, h.up * (t.def.kind === 'boss' ? 0.6 : 1));
      else if (h.up && h.up < 0 && t.airborne) t.vy = h.up;
      else if (t.airborne) t.vy = Math.max(t.vy, 3.2);   // 공중 콤보 유지
      t.move = null; t.counter = null;
      if (t.state === 'charge') this.ev.word('끊김', at, '#ccc', 0.8);
      const knock = h.kb >= 8 || (h.up ?? 0) >= 6;
      t.setState(knock ? 'knock' : 'hitstun');
      t.extra.stun = h.stun * (t.def.kind === 'boss' ? 0.6 : 1);
      t.anim.play([{ t: 0, pose: knock ? 'knock' : 'hitF' }, { t: 1, pose: knock ? 'knock' : 'hitF' }], h.stun, 'full', 30);
      t.faceTo(a.pos, true);
      t.stand?.anim.stop();
    }
    // 연출: 히트스톱 · 스파크 · 흔들림 · 의성어
    const strong = h.heavy || h.dmg >= 1.6;
    this.hitstop = Math.max(this.hitstop, h.stop ?? (strong ? 0.1 : 0.04));
    const hc = a.def.hitColor;
    this.fx.spark(at, hc, strong ? 2.2 : 1, this.camera);
    this.fx.burst(at, hc, strong ? 26 : 10, strong ? 9 : 5, strong ? 0.35 : 0.22, 0.45);
    if (strong) { this.fx.ring(at, hc, 3.2, 0.35, false, dir); this.ev.shake(0.45); this.ev.speed(220); this.ev.word(Math.random() < 0.5 ? 'ドン!' : 'バキッ', at, '#fff', 1.4); }
    else { this.ev.shake(0.12); if (Math.random() < 0.2) this.ev.word(Math.random() < 0.5 ? 'ドッ' : 'ゴッ', at, '#fff', 0.8); }
    this.sfx(t, strong ? 'hitHeavy' : 'hit');
    this.ev.hit(a, t, dmg, strong);
    return 'hit';
  }

  /** 실제 체력 감소 + 기록 + 궁극기 충전 */
  damage(a: Fighter, t: Fighter, dmg: number, countCombo: boolean, heavy = false) {
    dmg = Math.max(1, Math.round(dmg));
    t.hp -= dmg;
    a.stats.dealt += dmg; t.stats.taken += dmg;
    a.ult = Math.min(100, a.ult + (dmg / a.atk) * 3.2 * (1 + a.pv('ultGain')));
    t.ult = Math.min(100, t.ult + (dmg / Math.max(1, t.maxHp)) * 60);
    if (a.def.id === 'ren') a.res = Math.min(100, a.res + 2.5);
    if (a.def.id === 'wyatt') a.res = Math.min(100, a.res + 2);
    if (a.def.id === 'daichi') a.res = Math.min(100, a.res + 1.5);
    if (countCombo) { a.stats.combo++; a.stats.comboT = 1.6; a.stats.maxCombo = Math.max(a.stats.maxCombo, a.stats.combo); }
    t.stats.combo = 0;
    void heavy;
    if (t.hp <= 0 && t.alive) this.kill(t, a);
    // 보스 페이즈
    if (t.def.phases && t.alive) {
      const ratio = t.hp / t.maxHp;
      while (t.phase < t.def.phases.length && ratio <= t.def.phases[t.phase]) { t.phase++; this.ev.phase(t, t.phase); }
    }
  }

  kill(t: Fighter, by: Fighter) {
    t.hp = 0; t.dead = true; t.setState('dead'); t.move = null;
    t.vel.addScaledVector(by.forward, 6); t.vy = Math.max(t.vy, 4);
    by.stats.kills++;
    this.slow = { t: t.def.kind === 'boss' ? 1.6 : 0.25, scale: t.def.kind === 'boss' ? 0.18 : 0.4 };
    if (t.def.kind === 'boss') { this.ev.flash('#fff', 260, true); this.ev.shake(1); }
    this.summons.filter((s) => s.owner === t).forEach((s) => (s.hp = 0));
    if (this.stop?.owner === t) this.endStop();
    if (this.erase?.owner === t) this.erase = null;
    t.stand?.summon(false);
    this.ev.kill(t, by);
  }

  parry(t: Fighter, a: Fighter) {
    t.stats.parries++;
    t.ult = Math.min(100, t.ult + 12);
    if (t.def.id === 'ren') t.res = Math.min(100, t.res + t.pv('parryTime'));
    a.move = null; a.setState('hitstun'); a.extra.stun = 1.1;
    a.anim.play([{ t: 0, pose: 'hitF' }, { t: 1, pose: 'hitF' }], 1.1, 'full', 30);
    this.slow = { t: 0.7, scale: 0.3 };
    const at = t.pos.clone().setY(t.height * 0.7).addScaledVector(t.forward, 0.6);
    this.fx.spark(at, 0xffffff, 2.6, this.camera);
    this.fx.ring(at, 0xffffff, 2.5, 0.5, false, t.forward);
    this.ev.flash('rgba(255,255,255,.5)', 140);
    this.ev.word('패링!', at, '#ffe14d', 1.4);
    this.sfx(t, 'parry');
  }

  perfectDodge(t: Fighter, a: Fighter) {
    if (t.extra.perfect) return;
    t.extra.perfect = 1;
    this.slow = { t: 0.45, scale: 0.35 };
    this.ev.word('회피', t.pos.clone().setY(t.height), '#9fd3ff', 1);
    void a;
  }

  triggerCounter(t: Fighter, a: Fighter) {
    const kind = t.counter!.kind;
    t.counter = null;
    t.invuln = 0.5;
    this.ev.word('반격', t.pos.clone().setY(t.height), '#fff', 1.3);
    this.sfx(t, 'parry');
    if (kind === 'read') {
      // 상대 뒤로 돌아 들어가 반격
      const back = a.pos.clone().addScaledVector(a.forward, -1.4);
      this.fx.ghost(t.root, 0x6fe0ff);
      t.pos.copy(back.setY(0)); t.faceTo(a.pos, true);
    }
    this.slow = { t: 0.35, scale: 0.3 };
    const m: MoveDef = { name: '반격', keys: [{ t: 0, pose: 'wind_R' }, { t: 0.4, pose: 'straight_R' }, { t: 1, pose: 'ready' }], dur: 0.5, by: t.stand ? 'stand' : 'self', hits: [{ t0: 0.12, t1: 0.25, range: 2.6, arc: 120, dmg: kind === 'read' ? 2.2 : 3.0, kb: 10, stun: 0.8, heavy: true, stop: 0.14 }], sfx: 'heavy' };
    this.doMove(t, m, 'skill');
  }

  // ── 투사체 ───────────────────────────────
  private projGeo = new Map<string, THREE.BufferGeometry>();
  makeProjMesh(kind: string, color: number): THREE.Object3D {
    const g = (k: string, f: () => THREE.BufferGeometry) => { let x = this.projGeo.get(k); if (!x) { x = f(); this.projGeo.set(k, x); } return x; };
    const glow = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    let m: THREE.Mesh;
    switch (kind) {
      case 'knife': m = new THREE.Mesh(g('knife', () => { const c = new THREE.ConeGeometry(0.06, 0.55, 4); c.rotateX(Math.PI / 2); return c; }), toon(0xdde4ee, { spec: 0.8 })); break;
      case 'wind': m = new THREE.Mesh(g('wind', () => new THREE.TorusGeometry(0.5, 0.06, 4, 16, Math.PI)), glow); m.rotation.x = Math.PI / 2; break;
      case 'seed': m = new THREE.Mesh(g('seed', () => new THREE.SphereGeometry(0.12, 8, 6)), toon(0x9bf26b, { emissive: 0x2a6a1a })); break;
      case 'shard': m = new THREE.Mesh(g('shard', () => { const c = new THREE.OctahedronGeometry(0.22); c.scale(0.6, 0.6, 1.6); return c; }), glow); break;
      case 'bubble': m = new THREE.Mesh(g('bubble', () => new THREE.SphereGeometry(0.4, 14, 10)), new THREE.MeshBasicMaterial({ color: 0xffd0a0, transparent: true, opacity: 0.25, depthWrite: false })); break;
      case 'bullet': m = new THREE.Mesh(g('bullet', () => new THREE.SphereGeometry(0.09, 6, 4)), glow); break;
      default: m = new THREE.Mesh(g('spin', () => new THREE.TorusGeometry(0.16, 0.05, 6, 14)), glow); // 회전탄
    }
    const grp = new THREE.Group(); grp.add(m);
    this.scene.add(grp);
    return grp;
  }

  shoot(f: Fighter, kind: string, angle = 0, dmgMul = 1, from?: THREE.Vector3) {
    const dir = f.forward.applyAxisAngle(new THREE.Vector3(0, 1, 0), angle);
    const tgt = f.target?.alive ? f.target : this.nearestEnemy(f, 30);
    if (tgt && !angle && kind !== 'spinInf') { dir.copy(tgt.pos).sub(f.pos).setY(0).normalize(); }
    const start = from ?? f.pos.clone().setY(f.pos.y + f.height * 0.72).addScaledVector(dir, 0.6);
    const act = f.stand?.act ?? 0;
    const presets: Record<string, [number, number, number, Partial<HitDef>, number]> = {
      // speed, life, radius, hit, color
      spin: [24, 1.2, 0.35, { dmg: act === 0 ? 0.7 : act === 1 ? 0.8 : 0.9, kb: 1.5, stun: 0.25 }, 0xff9ecf],
      spinBig: [20, 1.5, 0.55, { dmg: 2.2, kb: 7, stun: 0.6, heavy: true }, 0xffe066],
      spinInf: [16, 2.5, 0.7, { dmg: 3.0, kb: 4, stun: 1, heavy: true, unblockable: true }, 0xffd0ec],
      bullet: [18, 1.6, 0.3, { dmg: 0.7, kb: 1, stun: 0.2 }, 0xffd06a],
      knife: [20, 2.0, 0.35, { dmg: 0.55, kb: 1, stun: 0.2 }, 0xdde4ee],
      wind: [15, 1.5, 0.7, { dmg: 0.9, kb: 3, stun: 0.3 }, 0xfff0a0],
      seed: [16, 1.2, 0.3, { dmg: 0.45, kb: 0.8, stun: 0.15 }, 0x9bf26b],
      shard: [26, 1.2, 0.35, { dmg: 1.1, kb: 3, stun: 0.3 }, 0x5ff0c0],
      bubble: [2.6, 9, 0.8, { dmg: 1.6, kb: 6, stun: 0.6, heavy: true }, 0xffd0a0],
      reflect: [22, 1.5, 0.4, { dmg: 1.5, kb: 4, stun: 0.4 }, 0x6fe0ff],
    };
    const [spd, life, rad, hit, color] = presets[kind] ?? presets.bullet;
    const p: Projectile = {
      owner: f, kind, pos: start, vel: dir.multiplyScalar(spd), life, radius: rad,
      hit: { t0: 0, t1: 0, range: rad, arc: 360, dmg: 1, kb: 1, stun: 0.2, ...hit }, color,
      mesh: this.makeProjMesh(kind, color), hitSet: new Set(), stopT: 0, spin: 0,
      dmgMul: dmgMul * (f.def.id === 'wyatt' ? 1 + f.pv('shotDmg') : 1),
      pierce: kind === 'spinInf' || (kind === 'spinBig' && act === 2),
      homing: kind === 'bubble' ? tgt : null,
    };
    if (f.def.id === 'wyatt' && act === 1 && kind.startsWith('spin')) p.onHit = (t) => this.addHole(f, t.pos.clone(), t);
    if (kind === 'spinInf') p.onHit = (t) => { t.status.spin = 4; };
    this.projectiles.push(p);
    if (kind !== 'bubble') this.sfx(f, 'shot', 0.6);
    return p;
  }

  private stepProjectiles(dt: number) {
    for (const p of this.projectiles) {
      const s = this.ownerScale(p.owner);
      // 멈춘 시간 속에서 정지 주인이 던진 투사체는 잠시 날아가다 공중에 멈춰요.
      let sp = s;
      if (this.stop && this.stop.owner === p.owner) { p.stopT += dt; if (p.stopT > 0.18) sp = 0; }
      const d = dt * sp;
      if (d <= 0) continue;
      p.life -= d;
      if (p.homing?.alive) {
        const want = p.homing.pos.clone().setY(p.homing.pos.y + 1).sub(p.pos).normalize().multiplyScalar(p.vel.length());
        p.vel.lerp(want, Math.min(1, d * 1.5));
      }
      p.pos.addScaledVector(p.vel, d);
      p.mesh.position.copy(p.pos);
      p.spin += d * 25;
      p.mesh.children[0].rotation.y = p.spin;
      if (p.kind !== 'bubble') p.mesh.lookAt(p.pos.clone().add(p.vel));
      if (Math.random() < 0.5 && p.kind.startsWith('spin')) this.fx.burst(p.pos, p.color, 1, 1, 0.15, 0.25, 0);
      for (const e of this.fighters) {
        if (!e.alive || e.team === p.owner.team || p.hitSet.has(e)) continue;
        if (Math.hypot(e.pos.x - p.pos.x, e.pos.z - p.pos.z) > p.radius + 0.4 * e.scale || Math.abs(p.pos.y - (e.pos.y + e.height * 0.5)) > e.height * 0.7) continue;
        // 수 읽기 중이면 투사체 되돌리기
        if (e.counter?.kind === 'read') {
          e.counter = null; p.owner = e; p.vel.multiplyScalar(-1.2); p.hitSet.clear(); p.life = 1.5;
          this.ev.word('되돌림', e.pos.clone().setY(e.height), '#6fe0ff', 1.1); this.sfx(e, 'parry');
          continue;
        }
        p.hitSet.add(e);
        const r = this.applyHit(p.owner, e, p.hit, p.pos.clone().sub(p.vel.clone().normalize()), p.dmgMul, 'shot:' + p.kind);
        if (r === 'hit') p.onHit?.(e, p);
        if (p.kind === 'bubble') this.explode(p.pos.clone(), 2.4, p.owner, 1.4);
        if (!p.pierce) p.life = 0;
      }
      for (const s of this.summons) if (s.kind === 'tank' && p.owner.team === 'player' && s.pos.distanceTo(p.pos) < 0.8) { s.hp -= 1; p.life = 0; }
      if (p.pos.y < 0 || Math.hypot(p.pos.x, p.pos.z) > this.stage.def.radius + 2) p.life = 0;
      for (const pr of this.stage.props) if (!pr.destroyed && pr.pos.distanceTo(tmp.copy(p.pos).setY(0)) < pr.radius && p.pos.y < pr.height) { this.damageProp(p.owner, pr, p.owner.atk * p.hit.dmg); if (!p.pierce) p.life = 0; }
    }
    for (const p of this.projectiles) if (p.life <= 0) { this.scene.remove(p.mesh); this.fx.burst(p.pos, p.color, 6, 3, 0.2, 0.3); }
    this.projectiles = this.projectiles.filter((p) => p.life > 0);
  }

  // ── 함정·구멍·폭탄 ───────────────────────
  addHazard(h: Hazard) { this.hazards.push(h); if (h.mesh) this.scene.add(h.mesh); return h; }
  addHole(owner: Fighter, pos: THREE.Vector3, target: Fighter | null) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: 0x220011, transparent: true, opacity: 0.85 }));
    m.rotation.x = -Math.PI / 2;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 24), new THREE.MeshBasicMaterial({ color: 0xff9ecf, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01;
    const g = new THREE.Group(); g.add(m, ring); g.position.copy(pos.setY(0.03));
    if (this.hazards.filter((h) => h.kind === 'hole').length > 5) { const old = this.hazards.find((h) => h.kind === 'hole'); if (old) old.t = 0; }
    return this.addHazard({ kind: 'hole', owner, pos: g.position, t: 4 + owner.pv('holeTime'), radius: 0.7, mesh: g, target, data: { tick: 0 } });
  }

  explode(at: THREE.Vector3, radius: number, owner: Fighter, dmg: number) {
    this.fx.burst(at, 0xff8a3d, 40, 10, 0.5, 0.6, -2);
    this.fx.burst(at, 0x444444, 20, 4, 0.7, 1.0, 1);
    this.fx.ring(at.clone().setY(0.1), 0xffb070, radius * 1.4, 0.45);
    this.ev.shake(0.7); this.ev.word('ドカン', at, '#ff8a3d', 1.6);
    audio.play('boom');
    for (const e of this.fighters) {
      if (!e.alive || e === owner || e.team === owner.team) continue;
      if (e.pos.distanceTo(at) < radius + 0.4) this.applyHit(owner, e, { t0: 0, t1: 0, range: radius, arc: 360, dmg, kb: 9, up: 5, stun: 0.7, heavy: true, unblockable: false }, at, 1, 'boom');
    }
    for (const p of this.stage.props) if (!p.destroyed && p.destructible && p.pos.distanceTo(at) < radius + p.radius) this.stage.destroy(p);
  }

  private stepHazards(dt: number) {
    for (const h of this.hazards) {
      const d = dt * this.ownerScale(h.owner);
      if (d <= 0) continue;
      h.t -= d;
      switch (h.kind) {
        case 'trap': // 레오의 코일 함정
          for (const e of this.enemiesOf(h.owner)) if (e.pos.distanceTo(h.pos) < h.radius && !e.airborne) {
            this.applyHit(h.owner, e, { t0: 0, t1: 0, range: 1, arc: 360, dmg: 1.2, kb: 1, up: 3, stun: 2, heavy: true }, h.pos, 1, 'skill:trap');
            e.status.stun = 2; this.fx.burst(h.pos.clone().setY(0.5), 0x6fe0ff, 30, 6); this.fx.ring(h.pos.clone().setY(0.1), 0x6fe0ff, 2.5); h.t = 0; break;
          }
          if (h.mesh) h.mesh.rotation.y += d * 2;
          break;
        case 'vine':
          if ((h.data!.tick -= d) <= 0) {
            h.data!.tick = 0.5;
            for (const e of this.enemiesOf(h.owner)) if (e.pos.distanceTo(h.pos) < h.radius) { e.status.root = Math.max(e.status.root, 0.6); this.damage(h.owner, e, h.owner.atk * 0.25, true); this.fx.burst(e.pos.clone().setY(0.4), 0x5a9a3a, 5, 3); }
          }
          if (h.mesh) h.mesh.scale.setScalar(Math.min(1, (h.data!.grow = (h.data!.grow ?? 0) + d * 4)));
          break;
        case 'hole': { // 와이엇 ACT2 회전 구멍: 목표를 쫓아가며 지속 피해
          const tg = h.target?.alive ? h.target : this.nearestEnemy(h.owner, 12);
          if (tg) { const v = tg.pos.clone().sub(h.pos).setY(0); if (v.length() > 0.2) h.pos.addScaledVector(v.normalize(), d * 5.5); }
          h.mesh!.rotation.y += d * 8;
          if ((h.data!.tick -= d) <= 0) { h.data!.tick = 0.35; for (const e of this.enemiesOf(h.owner)) if (e.pos.distanceTo(h.pos) < h.radius + 0.3) { this.damage(h.owner, e, h.owner.atk * 0.22, true); this.fx.burst(e.pos.clone().setY(0.5), 0xff9ecf, 4, 3, 0.2); } }
          break;
        }
        case 'bombmark': { // 킨의 접촉 폭탄 표식
          const tg = h.target!;
          h.pos.copy(tg.pos).setY(tg.height + 0.3);
          if (h.mesh) { h.mesh.position.copy(h.pos); h.mesh.scale.setScalar(1 + Math.sin(this.time * 20) * 0.15); }
          if (h.t <= 0) this.applyHit(h.owner, tg, { t0: 0, t1: 0, range: 1, arc: 360, dmg: tg.state === 'dodge' ? 1.2 : 2.4, kb: 8, up: 5, stun: 0.8, heavy: true, unblockable: true }, tg.pos.clone().add(tg.forward), 1, 'boom'),
            this.fx.burst(tg.pos.clone().setY(1), 0xff8a3d, 40, 9, 0.5), audio.play('boom'), this.ev.shake(0.7), this.ev.word('ドカン', tg.pos.clone().setY(1.6), '#ff8a3d', 1.6);
          break;
        }
        case 'pillar': { // 말베인의 석주 낙하: 그림자 경고 후 낙하
          const m = h.mesh!;
          const k = h.data!;
          k.fall = (k.fall ?? 1.1) - d;
          const col = m.children[1];
          col.position.y = Math.max(2.5, 2.5 + k.fall * 18);
          if (k.fall <= 0 && !k.done) {
            k.done = 1; h.t = 1.2;
            this.ev.shake(0.9); audio.play('break');
            this.fx.burst(h.pos.clone().setY(0.4), 0xbbaa99, 30, 6, 0.6, 0.9, 1);
            for (const e of this.enemiesOf(h.owner)) if (e.pos.distanceTo(h.pos) < h.radius + 0.4) this.applyHit(h.owner, e, { t0: 0, t1: 0, range: 2, arc: 360, dmg: 2.4, kb: 8, up: 4, stun: 0.8, heavy: true, unblockable: true }, h.pos, 1, 'pillar');
          }
          break;
        }
        case 'crystal': // 다이치 잔해 봉인 시각물
          if (h.target && (!h.target.alive || h.target.status.seal <= 0)) h.t = 0;
          break;
        case 'slowfield':
          break;
      }
    }
    for (const h of this.hazards) if (h.t <= 0 && h.mesh) this.scene.remove(h.mesh);
    this.hazards = this.hazards.filter((h) => h.t > 0);
  }

  // ── 소환물 ───────────────────────────────
  addSummon(s: Summon) { this.summons.push(s); this.scene.add(s.mesh); return s; }
  private stepSummons(dt: number) {
    for (const s of this.summons) {
      const d = dt * this.ownerScale(s.owner);
      if (d <= 0) continue;
      s.t -= d; s.cd -= d;
      switch (s.kind) {
        case 'sprite': {
          s.mesh.rotation.y += d * 1.5;
          s.mesh.position.y = 0.3 + Math.sin(this.time * 4 + s.angle) * 0.1;
          const tg = this.enemiesOf(s.owner).filter((e) => e.pos.distanceTo(s.pos) < 12).sort((a, b) => a.pos.distanceTo(s.pos) - b.pos.distanceTo(s.pos))[0];
          if (tg && s.cd <= 0) {
            s.cd = 0.55;
            const fake = { ...s.owner, forward: tg.pos.clone().sub(s.pos).setY(0).normalize() } as unknown as Fighter;
            void fake;
            const dir = tg.pos.clone().sub(s.pos).setY(0).normalize();
            const p = this.shoot(s.owner, 'seed', 0, 1, s.pos.clone().setY(0.8).addScaledVector(dir, 0.4));
            p.vel.copy(tg.pos.clone().setY(tg.pos.y + 1).sub(p.pos).normalize().multiplyScalar(16));
          }
          break;
        }
        case 'moth': {
          s.angle += d * 3;
          const o = s.owner.pos;
          s.pos.set(o.x + Math.cos(s.angle) * 1.1, o.y + 1.4 + Math.sin(s.angle * 2) * 0.2, o.z + Math.sin(s.angle) * 1.1);
          s.mesh.position.copy(s.pos);
          s.mesh.rotation.y = -s.angle;
          (s.mesh.children[0] as THREE.Mesh).rotation.z = Math.sin(this.time * 25) * 0.7;
          (s.mesh.children[1] as THREE.Mesh).rotation.z = -Math.sin(this.time * 25) * 0.7;
          break;
        }
        case 'tank': { // 킨의 불씨 정령
          const tg = this.nearestEnemy(s.owner, 40);
          if (tg) { const v = tg.pos.clone().sub(s.pos).setY(0); s.mesh.rotation.y = Math.atan2(v.x, v.z); s.pos.addScaledVector(v.normalize(), d * 4.2); this.stage.collide(s.pos, 0.4); }
          s.mesh.position.copy(s.pos);
          if (tg && tg.pos.distanceTo(s.pos) < 1) { s.hp = 0; this.explode(s.pos.clone().setY(0.5), 2.6, s.owner, 1.6); }
          // 플레이어 근접 공격으로 부술 수 있어요
          for (const f of this.enemiesOf(s.owner)) if (f.move && f.move.def.hits?.length && f.state === 'attack' && f.pos.distanceTo(s.pos) < 2.2 && f.forward.dot(s.pos.clone().sub(f.pos).normalize()) > 0.3) { s.hp -= d * 6; }
          if (s.hp <= 0 && s.t > 0) { s.t = 0; this.fx.burst(s.pos.clone().setY(0.4), 0x888888, 14, 4); this.ev.word('파괴', s.pos.clone().setY(1), '#fff', 0.9); }
          break;
        }
      }
      if (s.hp <= 0) s.t = 0;
    }
    for (const s of this.summons) if (s.t <= 0) { this.scene.remove(s.mesh); this.fx.burst(s.pos, 0xb6ff7a, 8, 3); }
    this.summons = this.summons.filter((s) => s.t > 0);
  }

  // ── 시간 제어 ────────────────────────────
  timeStop(owner: Fighter, dur: number) {
    if (this.stop) return;
    this.stop = { owner, t: dur, total: dur };
    this.ripple = 0;
    audio.play('timestop');
    this.ev.flash('#fff', 180, true);
    this.ev.banner(owner.team === 'player' ? '시간 정지' : '시간이 멈췄다', `${dur.toFixed(0)}초`);
    for (const f of this.fighters) if (f !== owner && f.def.id === 'ren' && f.res >= 20) { f.res -= 20; f.stopMoveT = 1; this.ev.word('멈춘 시간에 발을 들였다', f.pos.clone().setY(2.2), '#9fd3ff', 0.9); }
  }
  endStop() {
    if (!this.stop) return;
    this.stop = null; this.ripple = -1;
    audio.play('timeresume');
    this.ev.flash('rgba(255,255,255,.4)', 120);
  }

  // ── 매 프레임 ────────────────────────────
  update(dt: number, stepFighter: (f: Fighter, dt: number) => void) {
    this.time += dt;
    if (this.hitstop > 0) { this.hitstop -= dt; this.fx.update(dt * 0.15, this.camera); for (const f of this.fighters) { f.anim.apply(); f.stand?.freeze(); } return; }
    if (this.slow.t > 0) this.slow.t -= dt;
    if (this.stop) {
      this.stop.t -= dt;
      if (this.ripple >= 0) { this.ripple += dt * 2.4; if (this.ripple > 1.6) this.ripple = -1; }
      if (this.stop.t <= 0) this.endStop();
    }
    if (this.erase) { this.erase.t -= dt; if (this.erase.t <= 0) this.erase = null; }
    for (const f of [...this.fighters]) {
      const s = this.scaleFor(f);
      if (f.stopMoveT > 0) f.stopMoveT -= dt;
      if (s <= 0) { f.anim.apply(); f.stand?.freeze(); continue; }
      const d = dt * s;
      for (const t of [...f.timers]) { t.t -= d; if (t.t <= 0) { f.timers.splice(f.timers.indexOf(t), 1); t.fn(); } }
      if (f.move) this.stepMove(f, d);
      stepFighter(f, d);
    }
    this.stepProjectiles(dt);
    this.stepHazards(dt);
    this.stepSummons(dt);
    this.stage.update(dt);
    this.fx.update(this.stop ? dt * 0.05 : dt * (this.slow.t > 0 ? this.slow.scale : 1), this.camera);
  }

  clear() {
    for (const f of this.fighters) f.dispose(this.scene);
    for (const p of this.projectiles) this.scene.remove(p.mesh);
    for (const h of this.hazards) if (h.mesh) this.scene.remove(h.mesh);
    for (const s of this.summons) this.scene.remove(s.mesh);
    this.fighters = []; this.projectiles = []; this.hazards = []; this.summons = [];
    this.stop = null; this.erase = null; this.slow = { t: 0, scale: 1 }; this.hitstop = 0;
  }
}
