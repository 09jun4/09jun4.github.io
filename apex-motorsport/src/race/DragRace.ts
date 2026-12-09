// 1 mile drag race against one AI car, on the drag model (the Demon 170 dyno drivetrain).
// With auto shift off the player shifts by hand (H-pattern lever / number keys) and the clutch
// is auto or a pedal; with auto shift on the car gets the dyno's torque converter + automatic.
// Sportsman tree: staged → three
// ambers 0.5 s apart → green. Leaving before the green is a red light.
// Timing like a real dragway: RT (green → the car rolls out of the stage beam), ET from
// that moment to the finish line, splits at 60 ft, 1/8, 1/4 and 1/2 mile, trap speed over
// the last 66 ft. The winner is whoever reaches the finish line first (RT + ET).
import * as THREE from 'three';
import { Race, fmtT, type RaceResult } from './Race';
import type { Game } from '../core/Game';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import { DragDriver, shiftPoints } from '../ai/DragDriver';
import { rng, type Difficulty } from '../ai/AIDriver';
import { defaultSetup, type VehicleSpec } from '../vehicles/types';
import { LANE_U, MILE, QUARTER } from '../tracks/DragStrip';
import { HShifter } from '../ui/HShifter';
import { dynoTorque } from '../tuning/Tuning';

const SPLITS = [18.288, 201.168, QUARTER, MILE / 2, MILE]; // 60 ft, 1/8, 1/4, 1/2 mile, 1 mile
const SPLIT_NAMES = ['60ft', '1/8', '1/4', '1/2', 'ET'];
const ROLLOUT = 0.29; // m the front tire moves before it clears the stage beam
const TRAP = MILE - 20.117; // last 66 ft
const SETTLE = 1.2; // s held on the brakes after placing

interface Run {
  car: VehiclePhysics; name: string; z0: number; front: number;
  beam: number; // race clock when it left the stage beam (−1 = still staged)
  splits: number[]; // race clock at each split
  trapIn: number; trap: number; // km/h
  foul: boolean;
}

export interface DragOptions { opponent: VehicleSpec; level: Difficulty; launchControl: boolean; seed?: number }

export class DragRace extends Race {
  t = 0; // race clock (s since placing)
  green: number;
  private runs: Run[] = [];
  private driver: DragDriver;
  private lever: HShifter;
  private tree = new THREE.Group();
  private lamps: { mesh: THREE.Mesh; on: THREE.Material }[][] = [[], []]; // [lane][pre, stage, a1, a2, a3, green, red]
  private off = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.4 });
  private ideal: number[];
  private shifts: { gear: number; rpm: number; ideal: number; checked?: boolean }[] = [];
  private overRevs = 0;
  private wasOver = false;
  private spin = 0; // s of launch wheelspin (first 60 ft)
  private bog = 0; // s of bogging (rpm too low) right after the launch
  private lowGear = 0; // upshifts into a gear the engine can't pull
  private grinds = 0;
  private clutchEl: HTMLElement | null = null;
  private status = '';
  private auto: boolean;

  constructor(g: Game, private o: DragOptions) {
    super(g);
    const car = g.car, s = car.spec;
    this.auto = car.settings.autoShift;
    car.model = 'drag';
    const front = s.wheelbase * (1 - s.frontWeight); // CG → front axle
    const z0 = -front - s.front.tire.radius - 0.05;
    g.place(-LANE_U, z0, 0);
    const opp = g.addCar(o.opponent, defaultSetup(o.opponent), { abs: true, tcs: false, esc: false, autoShift: false, autoClutch: true }, LANE_U, -o.opponent.wheelbase * (1 - o.opponent.frontWeight) - o.opponent.front.tire.radius - 0.05, 0, 0xe8e8e8);
    opp.model = 'drag';
    this.driver = new DragDriver(opp, { x: LANE_U, z: 0, dx: 0, dz: 1 }, o.level, 'technical', o.seed ?? 1);
    // the driver sets the AI's pedals, then this race (it stops a finished AI and arms the player's car)
    g.pw.bodies.unshift(this.driver, this);
    this.runs = [car, opp].map((c, k) => ({ car: c, name: k ? `AI (${o.opponent.name})` : '나', z0: c.pos.z, front: k ? o.opponent.wheelbase * (1 - o.opponent.frontWeight) : front, beam: -1, splits: [], trapIn: 0, trap: 0, foul: false }));
    this.green = 3.2 + rng(o.seed ?? (Date.now() & 0xffff))() * 1.2 + 1.5;
    this.ideal = shiftPoints(car);
    this.buildTree();
    this.lever = new HShifter(g.hud.root, s.gearbox.ratios.length, (gear) => this.shift(gear), matchMedia('(pointer: coarse)').matches);
    this.lever.show(1);
    if (this.auto) this.lever.root.hidden = true;
    if (!car.settings.autoClutch && !this.auto) this.clutchPedal();
    g.hud.toast(this.auto ? '자동 변속(토크 컨버터) — 브레이크를 밟은 채 W로 스톨 회전수까지 올리고, 초록불에 브레이크를 놓아요' : car.settings.autoClutch ? '브레이크(S)를 밟고 W로 회전수를 올려 두세요 — 초록불에 브레이크를 놓아요' : '클러치(Z)를 밟고 W로 회전수를 올려 두세요 — 초록불에 클러치를 떼요', 4.5);
  }

  private buildTree() {
    const t = this.g.track.decor.tree!;
    const housing = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.6, metalness: 0.3 });
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.6, 0.16), housing);
    pole.position.y = 0.8;
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.7, 0.2), housing);
    box.position.y = 2.45;
    this.tree.add(pole, box);
    const cols = [0xffcf3a, 0xffcf3a, 0xffa10a, 0xffa10a, 0xffa10a, 0x2bff5e, 0xff2a2a];
    const ys = [3.15, 3.0, 2.7, 2.4, 2.1, 1.8, 1.55];
    for (let lane = 0; lane < 2; lane++) for (let k = 0; k < 7; k++) {
      const on = new THREE.MeshStandardMaterial({ color: cols[k], emissive: cols[k], emissiveIntensity: 4 });
      const m = new THREE.Mesh(new THREE.CircleGeometry(k < 2 ? 0.045 : 0.085, 16), this.off);
      // lane 0 = player (right lane, −X) → right column seen from the car
      m.position.set((lane ? 1 : -1) * 0.16, ys[k], -0.11);
      m.rotation.y = Math.PI;
      this.tree.add(m);
      this.lamps[lane].push({ mesh: m, on });
    }
    this.tree.position.set(t.x, this.g.track.heightAt(t.x, t.z) + 0.1, t.z + 9);
    this.g.renderer.scene.add(this.tree);
  }

  private clutchPedal() {
    const p = document.createElement('div');
    p.className = 't-pedal t-clutch';
    p.setAttribute('aria-label', '클러치 페달 (Z)');
    p.innerHTML = '<div class="t-fill"></div><span>CLUTCH</span>';
    this.g.hud.root.append(p);
    const fill = p.firstElementChild as HTMLElement, touch = this.g.input.touch;
    let pid = -1;
    const set = (e: PointerEvent) => {
      const r = p.getBoundingClientRect();
      touch.clutch = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height + 0.1));
    };
    p.addEventListener('pointerdown', (e) => { e.preventDefault(); pid = e.pointerId; try { p.setPointerCapture(pid); } catch { /* some phone browsers refuse capture */ } set(e); });
    p.addEventListener('pointermove', (e) => { if (e.pointerId === pid) set(e); });
    const end = (e: PointerEvent) => { if (e.pointerId === pid) { pid = -1; touch.clutch = 0; } };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
    this.clutchEl = fill;
  }

  /** the lever asks for a gear */
  private shift(gear: number) {
    const car = this.g.car, gb = car.gearbox;
    if (!car.settings.autoClutch && car.input.clutch < 0.7 && gear !== 0) {
      this.grinds++;
      this.g.hud.toast('끼익 — 클러치를 밟고 변속하세요', 1.2);
      return false;
    }
    if (gear > gb.target && gb.target >= 1 && this.runs[0].beam >= 0) {
      const k = gb.target - 1;
      this.shifts.push({ gear: gb.target, rpm: Math.round(car.engine.rpm), ideal: Math.round(this.ideal[k] ?? car.spec.engine.limiter) });
    }
    car.input.gear = gear;
    return true;
  }

  prePhysics(dt: number) {
    const g = this.g, car = g.car, inp = car.input;
    this.t += dt;
    if (this.t < SETTLE) { inp.brake = 1; this.runs.forEach((r) => { r.z0 = r.car.pos.z; }); } // cars settle on their springs at the line
    if (this.driver.t === -Infinity && this.t >= this.green) this.driver.go();
    // armed at the line: auto clutch held open while braking, two-step limiter while not rolling
    const still = Math.abs(car.tel.speed) < 0.6;
    car.holdClutch = car.settings.autoClutch && still && inp.brake > 0.3;
    car.launchRpm = this.o.launchControl && still && this.runs[0].beam < 0 ? this.launchRpm(car.spec) : 0;
    // after the finish the AI lifts and brakes in the shutdown area
    const ai = this.runs[1];
    if (ai.splits.length === SPLITS.length) { ai.car.input.throttle = 0; ai.car.input.brake = 0.6; }
  }

  /** rpm for the two-step: where the engine makes ~85 % of its peak torque on the way up */
  launchRpm(s: VehicleSpec) {
    const e = s.engine;
    let peak = 0;
    for (let r = e.idleRpm; r < e.redline; r += 100) peak = Math.max(peak, dynoTorque(s, r));
    let rpm = e.redline * 0.55;
    for (let r = e.idleRpm + 1000; r < e.redline; r += 100) if (dynoTorque(s, r) > peak * 0.85) { rpm = r; break; }
    if (e.turbo) rpm = Math.max(rpm, e.turbo.minRpm + 0.75 * (e.turbo.fullRpm - e.turbo.minRpm)); // the two-step builds boost on the line
    return Math.round(Math.min(rpm, e.redline * 0.75));
  }

  postPhysics(dt: number) {
    const t = this.t;
    this.runs.forEach((r, k) => {
      const z = r.car.pos.z + r.front; // front axle
      const moved = r.car.pos.z - r.z0;
      if (r.beam < 0 && moved > ROLLOUT) {
        r.beam = t;
        if (t < this.green) { r.foul = true; if (!k) this.g.hud.toast('RED LIGHT — 초록불보다 먼저 출발했어요', 2.5); }
      }
      while (r.beam >= 0 && r.splits.length < SPLITS.length && z >= SPLITS[r.splits.length]) r.splits.push(t);
      if (!r.trapIn && z >= TRAP) r.trapIn = t;
      if (r.splits.length === SPLITS.length && !r.trap) r.trap = (20.117 / (r.splits[4] - r.trapIn)) * 3.6;
    });
    // driving analysis for the player (what to work on)
    const me = this.runs[0], car = this.g.car, tel = car.tel;
    if (tel.overRev && !this.wasOver) this.overRevs++;
    this.wasOver = tel.overRev;
    if (me.beam >= 0 && me.splits.length < 1) {
      const d = car.drivenMask(), r = tel.rho;
      if (d.some((on, i) => on && r[i] > 1.35 && tel.load[i] > 0)) this.spin += dt;
      if (t - me.beam < 1.2 && tel.rpm < car.spec.engine.idleRpm + 0.25 * (car.spec.engine.redline - car.spec.engine.idleRpm)) this.bog += dt;
    }
    const last = this.shifts[this.shifts.length - 1];
    if (last && !last.checked && !car.gearbox.shifting && car.gearbox.gear === last.gear + 1) {
      last.checked = true;
      if (tel.rpm < car.spec.engine.redline * 0.42) this.lowGear++;
    }
    const finished = this.runs.every((r) => r.splits.length === SPLITS.length);
    if (!this.result && me.splits.length === SPLITS.length && (finished || t - me.splits[4] > 6)) this.finish();
    if (!this.result && t > this.green + 120) this.finish();
  }

  private finish() {
    const [me, ai] = this.runs;
    const done = (r: Run) => r.splits.length === SPLITS.length;
    const rt = (r: Run) => (r.beam >= 0 ? r.beam - this.green : NaN);
    const et = (r: Run) => (done(r) ? r.splits[4] - r.beam : NaN);
    let win: boolean;
    if (me.foul !== ai.foul) win = ai.foul;
    else win = done(me) && (!done(ai) || me.splits[4] < ai.splits[4]);
    const row = (r: Run, mine: boolean) => ({
      name: r.name, me: mine,
      cells: [r.foul ? `<b class="red">${rt(r).toFixed(3)}</b>` : isNaN(rt(r)) ? '—' : rt(r).toFixed(3), ...SPLITS.map((_, i) => (r.splits[i] ? fmtT(r.splits[i] - r.beam) : '—')), r.trap ? r.trap.toFixed(1) : '—'],
    });
    const notes: string[] = [];
    if (me.foul) notes.push('레드라이트: 마지막 노란불이 켜진 뒤 0.5초 후에 초록불이 들어와요. 노란불 세 번째를 보고 출발 준비만 하세요.');
    else if (rt(me) > 0.35) notes.push(`반응 시간 ${rt(me).toFixed(3)} s — 세 번째 노란불을 보고 미리 움직이면 0.1~0.2초를 줄일 수 있어요.`);
    if (this.spin > 0.5) notes.push(`출발 휠스핀 ${this.spin.toFixed(1)} s — 회전수를 낮추거나 가속 페달을 부드럽게, TCS나 런치 컨트롤을 써 보세요.`);
    if (this.bog > 0.3) notes.push(`출발 직후 회전수가 떨어졌어요(보깅 ${this.bog.toFixed(1)} s) — 출발 회전수를 더 올리세요.`);
    const errs = this.shifts.map((s) => s.rpm - s.ideal);
    const avg = errs.length ? errs.reduce((a, b) => a + b, 0) / errs.length : 0;
    if (errs.length && avg < -400) notes.push(`변속이 평균 ${Math.round(-avg)} rpm 일러요 — 시프트 램프(파란 줄)가 켜진 뒤 변속하세요.`);
    if (errs.length && avg > 250) notes.push(`변속이 평균 ${Math.round(avg)} rpm 늦어요 — 리미터에 닿으면 가속이 끊겨요.`);
    if (this.overRevs) notes.push(`오버레브 ${this.overRevs}회 — 너무 낮은 단으로 넣으면 엔진이 한계를 넘어 돌아요.`);
    if (this.lowGear) notes.push(`너무 높은 단 선택 ${this.lowGear}회 — 회전수가 토크 밴드 아래로 떨어졌어요.`);
    if (this.grinds) notes.push(`클러치 없이 변속 시도 ${this.grinds}회.`);
    if (!notes.length) notes.push('깔끔한 런이었어요. 세팅(기어비·타이어 압력·리어 서스펜션)으로 60ft를 더 줄여 보세요.');
    const r: RaceResult = {
      place: win ? 1 : 4, // 1:1 — a loss is off the podium (career: only a win counts)
      title: me.foul && !ai.foul ? 'RED LIGHT' : win ? '승리' : '패배',
      sub: `1 마일 · ${this.g.track.name}`,
      head: ['', 'RT', ...SPLIT_NAMES, '트랩 km/h'],
      rows: [row(me, true), row(ai, false)],
      stats: [
        ['ET', fmtT(et(me))], ['반응 시간', isNaN(rt(me)) ? '—' : rt(me).toFixed(3) + ' s'], ['60 ft', me.splits[0] ? fmtT(me.splits[0] - me.beam) : '—'],
        ['변속', this.shifts.map((s) => `${s.gear}→${s.gear + 1} ${s.rpm}<small>/${s.ideal}</small>`).join(' · ') || '—'],
      ],
      notes,
      record: !me.foul && done(me) ? { key: 'drag', value: et(me) } : undefined,
    };
    this.result = r;
  }

  frame() {
    const car = this.g.car, t = this.t, gr = this.green;
    this.lever.show(car.gearbox.target);
    // tree: pre-stage + stage lit while a car sits at the line; ambers then green (or red on a foul)
    this.runs.forEach((r, lane) => {
      const staged = r.beam < 0;
      const lit = [staged && t > 0.4, staged && t > 0.9, t >= gr - 1.5 && t < gr, t >= gr - 1 && t < gr, t >= gr - 0.5 && t < gr, t >= gr && !r.foul && t < gr + 3, r.foul];
      this.lamps[lane].forEach((l, k) => { l.mesh.material = lit[k] ? l.on : this.off; });
    });
    const me = this.runs[0], ai = this.runs[1];
    const zMe = Math.max(0, car.pos.z + me.front), zAi = Math.max(0, ai.car.pos.z + ai.front);
    const light = t < gr - 1.5 ? (t > 0.9 ? 'STAGED' : 'PRE-STAGE') : t < gr ? 'READY' : me.foul ? 'RED' : 'GO';
    const live = me.beam >= 0 ? (me.splits.length < 5 ? t - me.beam : me.splits[4] - me.beam) : 0;
    const html = `<div class="dr-tree ${light.toLowerCase()}">${light}</div>
      <div class="dr-row"><small>RT</small><b>${me.beam >= 0 ? (me.beam - gr).toFixed(3) : '—'}</b><small>ET</small><b>${live ? live.toFixed(3) : '0.000'}</b><small>60ft</small><b>${me.splits[0] ? (me.splits[0] - me.beam).toFixed(3) : '—'}</b></div>
      <div class="dr-bar"><i style="width:${Math.min(100, (zMe / MILE) * 100)}%"></i><span>나</span></div>
      <div class="dr-bar ai"><i style="width:${Math.min(100, (zAi / MILE) * 100)}%"></i><span>AI</span></div>
      <div class="dr-hint">${this.o.launchControl && me.beam < 0 ? `런치 컨트롤 ${Math.round(car.launchRpm || this.launchRpm(car.spec))} rpm · ` : ''}${car.settings.autoClutch ? '자동 클러치' : `클러치 ${Math.round(car.input.clutch * 100)}%`} · 1–${car.gearbox.top} 기어 / 레버</div>`;
    if (html !== this.status) { this.panel.innerHTML = html; this.status = html; }
    if (this.clutchEl) this.clutchEl.style.height = `${car.input.clutch * 100}%`;
  }

  dispose() {
    this.lever.dispose();
    this.g.renderer.scene.remove(this.tree);
    this.panel.remove();
    this.clutchEl?.parentElement?.remove();
  }
}
