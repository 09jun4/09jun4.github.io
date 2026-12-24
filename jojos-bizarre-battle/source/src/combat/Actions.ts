import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import { World } from './World';
import { ABILITIES } from './Abilities';
import { audio } from '../core/Audio';

/**
 * 캐릭터 행동(플레이어 입력과 AI가 같은 함수를 써요) + 매 프레임 물리·상태 갱신.
 */
const canAct = (f: Fighter) => f.alive && !f.disabled && f.status.root <= 0.0 + 99 && !['hitstun', 'knock', 'down', 'dead', 'cinematic', 'charge'].includes(f.state);

export function light(f: Fighter, w: World) {
  if (!canAct(f)) return;
  if (f.state === 'attack' || f.state === 'skill') { f.queued = 'light'; f.queuedT = 0.3; return; }
  if (f.state === 'dodge') return;
  if (f.airborne && f.def.air) { w.doMove(f, f.def.air); f.vy = Math.max(f.vy, 2); f.comboIdx = 99; return; }
  f.comboIdx = 0;
  w.doMove(f, f.def.combo[0]);
}

export function heavy(f: Fighter, w: World) {
  if (!canAct(f) || f.state === 'dodge') return;
  if (f.state === 'attack' || f.state === 'skill') { f.queued = 'heavy'; f.queuedT = 0.3; return; }
  w.doMove(f, f.def.heavy); f.comboIdx = 99;
}

/** 동작 도중 입력이 들어오면, 캔슬 가능한 시점에 다음 콤보로 이어요. */
function chain(f: Fighter, w: World) {
  if (!f.queued || !f.move || f.state !== 'attack') return;
  const m = f.move;
  if (m.t / m.def.dur < (m.def.cancel ?? 0.6)) return;
  const q = f.queued; f.queued = null;
  if (q === 'light') {
    if (f.airborne && f.def.air) { w.doMove(f, f.def.air); f.vy = Math.max(f.vy, 2.5); return; }
    if (f.comboIdx >= 0 && f.comboIdx < f.def.combo.length - 1) { f.comboIdx++; w.doMove(f, f.def.combo[f.comboIdx]); }
  } else {
    // 약공격 2타 이상 뒤 강공격 = 띄우기(런처) + 따라 뛰어오르기
    if (f.comboIdx >= 1 && f.comboIdx < 90 && f.def.launcher) {
      w.doMove(f, f.def.launcher); f.comboIdx = 99;
      if (f.team === 'player') f.after(f.def.launcher.dur * 0.45, () => { f.vy = 9.2; });
    } else { w.doMove(f, f.def.heavy); f.comboIdx = 99; }
  }
}

export function dodge(f: Fighter, w: World, dir: THREE.Vector3 | null) {
  if (!f.alive || f.dodgeCd > 0 || f.disabled || ['dead', 'cinematic', 'down', 'dodge'].includes(f.state)) return;
  if (f.state === 'attack' && f.move && f.move.t / f.move.def.dur < 0.35) return;
  const d = f.def.dodge;
  let v = dir && dir.lengthSq() > 0.01 ? dir.clone().normalize() : null;
  if (!v) { const t = f.target?.alive ? f.target : w.nearestEnemy(f, 10); v = t ? f.pos.clone().sub(t.pos).setY(0).normalize() : f.forward.multiplyScalar(-1); }
  f.move = null; f.queued = null;
  f.setState('dodge'); f.extra.dodgeT = d.dur; f.extra.perfect = 0;
  f.invuln = d.dur * 0.75;
  f.vel.copy(v.multiplyScalar(d.dist / d.dur * 1.05));
  f.dodgeCd = 0.45 * (1 - f.pv('dodgeCd'));
  f.stats.dodges++;
  const roll = d.style === 'roll' || d.style === 'flip';
  if (roll) f.extra.rollDir = d.style === 'flip' ? -1 : 1;
  f.anim.play([{ t: 0, pose: 'dodge' }, { t: 0.7, pose: 'dodge' }, { t: 1, pose: 'ready' }], d.dur, 'full', 30);
  if (d.style === 'blink') { w.fx.burst(f.pos.clone().setY(1), f.def.hitColor, 16, 4); f.root.visible = false; f.after(d.dur * 0.8, () => (f.root.visible = true)); }
  w.fx.ghost(f.root, f.def.hitColor);
  w.sfx(f, 'dodge');
}

export function guard(f: Fighter, on: boolean) {
  if (on && (f.state === 'idle' || f.state === 'move')) f.setState('guard');
  if (!on && f.state === 'guard') f.setState('idle');
}

export function parry(f: Fighter, w: World) {
  if (!f.alive || f.busy && f.state !== 'guard') return;
  if ((f.extra.parryCd ?? 0) > 0) return;
  f.parryT = 0.2 * (1 + f.pv('parryWin'));
  f.extra.parryCd = 0.6;
  f.setState('guard'); f.extra.parryHold = 0.35;
  f.anim.play([{ t: 0, pose: 'parry_R' }, { t: 1, pose: 'guard' }], 0.35, 'upper', 34);
  void w;
}

export function toggleStand(f: Fighter, w: World) {
  if (!f.alive) return;
  f.standOn = !f.standOn;
  if (f.stand) {
    f.stand.summon(f.standOn);
    w.sfx(f, f.standOn ? 'summon' : 'dismiss');
    if (f.standOn) { w.fx.aura(f.pos, f.def.stand!.color, 30, 0.9); w.ev.word(f.def.stand!.name, f.pos.clone().setY(f.height + 0.5), '#fff', 1); }
  } else {
    // 호흡 사용자: 호흡 자세(회복 3배, 이동 -30%)
    f.breathStance = f.standOn;
    w.sfx(f, f.standOn ? 'summon' : 'dismiss', 0.6);
    if (f.standOn) w.ev.word('호흡 자세', f.pos.clone().setY(f.height + 0.4), '#ffe27a', 0.9);
  }
}

export function skill(f: Fighter, w: World, i: number): boolean {
  const s = f.def.skills[i];
  if (!s || !f.alive || f.disabled) return false;
  if ((f.cds[s.id] ?? 0) > 0 || f.res < s.cost) return false;
  if (['hitstun', 'knock', 'down', 'dead', 'cinematic', 'charge', 'dodge'].includes(f.state)) return false;
  if (f.state === 'attack' && f.move && f.move.t / f.move.def.dur < 0.4) return false;
  const fn = ABILITIES[s.id];
  if (!fn) return false;
  f.move = null; f.queued = null;
  if (f.state === 'attack') f.setState('idle');
  if (f.stand && !f.standOn && s.id !== 'act_shift') { f.stand.summon(true); }
  if (fn(f, w) === false) return false;
  f.cds[s.id] = s.cd; f.res -= s.cost;
  audio.play('skill', { pitch: f.def.voice.pitch, tone: f.def.voice.tone, gain: 0.6 });
  return true;
}

export function ultimate(f: Fighter, w: World): boolean {
  if (f.ult < 100 || !f.alive || f.disabled || ['dead', 'cinematic', 'knock', 'down'].includes(f.state)) return false;
  const fn = ABILITIES[f.def.ult.id];
  if (!fn) return false;
  f.move = null; f.ult = 0;
  fn(f, w);
  return true;
}

export function jump(f: Fighter) { if (!f.airborne && !f.busy) f.vy = 8.5; }

/** 매 프레임 갱신: 이동·물리·상태 타이머·자원·상태이상 */
export function step(f: Fighter, w: World, dt: number, want: THREE.Vector3, run = true) {
  const st = f.status;
  for (const k of Object.keys(st) as (keyof typeof st)[]) if (st[k] > 0) st[k] = Math.max(0, st[k] - dt);
  if (st.spin > 0 && (f.extra.spinTick = (f.extra.spinTick ?? 0) - dt) <= 0) {
    f.extra.spinTick = 0.25;
    const src = w.fighters.find((x) => x.def.id === 'wyatt') ?? f;
    w.damage(src, f, src.atk * 0.35, true);
    w.fx.burst(f.pos.clone().setY(f.height * 0.6), 0xffd0ec, 6, 4, 0.2);
  }
  f.invuln = Math.max(0, f.invuln - dt);
  f.parryT = Math.max(0, f.parryT - dt);
  f.dodgeCd = Math.max(0, f.dodgeCd - dt);
  f.extra.parryCd = Math.max(0, (f.extra.parryCd ?? 0) - dt);
  if (f.counter) { f.counter.t -= dt; if (f.counter.t <= 0) f.counter = null; }
  for (const k in f.cds) f.cds[k] = Math.max(0, f.cds[k] - dt);
  if (f.queuedT > 0) { f.queuedT -= dt; if (f.queuedT <= 0) f.queued = null; }
  if (f.stats.comboT > 0) { f.stats.comboT -= dt; if (f.stats.comboT <= 0) f.stats.combo = 0; }
  f.stateT += dt;

  // 자원 회복
  const R = f.def.resource;
  let regen = R.regen * (1 + f.pv('regen'));
  if (f.breathStance) regen *= 3;
  if (f.stand && !f.standOn) regen *= 1.6;
  f.res = Math.min(R.max, f.res + regen * dt);
  if (f.def.id === 'daichi' && f.hp < f.maxHp * 0.3 && f.pv('lowRegen')) f.hp = Math.min(f.maxHp, f.hp + f.maxHp * f.pv('lowRegen') * dt);

  // 상태별 처리
  let moving = 0;
  switch (f.state) {
    case 'hitstun': case 'knock':
      f.extra.stun = (f.extra.stun ?? 0) - dt;
      if (f.extra.stun <= 0 && !f.airborne) {
        if (f.state === 'knock') { f.setState('down'); f.extra.down = 0.55; }
        else f.setState('idle');
      }
      break;
    case 'down':
      f.extra.down = (f.extra.down ?? 0) - dt;
      if (f.extra.down <= 0) { f.setState('idle'); f.invuln = 0.4; }
      break;
    case 'dodge':
      f.extra.dodgeT -= dt;
      if (f.extra.rollDir) f.anim.extraRoll = (1 - Math.max(0, f.extra.dodgeT) / f.def.dodge.dur) * 360 * f.extra.rollDir;
      if (f.extra.dodgeT <= 0) { f.setState('idle'); f.vel.multiplyScalar(0.2); f.anim.extraRoll = 0; f.extra.rollDir = 0; }
      break;
    case 'guard':
      if (f.extra.parryHold > 0) { f.extra.parryHold -= dt; if (f.extra.parryHold <= 0 && !f.guarding) f.setState('idle'); }
      break;
    case 'skill':
      if (!f.move && f.extra.skillT !== undefined) { f.extra.skillT -= dt; if (f.extra.skillT <= 0) { f.extra.skillT = undefined as unknown as number; f.setState('idle'); } }
      else if (!f.move && f.extra.skillT === undefined && f.stateT > 0.1) f.setState('idle');
      break;
    case 'attack':
      if (!f.move) f.setState('idle');
      chain(f, w);
      break;
  }
  if (f.dead) { f.removeT += dt; }

  // 이동
  const free = (f.state === 'idle' || f.state === 'move' || f.state === 'guard') && !f.disabled && st.root <= 0;
  if (free && want.lengthSq() > 0.0004 && !f.dead) {
    let spd = f.speed * (run ? 1 : 0.5) * (f.state === 'guard' ? 0.35 : 1) * (f.breathStance ? 0.7 : 1) * (f.stand && !f.standOn ? 1.12 : 1);
    if (f.phase >= 1 && f.def.id === 'silas') spd *= 1.35;
    const d = want.clone().multiplyScalar(spd);
    f.pos.addScaledVector(d, dt);
    if (f.state !== 'guard') {
      f.setState(f.state === 'idle' ? 'move' : f.state);
      const lockT = f.lockOn && f.target?.alive ? f.target : null;
      if (lockT) f.faceTo(lockT.pos);
      else { const yw = Math.atan2(want.x, want.z); let dy = yw - f.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); f.yaw += dy * Math.min(1, dt * 14); }
    } else if (f.target?.alive) f.faceTo(f.target.pos);
    moving = want.length() * (run ? 1 : 0.5);
    if (f.def.id === 'wyatt') f.res = Math.min(100, f.res + dt * 12 * (1 + f.pv('spinGain')) * moving);
  } else if (f.state === 'move') f.setState('idle');

  // 물리: 넉백 감쇠·중력·충돌
  f.pos.addScaledVector(f.vel, dt);
  const fr = f.airborne ? 0.6 : f.state === 'dodge' ? 2 : 8;
  f.vel.multiplyScalar(Math.max(0, 1 - fr * dt));
  const juggle = (f.state === 'hitstun' || f.state === 'knock') && f.airborne ? 0.55 : 1;
  f.vy -= 22 * juggle * dt;
  f.pos.y += f.vy * dt;
  if (f.pos.y <= 0) {
    if (f.vy < -6) { w.fx.burst(f.pos.clone().setY(0.1), 0xbbaa99, 8, 2, 0.4, 0.5, 1); if (f.state === 'knock') { w.ev.shake(0.15); } }
    f.pos.y = 0; f.vy = 0;
  }
  w.stage.collide(f.pos, 0.42 * f.scale);
  // 캐릭터끼리 겹치지 않게
  for (const o of w.fighters) if (o !== f && o.alive && !f.dead) {
    const dx = f.pos.x - o.pos.x, dz = f.pos.z - o.pos.z, d = Math.hypot(dx, dz), m = 0.75 * Math.max(f.scale, o.scale);
    if (d < m && d > 1e-4) { f.pos.x += (dx / d) * (m - d) * 0.5; f.pos.z += (dz / d) * (m - d) * 0.5; }
  }

  f.root.rotation.y = f.yaw;
  f.syncAnim(moving);
  f.anim.update(dt);
  f.glb?.mixer?.update(dt);
  if (f.stand) f.stand.update(dt, w.time);
  if (f.breathStance && Math.random() < 0.3) w.fx.aura(f.pos, f.def.ripple ?? 0xffc83d, 1, 0.5);
}
