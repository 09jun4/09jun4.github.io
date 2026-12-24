import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import { World, WorldEvents } from '../combat/World';
import * as A from '../combat/Actions';
import { Stage } from '../stages/Stage';
import { StageDef } from '../data/stages';
import { Effects } from '../rendering/Effects';
import { EnemyAI, BossAI } from '../ai/AI';
import { FighterDef } from '../types';
import { Input } from '../core/Input';
import { audio } from '../core/Audio';
import { HUD } from '../ui/HUD';
import { BattleStats } from '../progression/Progress';
import { findDef } from '../data/registry';

/**
 * 전투 세션(캠페인·자유 전투·보스 러시 공용).
 * 웨이브 진행, 플레이어 조작, 3인칭 숄더 카메라(락온·자동 거리·충돌·시네마틱), 결과 집계를 맡아요.
 */
export interface BattleConfig {
  mode: 'campaign' | 'free' | 'rush';
  stage: StageDef;
  hero: FighterDef; heroLv: number; costume: number;
  waves: { id: string; count: number }[][];
  boss?: string;
  difficulty: number;
  carry?: { hpRatio: number; ult: number; res: number };
  label?: string;
}
export interface BattleResult extends BattleStats { hpRatio: number; ult: number; res: number; retired?: boolean }

type Cine = { kind: string; t: number; dur: number; f: Fighter };

export class Battle {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
  fx: Effects;
  stage: Stage;
  world: World;
  player!: Fighter;
  wave = -1;
  waveDelay = 0;
  phase: 'intro' | 'fight' | 'bossIntro' | 'end' = 'intro';
  introT = 2.2;
  time = 0;
  camYaw = 0;
  camPitch = 0.28;
  camDist = 5.2;
  shakeA = 0;
  cine: Cine | null = null;
  paused = false;
  done = false;
  endT = 0;
  won = false;
  bossesDown = 0;
  lockIdx = -1;
  private camPos = new THREE.Vector3();
  private camLook = new THREE.Vector3();

  constructor(public cfg: BattleConfig, public input: Input, public hud: HUD, overlay: HTMLElement, public onEnd: (r: BattleResult) => void) {
    this.fx = new Effects(overlay);
    this.scene.add(this.fx.group);
    this.stage = new Stage(cfg.stage, this.scene, this.fx);
    const ev: WorldEvents = {
      shake: (a) => (this.shakeA = Math.max(this.shakeA, a)),
      word: (t, at, c, s) => { const p = this.toScreen(at); if (p) this.fx.word(t, p.x, p.y, c, s); },
      banner: (t, s) => this.hud.banner(t, s),
      flash: (c, d, inv) => this.fx.flash(c, d, inv),
      speed: (d) => this.fx.speedLines(d),
      hit: (a, t) => { if (t === this.player) this.hud.hurt(); void a; },
      kill: (t) => { if (t.def.kind === 'boss') { this.bossesDown++; this.hud.banner('격파!', t.def.name); audio.play('hitHeavy', { gain: 1.4 }); } },
      cinematic: (f, kind, dur) => this.startCine(f, kind, dur),
      phase: (f, n) => { this.hud.banner(`PHASE ${n + 1}`, f.def.name); this.fx.flash('rgba(255,40,60,.35)', 200); this.shakeA = 0.8; f.armorT = 1; f.invuln = 1; f.ult = 100; },
    };
    this.world = new World(this.scene, this.stage, this.fx, ev);
    this.world.camera = this.camera;
    this.world.difficulty = cfg.difficulty;

    const p = new Fighter(cfg.hero, 'player', cfg.heroLv, cfg.costume);
    p.pos.set(0, 0, 9);
    p.yaw = Math.PI;
    if (cfg.carry) { p.hp = Math.max(1, Math.round(p.maxHp * cfg.carry.hpRatio)); p.ult = cfg.carry.ult; p.res = cfg.carry.res; }
    this.world.add(p);
    this.player = p;
    if (p.stand) { p.standOn = true; p.stand.summon(true); }
    this.hud.setup(p, this);
    this.hud.banner(cfg.stage.part, cfg.label ?? cfg.stage.name);
    this.hud.story(cfg.mode === 'campaign' ? cfg.stage.intro : '');
    this.camPos.set(0, 6, 22);
    this.camLook.set(0, 1, 0);
  }

  /** 3D 위치 → 화면 좌표 */
  toScreen(p: THREE.Vector3) {
    const v = p.clone().project(this.camera);
    if (v.z > 1) return null;
    return { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight };
  }

  private spawnWave(i: number) {
    const list = this.cfg.waves[i];
    const n = list.reduce((a, b) => a + b.count, 0);
    let k = 0;
    for (const e of list) for (let c = 0; c < e.count; c++) {
      const def = findDef(e.id);
      if (!def) continue;
      const isBoss = def.kind === 'boss';
      const lvl = isBoss ? 1 : 1;
      const f = new Fighter(def, 'enemy', lvl, 0, { hp: (isBoss ? 1 : 1) * this.cfg.difficulty * (def.kind === 'hero' ? 1.6 : 1), atk: (0.85 + 0.15 * this.cfg.difficulty) });
      const a = Math.PI + ((k - (n - 1) / 2) * 0.5);
      f.pos.set(Math.sin(a) * 9, 0, Math.cos(a) * 9 - 2);
      f.yaw = 0;
      f.ai = isBoss || def.kind === 'hero' ? new BossAI(this.world, this.cfg.difficulty) : new EnemyAI(this.world, this.cfg.difficulty);
      // 영웅을 상대로 고르면 그 캐릭터의 기술을 AI 가 써요.
      if (def.kind === 'hero') f.ai = new HeroAI(this.world, this.cfg.difficulty);
      this.world.add(f);
      if (f.stand) { f.standOn = true; f.stand.summon(true); }
      this.fx.burst(f.pos.clone().setY(1), def.hitColor, 20, 4);
      k++;
    }
    const boss = this.world.fighters.find((f) => f.def.kind === 'boss' && f.alive);
    if (boss) {
      this.phase = 'bossIntro';
      boss.pos.set(0, 0, -6);
      this.startCine(boss, 'boss_intro', 3.2);
      this.hud.bossIntro(boss.def.name, boss.def.title, this.cfg.mode === 'campaign' ? this.cfg.stage.bossLine : '');
      audio.play('ult', { gain: 0.7 });
    } else this.hud.banner(`WAVE ${i + 1}`, i === this.cfg.waves.length - 1 && !this.cfg.boss ? 'FINAL' : '');
  }

  startCine(f: Fighter, kind: string, dur: number) {
    this.cine = { kind, t: 0, dur, f };
    if (f === this.player && kind !== 'boss_intro') this.hud.mangaPanels(f, kind);
  }

  // ── 플레이어 조작 ──
  private controlPlayer(f: Fighter, dt: number) {
    const inp = this.input;
    const lockActive = this.cine && this.cine.f !== this.player;
    const fw = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    const rt = new THREE.Vector3(-fw.z, 0, fw.x);
    const want = new THREE.Vector3().addScaledVector(fw, inp.move.y).addScaledVector(rt, inp.move.x);
    if (lockActive || this.phase !== 'fight' && this.phase !== 'intro') want.set(0, 0, 0);
    const W = this.world;
    if (!lockActive && f.state !== 'cinematic') {
      if (inp.take('light')) A.light(f, W);
      if (inp.take('heavy')) A.heavy(f, W);
      if (inp.take('dodge')) A.dodge(f, W, want.lengthSq() > 0.01 ? want : null);
      if (inp.take('parry')) A.parry(f, W);
      if (inp.take('stand')) A.toggleStand(f, W);
      if (inp.take('jump')) A.jump(f);
      for (let i = 0; i < 4; i++) if (inp.take(('skill' + (i + 1)) as 'skill1')) { if (!A.skill(f, W, i)) this.hud.deny(i); }
      if (inp.take('ult')) { if (!A.ultimate(f, W)) this.hud.deny(-1); }
      f.guarding = inp.isHeld('guard');
      A.guard(f, f.guarding);
    }
    // 소프트 타겟(락온이 없으면 가까운 적)
    if (!(f.lockOn && f.target?.alive)) { f.lockOn = false; f.target = W.nearestEnemy(f, 9); }
    A.step(f, W, dt, want, want.length() > 0.55 || !inp.touchMode);
  }

  private cycleLock() {
    const es = this.world.enemiesOf(this.player).sort((a, b) => a.pos.distanceTo(this.player.pos) - b.pos.distanceTo(this.player.pos));
    if (!es.length) { this.player.lockOn = false; return; }
    if (!this.player.lockOn) { this.lockIdx = 0; this.player.lockOn = true; }
    else { this.lockIdx++; if (this.lockIdx >= es.length) { this.player.lockOn = false; this.lockIdx = -1; return; } }
    this.player.target = es[this.lockIdx];
    audio.play('ui');
  }
  private tapLock(x: number, y: number) {
    let best: Fighter | null = null, bd = 70;
    for (const e of this.world.enemiesOf(this.player)) {
      const s = this.toScreen(e.pos.clone().setY(e.height * 0.6)); if (!s) continue;
      const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = e; }
    }
    if (best) { this.player.target = best; this.player.lockOn = true; audio.play('ui'); }
  }

  update(dt: number) {
    if (this.paused) return;
    dt = Math.min(dt, 1 / 20);
    this.time += dt;
    const inp = this.input;
    if (inp.take('lock')) this.cycleLock();
    if (inp.tapPoint) this.tapLock(inp.tapPoint.x, inp.tapPoint.y);

    // 진행
    if (this.phase === 'intro') { this.introT -= dt; if (this.introT <= 0) { this.phase = 'fight'; this.wave = 0; this.spawnWave(0); } }
    else if (this.phase === 'bossIntro') { if (!this.cine) this.phase = 'fight'; }
    else if (this.phase === 'fight') {
      const foes = this.world.fighters.filter((f) => f.team === 'enemy');
      if (!this.player.alive) this.finish(false);
      else if (foes.every((f) => !f.alive)) {
        this.waveDelay += dt;
        if (this.waveDelay > 1.6) {
          this.waveDelay = 0;
          if (this.wave < this.cfg.waves.length - 1) { this.wave++; this.spawnWave(this.wave); }
          else this.finish(true);
        }
      }
    }
    // 쓰러진 적 정리
    for (const f of [...this.world.fighters]) if (f.dead && f.team === 'enemy' && f.removeT > 2.5) { this.fx.burst(f.pos.clone().setY(0.5), 0x888888, 10, 2, 0.4); this.world.remove(f); }

    this.world.update(dt, (f, d) => {
      if (f === this.player) this.controlPlayer(f, d);
      else if (f.ai) {
        if (this.phase === 'bossIntro' || this.phase === 'end' || (this.cine && this.cine.f === this.player)) A.step(f, this.world, d, new THREE.Vector3(), false);
        else f.ai.update(f, d);
      } else A.step(f, this.world, d, new THREE.Vector3());
    });
    this.updateCamera(dt);
    this.hud.update(dt);
    if (this.phase === 'end') { this.endT -= dt; if (this.endT <= 0 && !this.done) { this.done = true; this.onEnd(this.result()); } }
    inp.endFrame();
  }

  finish(won: boolean) {
    if (this.phase === 'end') return;
    this.phase = 'end';
    this.won = won;
    this.endT = won ? 3.2 : 3;
    if (won) {
      this.player.anim.setBase('victory');
      this.player.setState('cinematic');
      this.startCine(this.player, 'victory', 3.2);
      this.hud.banner(this.cfg.mode === 'campaign' ? 'CHAPTER CLEAR' : 'VICTORY', '');
      if (this.cfg.mode === 'campaign') this.hud.story(this.cfg.stage.outro);
    } else {
      this.hud.banner('DEFEAT', '');
      this.world.slow = { t: 3, scale: 0.3 };
    }
  }

  result(retired = false): BattleResult {
    const s = this.player.stats;
    return { time: this.time, dealt: s.dealt, taken: s.taken, maxCombo: s.maxCombo, kills: s.kills, parries: s.parries, dodges: s.dodges, won: this.won && !retired, bosses: this.bossesDown, hpRatio: Math.max(0, this.player.hp / this.player.maxHp), ult: this.player.ult, res: this.player.res, retired };
  }

  // ── 카메라 ──
  private updateCamera(dt: number) {
    const inp = this.input, p = this.player;
    this.camYaw -= inp.look.x; this.camPitch = THREE.MathUtils.clamp(this.camPitch + inp.look.y, -0.15, 0.9);
    this.camDist = THREE.MathUtils.clamp(this.camDist + inp.zoom * 0.5, 3.5, 9);
    const W = this.world;
    // 시네마틱
    if (this.cine) {
      const c = this.cine; c.t += dt;
      const f = c.f, u = c.t / c.dur;
      const fw = f.forward, side = new THREE.Vector3(-fw.z, 0, fw.x);
      let pos: THREE.Vector3, look: THREE.Vector3;
      if (c.kind === 'boss_intro' || c.kind === 'boss_phase') {
        const a = u * 1.2 - 0.6;
        pos = f.pos.clone().addScaledVector(fw, 4.5 - u * 1.5).addScaledVector(side, Math.sin(a) * 3).setY(f.height * (0.5 + u * 0.3));
        look = f.pos.clone().setY(f.height * 0.8);
      } else if (c.kind === 'victory') {
        pos = f.pos.clone().addScaledVector(fw, 3.2).addScaledVector(side, 1.2 - u).setY(1.5);
        look = f.pos.clone().setY(1.2);
      } else {
        // 궁극기: 정면 클로즈업 → 측면 → 원래 카메라
        const k = Math.min(1, u * 2.2);
        pos = f.pos.clone().addScaledVector(fw, 3.4 - k * 0.9).addScaledVector(side, -1.8 + k * 3.6).setY(1.3 + k * 0.6);
        look = f.pos.clone().setY(f.height * 0.75).addScaledVector(fw, 0.5);
      }
      if (c.t === dt) { this.camPos.copy(pos); this.camLook.copy(look); } // 첫 프레임은 컷 전환(몸을 뚫고 지나가지 않게)
      this.camPos.lerp(pos, Math.min(1, dt * 6)); this.camLook.lerp(look, Math.min(1, dt * 8));
      if (c.t >= c.dur) { this.cine = null; this.camYaw = Math.atan2(p.pos.x - this.camPos.x, p.pos.z - this.camPos.z) + Math.PI; }
    } else {
      // 락온: 플레이어와 대상이 함께 보이도록 카메라 방향을 돌려요.
      const t = p.lockOn && p.target?.alive ? p.target : null;
      if (t) {
        const want = Math.atan2(p.pos.x - t.pos.x, p.pos.z - t.pos.z);
        let d = want - this.camYaw; d = Math.atan2(Math.sin(d), Math.cos(d));
        this.camYaw += d * Math.min(1, dt * 4);
      }
      // 적과의 거리로 자동 줌
      const near = W.nearestEnemy(p, 30);
      const extra = t ? Math.min(3, t.pos.distanceTo(p.pos) * 0.25) : near ? Math.min(1.5, Math.max(0, 6 - near.pos.distanceTo(p.pos)) * 0.2) : 0;
      const dist = this.camDist + extra;
      const back = new THREE.Vector3(Math.sin(this.camYaw), 0, Math.cos(this.camYaw));
      const right = new THREE.Vector3(back.z, 0, -back.x);
      const pivot = p.pos.clone().setY(p.pos.y * 0.6 + 1.55).addScaledVector(right, 0.55);
      const desired = pivot.clone().addScaledVector(back, dist * Math.cos(this.camPitch)).setY(pivot.y + dist * Math.sin(this.camPitch));
      // 충돌: 구조물에 끼이지 않게 앞당겨요.
      const k = this.stage.rayClear(pivot, desired);
      const target = pivot.clone().lerp(desired, k);
      target.y = Math.max(0.4, target.y);
      this.camPos.lerp(target, Math.min(1, dt * 10));
      const lookAt = t ? pivot.clone().lerp(t.pos.clone().setY(1.2), 0.3) : pivot.clone().addScaledVector(back, -2);
      this.camLook.lerp(lookAt, Math.min(1, dt * 10));
    }
    this.camera.position.copy(this.camPos);
    if (this.shakeA > 0) {
      this.camera.position.add(new THREE.Vector3((Math.random() - 0.5) * this.shakeA * 0.4, (Math.random() - 0.5) * this.shakeA * 0.4, 0));
      this.shakeA = Math.max(0, this.shakeA - dt * 2.5);
    }
    this.camera.lookAt(this.camLook);
    const fovT = this.cine && this.cine.kind !== 'victory' ? 42 : W.stop ? 50 : 55;
    this.camera.fov += (fovT - this.camera.fov) * Math.min(1, dt * 5);
    this.camera.updateProjectionMatrix();
    this.stage.key.position.set(p.pos.x + 12, 22, p.pos.z + 10);
    this.stage.key.target.position.copy(p.pos);
  }

  dispose() { this.world.clear(); this.fx.clear(); this.scene.clear(); }
}

/** 자유 전투에서 영웅을 상대로 고를 때: 일반 AI 위에 기술·궁극기를 섞어 써요. */
class HeroAI extends EnemyAI {
  cd = 2;
  update(f: Fighter, dt: number) {
    this.cd -= dt;
    if (f.alive && !f.busy && this.cd <= 0 && f.target) {
      this.cd = 2.5 + Math.random() * 2;
      if (f.ult >= 100 && f.target.pos.distanceTo(f.pos) < 6) A.ultimate(f, this.w);
      else A.skill(f, this.w, Math.floor(Math.random() * f.def.skills.length));
    }
    super.update(f, dt);
  }
}
