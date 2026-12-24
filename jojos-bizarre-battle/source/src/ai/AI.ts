import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import { World } from '../combat/World';
import * as A from '../combat/Actions';
import { buildRig } from '../characters/Rig';
import { SILAS_BEAST, BEAST_MOVES } from '../data/bosses';
import { ENEMIES } from '../data/enemies';
import { audio } from '../core/Audio';

/**
 * 적 AI(상태 머신): Idle → Approach → Attack → Dodge → Recover (Hit/Defeat 는 전투 상태가 처리)
 * 보스 AI 는 여기에 특수 기술·페이즈 전환·고유 기믹을 더해요.
 */
type S = 'idle' | 'approach' | 'attack' | 'dodge' | 'recover' | 'skill' | 'phase' | 'ult';

export class EnemyAI {
  s: S = 'idle';
  t = 0.6 + Math.random() * 0.8;
  strafe = Math.random() < 0.5 ? 1 : -1;
  aggression: number;
  skillCd: Record<string, number> = {};
  constructor(public w: World, public diff: number) { this.aggression = 0.5 + diff * 0.25; }

  /** 혼란(도발) 상태면 아무나 공격하거나 헤매요. */
  pickTarget(f: Fighter): Fighter | null {
    if (f.status.confuse > 0) {
      const others = this.w.fighters.filter((x) => x !== f && x.alive);
      return others[Math.floor((this.w.time * 0.7) % others.length)] ?? null;
    }
    return this.w.nearestEnemy(f, 60);
  }

  move(f: Fighter, dir: THREE.Vector3, dt: number, run = true) { A.step(f, this.w, dt, dir, run); }

  update(f: Fighter, dt: number) {
    const w = this.w;
    if (!f.alive || f.disabled || f.busy) { this.move(f, new THREE.Vector3(), dt); return; }
    const tg = this.pickTarget(f);
    f.target = tg;
    if (!tg) { this.move(f, new THREE.Vector3(), dt); return; }
    const to = tg.pos.clone().sub(f.pos).setY(0), dist = to.length();
    to.normalize();
    this.t -= dt;
    const ranged = f.def.ai === 'ranged';
    const reach = ranged ? 9 : 1.9 + (f.def.ai === 'tank' ? 0.4 : 0);
    let want = new THREE.Vector3();
    // 위협 감지: 플레이어가 공격 중이고 가까우면 가끔 회피
    if (tg.state === 'attack' && dist < 3 && Math.random() < dt * 1.2 * this.diff && f.def.ai !== 'tank') { A.dodge(f, w, new THREE.Vector3(-to.z, 0, to.x).multiplyScalar(this.strafe)); this.s = 'recover'; this.t = 0.6; return; }
    switch (this.s) {
      case 'idle':
        if (this.t <= 0) this.s = 'approach';
        f.faceTo(tg.pos);
        break;
      case 'approach': {
        // 여러 적이 한꺼번에 몰려들지 않게 일부는 옆으로 돌아요.
        const crowd = w.alliesOf(f).filter((o) => o.pos.distanceTo(tg.pos) < 3).length;
        if (dist > reach) want = to.clone().add(new THREE.Vector3(-to.z, 0, to.x).multiplyScalar(crowd > 0 ? 0.6 * this.strafe : 0.15 * this.strafe)).normalize();
        else if (ranged && dist < 4) want = to.clone().multiplyScalar(-1);
        if (dist <= reach + 0.2 && this.t <= 0) { this.s = 'attack'; this.t = 0; }
        if (this.t < -6) this.t = 0;
        break;
      }
      case 'attack': {
        f.faceTo(tg.pos, true);
        const r = Math.random();
        if (r < 0.28 * this.aggression) A.heavy(f, w);
        else { A.light(f, w); if (Math.random() < 0.5 * this.aggression) f.after(0.3, () => A.light(f, w)); }
        this.s = 'recover'; this.t = 1.1 / this.aggression + Math.random() * 0.8;
        break;
      }
      case 'recover':
        if (dist < 2.5 && !ranged) want = new THREE.Vector3(-to.z, 0, to.x).multiplyScalar(this.strafe * 0.5);
        if (this.t <= 0) { this.s = 'approach'; this.strafe *= -1; }
        f.faceTo(tg.pos);
        break;
    }
    this.move(f, want, dt, dist > 4);
  }
}

/**
 * 보스 AI: 기본 AI 위에 보스 고유 기믹과 페이즈별 패턴.
 */
export class BossAI extends EnemyAI {
  globalCd = 1.5;
  constructor(w: World, diff: number) { super(w, diff); this.aggression = 0.85 + diff * 0.25; }

  ready(id: string) { return (this.skillCd[id] ?? 0) <= 0; }
  use(id: string, cd: number) { this.skillCd[id] = cd / (0.8 + this.diff * 0.2); this.globalCd = 1.2; }

  update(f: Fighter, dt: number) {
    for (const k in this.skillCd) this.skillCd[k] -= dt;
    this.globalCd -= dt;
    const w = this.w;
    const tg = w.nearestEnemy(f, 80);
    if (f.alive && !f.busy && !f.disabled && tg && this.globalCd <= 0) {
      const d = tg.pos.distanceTo(f.pos);
      if (this.special(f, tg, d)) { A.step(f, w, dt, new THREE.Vector3(), false); return; }
    }
    super.update(f, dt);
  }

  /** 보스별 기믹. 발동하면 true */
  special(f: Fighter, tg: Fighter, d: number): boolean {
    const w = this.w, P = f.phase;
    const anim = (keys: string, dur: number) => { f.anim.play(keys.split(' ').map((s) => { const [pose, t] = s.split(':'); return { pose, t: +t }; }), dur); f.setState('skill'); f.extra.skillT = dur; };
    switch (f.def.id) {
      case 'vallis':
        if (this.ready('eye_beam') && d > 4 && d < 16) {
          this.use('eye_beam', 7);
          anim('ready:0 pose_point:.4 pose_point:1', 1.0);
          f.faceTo(tg.pos, true);
          w.ev.word('!', f.pos.clone().setY(f.height + 0.4), '#ff2a4a', 1.4);
          f.after(0.55, () => {
            const from = f.pos.clone().setY(f.height * 0.92), dir = f.forward;
            const to = from.clone().addScaledVector(dir, 18);
            w.fx.beam(from, to, 0xff6a8a, 0.12, 0.35);
            audio.play('shot', { pitch: 0.6 });
            for (const e of w.enemiesOf(f)) {
              const rel = e.pos.clone().sub(f.pos).setY(0);
              const along = rel.dot(dir), side = Math.abs(rel.x * dir.z - rel.z * dir.x);
              if (along > 0 && along < 18 && side < 0.7) w.applyHit(f, e, { t0: 0, t1: 0, range: 18, arc: 360, dmg: 2.2, kb: 6, stun: 0.5, heavy: true }, f.pos, 1, 'beam');
            }
          });
          return true;
        }
        if (this.ready('freeze_touch') && d < 2.6) {
          this.use('freeze_touch', 8);
          w.doMove(f, f.def.heavy, 'skill', 1, (t) => { t.status.freeze = 3; w.ev.word('동결', t.pos.clone().setY(t.height + 0.3), '#a0e0ff', 1.2); w.fx.burst(t.pos.clone().setY(1), 0xa0e0ff, 30, 4); });
          return true;
        }
        if (P >= 1 && this.ready('night_dash')) {
          this.use('night_dash', 12);
          for (let i = 0; i < 3; i++) f.after(i * 0.55, () => {
            if (!f.alive || !tg.alive) return;
            w.fx.burst(f.pos.clone().setY(1), 0x7a0f1f, 20, 4);
            const side = new THREE.Vector3(Math.cos(i * 2.1), 0, Math.sin(i * 2.1)).multiplyScalar(2);
            f.pos.copy(tg.pos).add(side).setY(0); f.faceTo(tg.pos, true);
            w.doMove(f, f.def.combo[i % 2], 'skill', 1.3);
          });
          f.setState('skill'); f.extra.skillT = 1.8;
          return true;
        }
        return false;
      case 'ahzar':
        if (this.ready('wind_blades') && d > 3) {
          this.use('wind_blades', P >= 1 ? 4.5 : 6);
          anim('ready:0 chopPrep_R:.4 chop_R:.6 ready:1', 0.8);
          f.faceTo(tg.pos, true);
          f.after(0.45, () => { for (let i = 0; i < 5; i++) w.shoot(f, 'wind', (i / 4 - 0.5) * 0.9); });
          return true;
        }
        if (P >= 2 && this.ready('evolve_dive')) {
          this.use('evolve_dive', 8);
          anim('slamPrep:0 jumpUp:.3 diveKick:.7 slam:.9 ready:1', 1.6);
          f.vy = 14;
          const at = tg.pos.clone();
          const mark = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.2, 32), new THREE.MeshBasicMaterial({ color: 0xff4040, transparent: true, opacity: 0.6, side: THREE.DoubleSide }));
          mark.rotation.x = -Math.PI / 2; mark.position.copy(at).setY(0.05);
          w.addHazard({ kind: 'slowfield', owner: f, pos: at, t: 1.2, radius: 0, mesh: mark });
          f.after(0.9, () => { f.pos.x = at.x; f.pos.z = at.z; f.vy = -25; });
          f.after(1.15, () => { for (const e of w.enemiesOf(f)) if (e.pos.distanceTo(at) < 2.6) w.applyHit(f, e, { t0: 0, t1: 0, range: 3, arc: 360, dmg: 2.6, kb: 10, up: 6, stun: 0.8, heavy: true }, at, 1, 'dive'); w.fx.ring(at.clone().setY(0.1), 0xfff0a0, 6); w.ev.shake(1); });
          return true;
        }
        if (P >= 2 && this.ready('flash') && d < 4) {
          this.use('flash', 10);
          anim('pose_B:0 pose_B:1', 0.8);
          f.after(0.4, () => { w.ev.flash('#fff8d0', 250); for (const e of w.enemiesOf(f)) if (e.pos.distanceTo(f.pos) < 5) w.applyHit(f, e, { t0: 0, t1: 0, range: 5, arc: 360, dmg: 1.6, kb: 12, stun: 0.6, heavy: true }, f.pos, 1, 'flash'); });
          return true;
        }
        return false;
      case 'malvane':
        if (this.ready('meridian_stop') && !w.stop && d < 14) {
          this.use('meridian_stop', 16 - P * 2);
          const dur = 2 + P;
          f.stand?.summon(true);
          anim('pose_A:0 pose_B:.6 ready:1', 0.6);
          w.timeStop(f, dur);
          // 멈춘 시간 속: 플레이어를 둘러싸고 나이프를 던져 둬요.
          for (let i = 0; i < 2 + P; i++) f.after(0.5 + i * 0.6, () => {
            if (!tg.alive) return;
            const a = Math.random() * Math.PI * 2;
            f.pos.copy(tg.pos).add(new THREE.Vector3(Math.cos(a) * 5, 0, Math.sin(a) * 5)); w.stage.collide(f.pos, 0.5);
            f.faceTo(tg.pos, true);
            f.anim.play([{ t: 0, pose: 'throwPrep_R' }, { t: 0.5, pose: 'throw_R' }, { t: 1, pose: 'ready' }], 0.4);
            for (let k = 0; k < 5; k++) w.shoot(f, 'knife', (k / 4 - 0.5) * 0.5);
          });
          return true;
        }
        if (this.ready('knife_fan') && d > 3.5) {
          this.use('knife_fan', 5);
          anim('ready:0 throwPrep_R:.4 throw_R:.6 ready:1', 0.7);
          f.faceTo(tg.pos, true);
          f.after(0.35, () => { for (let k = 0; k < 7; k++) w.shoot(f, 'knife', (k / 6 - 0.5) * 0.8); });
          return true;
        }
        if (P >= 1 && this.ready('pillar_drop')) {
          this.use('pillar_drop', 12);
          anim('pose_point:0 pose_point:1', 0.8);
          for (let i = 0; i < 2 + P; i++) f.after(0.2 + i * 0.35, () => {
            const at = tg.pos.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3, 0, (Math.random() - 0.5) * 3)).setY(0);
            const g = new THREE.Group();
            const sh = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.45 })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.04;
            const col = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.1, 5, 12), new THREE.MeshToonMaterial({ color: 0xb0a898 }));
            g.add(sh, col); g.position.copy(at);
            w.addHazard({ kind: 'pillar', owner: f, pos: at, t: 9, radius: 1.4, mesh: g, data: {} });
          });
          return true;
        }
        return false;
      case 'keene':
        if (this.ready('touch_bomb') && d < 2.4 && !w.hazards.some((h) => h.kind === 'bombmark')) {
          this.use('touch_bomb', 6);
          w.doMove(f, f.def.heavy, 'skill', 0.6, (t) => {
            const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), new THREE.MeshBasicMaterial({ color: 0xff8a3d }));
            w.addHazard({ kind: 'bombmark', owner: f, pos: t.pos.clone(), t: 2, radius: 0, mesh: m, target: t });
            w.ev.word('표식', t.pos.clone().setY(t.height + 0.6), '#ff8a3d', 1.3);
            audio.play('ui');
          });
          return true;
        }
        if (this.ready('seeker_tank')) {
          this.use('seeker_tank', 10);
          anim('ready:0 palm_R:.4 ready:1', 0.6);
          const g = new THREE.Group();
          const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35, 1), new THREE.MeshBasicMaterial({ color: 0xff8a3d }));
          const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshBasicMaterial({ color: 0xffd0a0, transparent: true, opacity: 0.3, wireframe: true }));
          core.position.y = shell.position.y = 0.5; g.add(core, shell);
          w.addSummon({ kind: 'tank', owner: f, pos: f.pos.clone().addScaledVector(f.forward, 1), t: 14, hp: 1, mesh: g, cd: 0, angle: 0 });
          return true;
        }
        if (this.ready('prop_mine')) {
          const props = w.stage.props.filter((p) => !p.destroyed && p.destructible && !p.bomb && p.pos.distanceTo(f.pos) < 14);
          if (props.length) {
            this.use('prop_mine', 12);
            anim('ready:0 palm_R:.5 ready:1', 0.6);
            for (const p of props.slice(0, 3)) { p.bomb = true; w.fx.burst(p.pos.clone().setY(p.height), 0xff8a3d, 10, 2); }
            w.ev.word('사물 지뢰', f.pos.clone().setY(f.height + 0.5), '#ff8a3d', 1);
            return true;
          }
        }
        if (P >= 1 && this.ready('bubble_bombs')) {
          this.use('bubble_bombs', 11);
          anim('ready:0 pose_B:.5 ready:1', 0.8);
          for (let i = 0; i < 4; i++) f.after(i * 0.2, () => { const p = w.shoot(f, 'bubble', (i - 1.5) * 0.5); p.homing = tg; });
          return true;
        }
        // 사물 지뢰는 플레이어가 가까이 가도 터져요.
        for (const p of w.stage.props) if (p.bomb && !p.destroyed && tg.pos.distanceTo(p.pos) < p.radius + 1.2) { w.explode(p.pos.clone().setY(0.6), 3.2, f, 1.8); w.stage.destroy(p); p.bomb = false; }
        return false;
      case 'fantasma':
        if (this.ready('time_erase') && !w.erase && d < 12) {
          this.use('time_erase', 14 - P * 3);
          w.erase = { owner: f, t: 2.5 };
          audio.play('erase');
          w.ev.banner('위상 이탈', '공격이 닿지 않는다');
          f.stand?.summon(true);
          f.root.visible = false;
          f.setState('skill'); f.extra.skillT = 2.5;
          f.after(1.6, () => { if (!tg.alive) return; f.pos.copy(tg.pos).addScaledVector(tg.forward, -1.6).setY(0); f.faceTo(tg.pos, true); f.root.visible = true; });
          f.after(2.4, () => { f.root.visible = true; w.doMove(f, f.def.heavy, 'skill', 1.2); });
          return true;
        }
        if (P >= 1 && this.ready('erase_chop')) {
          this.use('erase_chop', 9);
          for (let i = 0; i < 3; i++) f.after(i * 0.5, () => {
            if (!tg.alive || !f.alive) return;
            const a = Math.random() * Math.PI * 2;
            w.fx.ghost(f.root, 0x9b30ff);
            f.pos.copy(tg.pos).add(new THREE.Vector3(Math.cos(a) * 1.8, 0, Math.sin(a) * 1.8)); w.stage.collide(f.pos, 0.5);
            f.faceTo(tg.pos, true);
            w.doMove(f, f.def.combo[0], 'skill', 1.1);
          });
          f.setState('skill'); f.extra.skillT = 1.6;
          return true;
        }
        return false;
      case 'silas':
        if (P >= 1 && !f.extra.beast) {
          f.extra.beast = 1;
          f.setState('cinematic');
          w.ev.banner('야수화', '사일러스 크로우');
          w.ev.cinematic(f, 'boss_phase', 1.6);
          f.after(0.8, () => {
            f.setBody({ ...SILAS_BEAST, extras: [...SILAS_BEAST.extras] });
            f.anim.stance = 'beast';
            f.def = { ...f.def, combo: BEAST_MOVES, stance: 'beast' };
            f.atk *= 1.2;
            w.fx.burst(f.pos.clone().setY(1), 0x8bff5a, 60, 8, 0.4);
            w.ev.shake(0.8);
          });
          f.after(1.6, () => f.setState('idle'));
          void buildRig;
          return true;
        }
        if (P >= 1 && this.ready('raptor_pack') && w.fighters.filter((x) => x.team === f.team && x.alive).length < 3) {
          this.use('raptor_pack', 14);
          anim('pose_B:0 pose_B:1', 0.7);
          const def = ENEMIES.find((e) => e.id === 'raptor')!;
          for (let i = 0; i < 2; i++) {
            const r = new Fighter(def, 'enemy', 1, 0, { hp: 0.6 * this.diff, atk: 0.8 * this.diff });
            r.pos.copy(f.pos).add(new THREE.Vector3((i ? 1 : -1) * 2, 0, -1));
            r.ai = new EnemyAI(w, this.diff);
            w.add(r);
            w.fx.burst(r.pos.clone().setY(0.5), 0x8bff5a, 20, 4);
          }
          return true;
        }
        if (this.ready('pounce') && d > 4 && d < 13) {
          this.use('pounce', 7);
          anim('ready:0 jumpUp:.3 lunge:.7 ready:1', 1.0);
          f.faceTo(tg.pos, true);
          f.vy = 9; f.vel.copy(tg.pos.clone().sub(f.pos).setY(0).multiplyScalar(1.2));
          f.after(0.75, () => { for (const e of w.enemiesOf(f)) if (e.pos.distanceTo(f.pos) < 2.4) w.applyHit(f, e, { t0: 0, t1: 0, range: 2.4, arc: 360, dmg: 2, kb: 8, up: 4, stun: 0.6, heavy: true }, f.pos, 1, 'pounce'); });
          return true;
        }
        return false;
    }
    return false;
  }
}
