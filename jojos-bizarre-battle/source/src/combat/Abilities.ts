import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import { World } from './World';
import { MoveDef } from '../types';
import { h, mv, rush } from '../data/moves';
import { audio } from '../core/Audio';
import { toon } from '../rendering/Materials';

/**
 * 캐릭터 고유 기술 레지스트리. id → 실행 함수.
 * 새 캐릭터는 여기에 함수를 추가하고 데이터(heroes.ts)에서 id 로 연결해요. 기존 캐릭터 코드는 건드리지 않아요.
 * 함수가 false 를 돌려주면 발동 실패(쿨타임·자원을 쓰지 않음).
 */
type Ability = (f: Fighter, w: World) => boolean | void;

const near = (w: World, f: Fighter, r: number) => w.enemiesOf(f).filter((e) => e.pos.distanceTo(f.pos) < r);
const cine = (w: World, f: Fighter, kind: string, dur: number) => { w.ev.cinematic(f, kind, dur); audio.play('ult'); };

export const ABILITIES: Record<string, Ability> = {
  // ── 에드먼드 ──
  breathe(f, w) {
    f.setState('charge'); f.extra.charge = 1.2;
    w.sfx(f, 'skill');
    const tick = (n: number) => f.after(0.1, () => {
      if (f.state !== 'charge') return;
      f.res = Math.min(f.def.resource.max, f.res + 50 / 12);
      w.fx.aura(f.pos, f.def.ripple!, 5, 0.7);
      if (n > 0) tick(n - 1); else { f.setState('idle'); w.ev.word('호흡 충전', f.pos.clone().setY(2.1), '#ffc83d', 1); }
    });
    tick(11);
  },
  solar_punch(f, w) {
    w.doMove(f, mv('솔라 오버드라이브', 'ready:0 charge:.3 wind_R:.45 straight_R:.6 straight_R:.85 ready:1', 0.9,
      [h(0.5, 0.62, 2.4, 3.2, 12, 1.2, { heavy: true, stop: 0.18 })], { step: 1.2, sfx: 'heavy' }), 'skill', 1, (t) => {
      t.status.stun = 1.2;
      if (t.def.undead) { w.damage(f, t, f.atk * 3.2 * 2 / t.defense, false); w.ev.word('태양!', t.pos.clone().setY(2), '#ffc83d', 1.6); }
      w.fx.burst(t.pos.clone().setY(1.2), 0xffc83d, 50, 12, 0.5, 0.6, 0);
      w.ev.flash('rgba(255,200,60,.45)', 160);
    });
    f.after(0.25, () => w.fx.aura(f.pos, 0xffc83d, 20, 0.6));
  },
  ripple_sweep(f, w) {
    w.doMove(f, mv('파동 휩쓸기', 'ready:0 kickPrep_R:.25 round_R:.5 round_R:.7 ready:1', 0.7,
      [h(0.3, 0.42, 4.0, 1.8, 7, 0.9, { arc: 360, up: 5, heavy: true })], { sfx: 'heavy' }), 'skill');
    f.after(0.32, () => { w.fx.ring(f.pos.clone().setY(0.3), f.def.ripple!, 5, 0.5); w.fx.burst(f.pos.clone().setY(0.4), f.def.ripple!, 40, 9, 0.3, 0.5, 0); });
  },
  sunburst(f, w) {
    const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 8);
    cine(w, f, 'sunburst', 2.6);
    f.setState('cinematic'); f.invuln = 3;
    f.anim.play([{ t: 0, pose: 'charge' }, { t: 0.35, pose: 'pose_B' }, { t: 0.5, pose: 'wind_R' }, { t: 0.6, pose: 'straight_R' }, { t: 1, pose: 'straight_R' }], 2.4);
    f.after(1.2, () => {
      const m = rush('선버스트 러시', 0.9, 0.5);
      m.by = 'self';
      w.doMove(f, m, 'skill', 1.6);
    });
    f.after(2.2, () => {
      for (const e of near(w, f, 7)) if (f.forward.dot(e.pos.clone().sub(f.pos).normalize()) > 0) {
        w.applyHit(f, e, { t0: 0, t1: 0, range: 7, arc: 360, dmg: e.def.undead ? 12 : 6, kb: 16, up: 7, stun: 1.2, heavy: true, unblockable: true }, f.pos, 1, 'ult');
      }
      w.fx.burst(f.pos.clone().setY(1.2).addScaledVector(f.forward, 2), 0xffe27a, 120, 18, 0.6, 0.8, 0);
      w.fx.ring(f.pos.clone().setY(1), 0xffc83d, 8, 0.6, false, f.forward);
      w.ev.flash('#ffe27a', 300); w.ev.shake(1.2);
      f.setState('idle');
    });
    void tg;
  },

  // ── 레오 ──
  coil_trap(f, w) {
    const traps = w.hazards.filter((x) => x.kind === 'trap' && x.owner === f);
    if (traps.length >= 3) traps[0].t = 0;
    const at = f.pos.clone().addScaledVector(f.forward, 2.2).setY(0.02);
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 6, 20), new THREE.MeshBasicMaterial({ color: 0x6fe0ff, transparent: true, opacity: 0.35 }));
    m.rotation.x = -Math.PI / 2; m.position.copy(at);
    const g = new THREE.Group(); g.add(m); g.position.copy(at); m.position.set(0, 0, 0);
    w.addHazard({ kind: 'trap', owner: f, pos: at, t: 20, radius: 1.1, mesh: g });
    f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.4, pose: 'throw_R' }, { t: 1, pose: 'ready' }], 0.35, 'upper');
    w.sfx(f, 'skill');
  },
  read_return(f, w) {
    f.counter = { t: 0.8, kind: 'read' };
    f.setState('skill'); f.extra.skillT = 0.8;
    f.anim.play([{ t: 0, pose: 'taunt' }, { t: 1, pose: 'taunt' }], 0.8);
    w.ev.word('읽었다', f.pos.clone().setY(2.1), '#6fe0ff', 1);
    w.sfx(f, 'skill');
  },
  bluff(f, w) {
    f.anim.play([{ t: 0, pose: 'taunt' }, { t: 0.5, pose: 'pose_point' }, { t: 1, pose: 'ready' }], 0.8);
    f.setState('skill'); f.extra.skillT = 0.6;
    let n = 0;
    for (const e of near(w, f, 8)) { e.status.confuse = e.def.kind === 'boss' ? 1.5 : 3; e.ult = Math.max(0, e.ult - 15); n++; w.ev.word('?!', e.pos.clone().setY(e.height + 0.3), '#fff', 1.2); }
    f.ult = Math.min(100, f.ult + n * 5);
    w.sfx(f, 'skill');
    return true;
  },
  grand_gambit(f, w) {
    cine(w, f, 'gambit', 2.4);
    f.setState('cinematic'); f.invuln = 3;
    f.anim.play([{ t: 0, pose: 'taunt' }, { t: 0.5, pose: 'pose_point' }, { t: 1, pose: 'pose_point' }], 2.4);
    w.slow = { t: 2.4, scale: 0.35 };
    const foes = w.enemiesOf(f);
    foes.forEach((e, i) => f.after(0.8 + i * 0.3, () => {
      w.fx.ring(e.pos.clone().setY(0.1), 0x6fe0ff, 3, 0.4);
      w.applyHit(f, e, { t0: 0, t1: 0, range: 3, arc: 360, dmg: 5.5, kb: 6, up: 9, stun: 1.5, heavy: true, unblockable: true }, e.pos.clone().add(new THREE.Vector3(0, 0, 0.1)), 1, 'ult');
      w.fx.burst(e.pos.clone().setY(0.8), 0x6fe0ff, 60, 12, 0.5);
    }));
    f.after(2.4, () => f.setState('idle'));
  },

  // ── 렌 ──
  barrage(f, w) { w.doMove(f, rush('소버린 러시', 1.4, 0.36), 'skill'); },
  zero_hour(f, w) {
    if (w.stop) return false;
    const dur = 3 + f.pv('stopTime');
    f.anim.play([{ t: 0, pose: 'pose_A' }, { t: 0.6, pose: 'pose_B' }, { t: 1, pose: 'ready' }], 0.6);
    f.stand?.summon(true); f.standOn = true;
    w.timeStop(f, dur);
  },
  precision_counter(f, w) {
    f.counter = { t: 0.7, kind: 'precise' };
    f.setState('skill'); f.extra.skillT = 0.7;
    f.anim.play([{ t: 0, pose: 'stance_cool' }, { t: 1, pose: 'stance_cool' }], 0.7);
    f.stand?.summon(true);
    f.stand?.anim.play([{ t: 0, pose: 'guard' }, { t: 1, pose: 'guard' }], 0.7);
    w.sfx(f, 'skill');
  },
  zero_finale(f, w) {
    cine(w, f, 'zero', 1.4);
    f.setState('cinematic'); f.invuln = 5;
    f.stand?.summon(true); f.standOn = true;
    f.after(1.2, () => {
      w.stop = null; w.timeStop(f, 3.2);
      const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 10);
      if (tg) { f.pos.copy(tg.pos).addScaledVector(tg.forward, 1.6).setY(0); f.faceTo(tg.pos, true); }
      const m = rush('제로 피날레', 2.2, 0.0001);
      m.hits = [];
      w.doMove(f, m, 'skill');
      // 멈춘 동안 쌓아 둔 타격이 시간이 흐르는 순간 한꺼번에 터져요.
      f.after(3.1, () => {
        for (const e of near(w, f, 5)) {
          w.applyHit(f, e, { t0: 0, t1: 0, range: 5, arc: 360, dmg: 12, kb: 18, up: 6, stun: 1.5, heavy: true, unblockable: true }, f.pos, 1, 'ult');
          w.fx.burst(e.pos.clone().setY(1.2), 0x46e9d8, 100, 16, 0.6);
        }
        w.ev.shake(1.3); w.ev.flash('#fff', 200, true);
        f.setState('idle');
      });
    });
  },

  // ── 다이치 ──
  restore(f, w) {
    const pieces = w.fx.recall(f.pos, 12);
    let restored = 0;
    for (const p of w.stage.props) if (p.destroyed && p.pos.distanceTo(f.pos) < 10) { w.stage.restore(p); restored++; }
    f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.4, pose: 'palms' }, { t: 1, pose: 'ready' }], 0.6, 'upper');
    f.stand?.play([{ t: 0, pose: 'pose_B' }, { t: 0.5, pose: 'palms' }, { t: 1, pose: 'pose_B' }], 0.8);
    w.fx.ring(f.pos.clone().setY(0.2), 0x5ff0c0, 10, 0.8);
    // 돌아가는 파편이 지나가는 길목의 적을 맞혀요.
    const hitSet = new Set<Fighter>();
    for (let i = 1; i <= 6; i++) f.after(i * 0.12, () => {
      for (const m of pieces) for (const e of w.enemiesOf(f)) if (!hitSet.has(e) && e.pos.distanceTo(m.position.clone().setY(e.pos.y)) < 1.1) {
        hitSet.add(e);
        w.applyHit(f, e, { t0: 0, t1: 0, range: 1, arc: 360, dmg: 1.4, kb: 4, up: 2, stun: 0.5 }, m.position.clone(), 1, 'skill:restore');
      }
    });
    const heal = pieces.length || restored ? Math.min(0.2, (pieces.length + restored * 3) * 0.012) : 0.06;
    f.hp = Math.min(f.maxHp, f.hp + f.maxHp * heal);
    w.ev.word(`수복 +${Math.round(heal * 100)}%`, f.pos.clone().setY(2.2), '#5ff0c0', 1.1);
    w.sfx(f, 'heal');
  },
  rubble_seal(f, w) {
    w.doMove(f, mv('잔해 봉인', 'ready:0 wind_R:.35 straight_R:.55 ready:1', 0.6, [h(0.22, 0.32, 2.5, 1.4, 0, 0.3, { heavy: true })], { by: 'stand', sfx: 'heavy' }), 'skill', 1, (t) => {
      const dur = (t.def.kind === 'boss' ? 1.2 : 2.5) + f.pv('sealTime');
      t.status.seal = dur; t.vel.set(0, 0, 0);
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(t.height * 0.55, 0), new THREE.MeshBasicMaterial({ color: 0x5ff0c0, transparent: true, opacity: 0.45, depthWrite: false }));
      m.scale.set(1, 1.5, 1); m.position.copy(t.pos).setY(t.height * 0.55);
      w.addHazard({ kind: 'crystal', owner: f, pos: m.position, t: dur, radius: 0, mesh: m, target: t });
      w.ev.word('봉인', t.pos.clone().setY(t.height + 0.4), '#5ff0c0', 1.2);
    });
  },
  shard_volley(f, w) {
    const pieces = w.fx.recall(f.pos, 8);
    const n = Math.max(3, Math.min(9, pieces.length));
    f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.4, pose: 'throw_R' }, { t: 1, pose: 'ready' }], 0.5, 'upper');
    f.stand?.play([{ t: 0, pose: 'throwPrep_R' }, { t: 0.5, pose: 'throw_R' }, { t: 1, pose: 'ready' }], 0.5);
    for (let i = 0; i < n; i++) f.after(0.15 + i * 0.05, () => w.shoot(f, 'shard', ((i / Math.max(1, n - 1)) - 0.5) * 0.6, 1));
    w.sfx(f, 'skill');
  },
  mending_frenzy(f, w) {
    cine(w, f, 'mend', 2.8);
    f.setState('cinematic'); f.invuln = 3.2;
    const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 8);
    if (tg) f.faceTo(tg.pos, true);
    f.after(0.9, () => w.doMove(f, rush('멘딩 프렌지', 1.2, 0.6), 'skill'));
    f.after(2.2, () => {
      for (const e of near(w, f, 6)) {
        e.status.seal = 0.6;
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.4, 0), new THREE.MeshBasicMaterial({ color: 0x5ff0c0, transparent: true, opacity: 0.55, depthWrite: false }));
        m.scale.set(1, 2.2, 1); m.position.copy(e.pos).setY(1.4);
        w.addHazard({ kind: 'crystal', owner: f, pos: m.position, t: 0.6, radius: 0, mesh: m, target: e });
        f.after(0.6, () => { w.applyHit(f, e, { t0: 0, t1: 0, range: 6, arc: 360, dmg: 7, kb: 12, up: 8, stun: 1.2, heavy: true, unblockable: true }, f.pos, 1, 'ult'); w.fx.shatter(e.pos.clone().setY(1.2), 0x5ff0c0, 14, 0.3, 9); });
      }
      f.after(0.7, () => { f.hp = Math.min(f.maxHp, f.hp + f.maxHp * 0.15); audio.play('heal'); f.setState('idle'); });
    });
  },

  // ── 루카 ──
  bloom_sprite(f, w) {
    const mine = w.summons.filter((s) => s.owner === f && s.kind === 'sprite');
    if (mine.length >= 2 + f.pv('maxSprite')) mine[0].t = 0;
    const at = f.pos.clone().addScaledVector(f.forward, 1.6).setY(0);
    w.stage.collide(at, 0.4);
    const g = new THREE.Group();
    const bud = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), toon(0x6fcf4a, { emissive: 0x1a4a0a }));
    bud.position.y = 0.4;
    for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), toon(0xffd04a)); const a = (i / 5) * Math.PI * 2; p.scale.set(1, 0.35, 0.6); p.position.set(Math.cos(a) * 0.38, 0.55, Math.sin(a) * 0.38); p.rotation.y = -a; g.add(p); }
    g.add(bud); g.position.copy(at);
    w.addSummon({ kind: 'sprite', owner: f, pos: at, t: 10 * (1 + f.pv('summonTime')), hp: 1, mesh: g, cd: 0.4, angle: Math.random() * 6 });
    w.fx.burst(at.clone().setY(0.5), 0x9bf26b, 24, 4);
    f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.5, pose: 'palm_R' }, { t: 1, pose: 'ready' }], 0.45, 'upper');
    w.sfx(f, 'summon');
  },
  thorn_snare(f, w) {
    const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 12);
    const at = (tg ? tg.pos.clone() : f.pos.clone().addScaledVector(f.forward, 4)).setY(0.02);
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) { const v = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.3, 5), toon(0x3e8e41)); const a = (i / 9) * Math.PI * 2, r = 0.4 + (i % 3) * 0.6; v.position.set(Math.cos(a) * r, 0.6, Math.sin(a) * r); v.rotation.z = (Math.random() - 0.5) * 0.6; g.add(v); }
    g.position.copy(at); g.scale.setScalar(0.01);
    w.addHazard({ kind: 'vine', owner: f, pos: at, t: 2.2, radius: 3, mesh: g, data: { tick: 0 } });
    for (const e of w.enemiesOf(f)) if (e.pos.distanceTo(at) < 3) e.status.root = 2;
    f.stand?.play([{ t: 0, pose: 'palms' }, { t: 1, pose: 'palms' }], 0.5);
    w.sfx(f, 'summon');
  },
  reflect_moths(f, w) {
    for (const s of w.summons) if (s.owner === f && s.kind === 'moth') s.t = 0;
    for (let i = 0; i < 3; i++) {
      const g = new THREE.Group();
      const wingG = new THREE.CircleGeometry(0.2, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0xb6ff7a, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
      const l = new THREE.Mesh(wingG, mat), r = new THREE.Mesh(wingG, mat);
      l.position.x = 0.15; r.position.x = -0.15; g.add(l, r);
      w.addSummon({ kind: 'moth', owner: f, pos: f.pos.clone(), t: 20, hp: 1, mesh: g, cd: 0, angle: (i / 3) * Math.PI * 2 });
    }
    w.sfx(f, 'summon');
    f.anim.play([{ t: 0, pose: 'pose_B' }, { t: 1, pose: 'ready' }], 0.5, 'upper');
  },
  overgrowth(f, w) {
    cine(w, f, 'overgrowth', 2.0);
    f.setState('cinematic'); f.invuln = 3;
    const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 8);
    if (tg) f.faceTo(tg.pos, true);
    f.after(0.9, () => w.doMove(f, mv('생명 과부하 일격', 'ready:0 wind_R:.3 straight_R:.5 ready:1', 0.5, [h(0.15, 0.3, 3, 2.5, 2, 0.5, { heavy: true, unblockable: true, arc: 160 })], { by: 'stand' }), 'skill', 1, (t) => {
      t.status.overload = 5;
      w.ev.word('감각 폭주', t.pos.clone().setY(t.height + 0.4), '#b6ff7a', 1.3);
    }));
    f.after(1.5, () => w.doMove(f, rush('그레이스 러시', 1.6, 0.5), 'skill', 1.4));
    f.after(3.2, () => f.setState('idle'));
  },

  // ── 와이엇 ──
  act_shift(f, w) {
    if (!f.stand) return false;
    const next = (f.stand.act + 1) % 3;
    f.stand.setAct(next);
    f.stand.summon(true); f.standOn = true;
    w.fx.aura(f.pos, 0xff9ecf, 30, 1);
    w.ev.word(`ACT ${next + 1}`, f.pos.clone().setY(2.3), '#ff9ecf', 1.5);
    audio.play('summon', { pitch: 1 + next * 0.2 });
  },
  spin_burst(f, w) {
    const act = f.stand?.act ?? 0;
    f.anim.play([{ t: 0, pose: 'aim_R' }, { t: 1, pose: 'aim_R' }], 0.5, 'upper');
    if (act === 0) for (let i = 0; i < 5; i++) w.shoot(f, 'spin', (i / 4 - 0.5) * 0.7, 1.4);
    else if (act === 1) { const tg = w.nearestEnemy(f, 20); for (let i = 0; i < 3; i++) w.addHole(f, f.pos.clone().addScaledVector(f.forward, 1.5 + i).add(new THREE.Vector3((i - 1) * 0.8, 0, 0)), tg); }
    else { const p = w.shoot(f, 'spinBig', 0, 1.6); p.pierce = true; }
    w.sfx(f, 'skill');
  },
  hole_warp(f, w) {
    const act = f.stand?.act ?? 0;
    if (act === 2) {
      const hole = w.hazards.filter((x) => x.kind === 'hole' && x.owner === f).sort((a, b) => a.pos.distanceTo(f.pos) - b.pos.distanceTo(f.pos))[0];
      const tg = f.target?.alive ? f.target : w.nearestEnemy(f, 15);
      const to = hole ? hole.pos.clone() : tg ? tg.pos.clone().addScaledVector(tg.forward, -1.5) : null;
      if (!to) return false;
      w.fx.ghost(f.root, 0xff9ecf);
      w.fx.burst(f.pos.clone().setY(1), 0xff9ecf, 20, 5);
      f.pos.set(to.x, 0, to.z);
      w.stage.collide(f.pos, 0.4);
      if (tg) f.faceTo(tg.pos, true);
      w.fx.burst(f.pos.clone().setY(1), 0xff9ecf, 20, 5);
      w.doMove(f, mv('워프 박차 킥', 'kickPrep_R:0 kick_R:.4 ready:1', 0.45, [h(0.1, 0.22, 2.0, 2.0, 9, 0.6, { heavy: true })]), 'skill');
    } else {
      f.setState('dodge'); f.extra.dodgeT = 0.42; f.invuln = 0.35;
      f.vel.addScaledVector(f.forward, -9);
      f.after(0.15, () => { w.shoot(f, 'spin', -0.1); w.shoot(f, 'spin', 0.1); });
    }
    w.sfx(f, 'skill');
  },
  infinite_spin(f, w) {
    cine(w, f, 'infinite', 2.4);
    f.setState('cinematic'); f.invuln = 3;
    f.stand?.setAct(3); f.stand?.summon(true);
    f.anim.play([{ t: 0, pose: 'charge' }, { t: 0.5, pose: 'aim_R' }, { t: 1, pose: 'aim_R' }], 2.2);
    f.after(1.6, () => {
      for (const e of w.enemiesOf(f)) { f.faceTo(e.pos, true); w.shoot(f, 'spinInf', 0, 1.5); }
      if (!w.enemiesOf(f).length) w.shoot(f, 'spinInf');
      w.ev.flash('#ffd0ec', 220); w.ev.shake(1);
    });
    f.after(3.4, () => { f.stand?.setAct(2); f.setState('idle'); });
  },
};

/** 스탠드 연타 등 일반 동작을 기술로 쓸 때 공용 */
export function runMove(f: Fighter, w: World, m: MoveDef) { w.doMove(f, m, 'skill'); }
