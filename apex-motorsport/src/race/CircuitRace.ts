// GT race: 8 cars, standing start from a two-column grid, 2–3 laps. On a point-to-point
// track (city sprint) the same race runs once from the start line to the finish line.
// Track limits (every car, same rule): leaving the track (all wheels touching the
// ground are off the asphalt/kerbs) starts a 2 s penalty during which the gearbox is
// held in 1st (gearLimit = 1: it shifts down and can't shift up). When the 2 s run
// out the limit lifts if the car is back on the track; otherwise another 2 s are added.
import { Race, StartLights, fmtT, type RaceResult } from './Race';
import type { Game } from '../core/Game';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import { AIDriver, PERSONALITIES, RaceField, rng, type Difficulty } from '../ai/AIDriver';
import { racingLine } from '../tracks/TrackPhysics';
import { speedProfile } from '../ai/RacingLine';
import { RacingGuide } from '../render/RacingGuide';
import { gridSlot } from '../tracks/Track';
import { defaultSetup, type VehicleSpec } from '../vehicles/types';

export const PENALTY = 2; // s per track-limit offence step
const ON_TRACK = new Set(['asphalt', 'kerb', 'wet', 'concrete', 'prep']);
export const DRIVERS = ['R. Okafor', 'L. Brandt', 'M. Santoro', 'K. Ishida', 'A. Novak', 'J. Calder', 'S. Moreau', 'T. Varga', 'E. Lindqvist', 'D. Ferreira'];
const PAINT = [0x2f6fd6, 0xe8e8e8, 0x1d1d20, 0xf2c21b, 0x2a9d5c, 0xe0682b, 0x8a4fd8];

interface Entry {
  car: VehiclePhysics; name: string; carName: string; me: boolean; driver?: AIDriver;
  lapStart: number; best: number; laps: number[]; finish: number; // race clock
  pen: number; // s left on the current track-limit penalty (0 = none)
  offences: number;
}

export interface CircuitOptions { laps: number; level: Difficulty; field: VehicleSpec[]; cars?: number; grid?: number; seed?: number }

/** true when every wheel touching the ground is off the racing surface */
export function offTrack(car: VehiclePhysics) {
  let touching = 0, off = 0;
  for (const s of car.tel.surface) if (s !== 'air') { touching++; if (!ON_TRACK.has(s)) off++; }
  return touching > 0 && off === touching;
}

/** one step of the track-limit rule; returns true when a new penalty starts */
export function trackLimits(e: { car: VehiclePhysics; pen: number; offences: number }, dt: number) {
  const off = offTrack(e.car);
  let started = false;
  if (e.pen > 0) {
    e.pen -= dt;
    if (e.pen <= 0) e.pen = off ? PENALTY : 0; // still off: another 2 s
  } else if (off) { e.pen = PENALTY; e.offences++; started = true; }
  e.car.gearLimit = e.pen > 0 ? 1 : 99;
  return started;
}

export class CircuitRace extends Race {
  t = 0; // race clock: 0 = lights out
  readonly field: RaceField;
  readonly entries: Entry[] = [];
  private lights: StartLights;
  private jump = false;
  private startPos = { x: 0, z: 0 };
  private html = '';
  private gridPos: number;
  private sprint: boolean;
  private finishP = 0; // sprint: line distance from the start line to the finish line
  private guide: RacingGuide;

  constructor(g: Game, private o: CircuitOptions) {
    super(g);
    const { track, pw } = g, n = o.cars ?? 8;
    const line = racingLine(pw, track);
    const at = (s: number) => line.pts[Math.min(line.pts.length - 1, Math.round(s / 2)) % line.pts.length].s;
    const startLineS = at(track.startS);
    this.sprint = !track.closed;
    if (this.sprint) { o.laps = 1; this.finishP = at(track.finishS) - startLineS; }
    this.gridPos = Math.min(n - 1, o.grid ?? Math.floor(n * 0.6));
    const me = gridSlot(track, this.gridPos);
    g.place(me.x, me.z, me.yaw);
    this.startPos = { x: me.x, z: me.z };
    this.field = new RaceField(line, [g.car], track.nearest, startLineS);
    this.guide = new RacingGuide(line, track.path, speedProfile(line, g.car.spec, g.car.setup, 1, 0.9));
    g.renderer.scene.add(this.guide.mesh);
    this.entries.push(this.entry(g.car, '나', g.car.spec.name, true));
    const r = rng(o.seed ?? 7), names = Math.floor(r() * DRIVERS.length);
    let k = 0;
    for (let slot = 0; slot < n; slot++) {
      if (slot === this.gridPos) continue;
      const spec = o.field[k % o.field.length], p = gridSlot(track, slot);
      const car = g.addCar(spec, defaultSetup(spec), { abs: true, tcs: true, esc: false, autoShift: true, autoClutch: true }, p.x, p.z, p.yaw, PAINT[k % PAINT.length]);
      this.field.add(car);
      const driver = new AIDriver(car, this.field, this.entries.length, o.level, PERSONALITIES[(k * 3 + 1) % PERSONALITIES.length], (o.seed ?? 1) + k);
      const e = this.entry(car, DRIVERS[(names + k) % DRIVERS.length], spec.name, false);
      e.driver = driver;
      this.entries.push(e);
      k++;
    }
    // field → drivers → this race (limits, gear caps) → cars
    pw.bodies.unshift(this.field, ...this.entries.filter((e) => e.driver).map((e) => e.driver!), this);
    this.field.focus = g.car.pos;
    this.lights = new StartLights(g.hud.root, 2.8 + 0.4 + r() * 1.0); // five reds 0.7 s apart, out after a random hold
    this.t = -this.lights.t;
    g.hud.toast(`${track.name} · ${this.sprint ? `${(this.finishP / 1000).toFixed(1)} km` : `${o.laps}랩`} · ${this.gridPos + 1}번 그리드`, 3);
  }

  private entry(car: VehiclePhysics, name: string, carName: string, me: boolean): Entry {
    return { car, name, carName, me, lapStart: 0, best: 0, laps: [], finish: 0, pen: 0, offences: 0 };
  }

  prePhysics(dt: number) {
    this.t += dt;
    if (this.lights.step(dt)) for (const e of this.entries) if (e.driver) e.driver.active = true; // lights out
    if (this.t < 0 && !this.jump && Math.hypot(this.g.car.pos.x - this.startPos.x, this.g.car.pos.z - this.startPos.z) > 1) {
      this.jump = true;
      this.g.hud.toast('부정 출발 — 5초 페널티', 2.5);
    }
    if (this.t < 0) return;
    for (const e of this.entries) {
      if (e.finish) { e.car.gearLimit = 99; continue; }
      if (trackLimits(e, dt) && e.me) this.g.hud.toast('트랙 리밋 — 2초간 1단 고정', 1.8);
    }
  }

  postPhysics() {
    if (this.t < 0) return;
    this.entries.forEach((e, k) => {
      const st = this.field.state[k];
      if (e.finish || (this.sprint ? st.progress < this.finishP : st.lap <= e.laps.length)) return; // lap 1 is timed from lights out
      const lt = this.t - e.lapStart;
      e.laps.push(lt);
      e.lapStart = this.t;
      if (!e.best || lt < e.best) e.best = lt;
      if (e.laps.length >= this.o.laps) e.finish = this.t + (e.me && this.jump ? 5 : 0);
      else if (e.me) this.g.hud.toast(`LAP ${e.laps.length + 1}/${this.o.laps} · ${fmtT(lt)}`, 2);
    });
    const me = this.entries[0];
    if (!this.result && me.finish && (this.entries.every((e) => e.finish) || this.t - me.finish > 25)) this.finish();
  }

  /** standings: finished cars by time, then the rest by distance */
  standings() {
    return this.entries.map((e, k) => ({ e, k, p: this.field.state[k].progress }))
      .sort((a, b) => (a.e.finish && b.e.finish ? a.e.finish - b.e.finish : a.e.finish ? -1 : b.e.finish ? 1 : b.p - a.p));
  }

  private finish() {
    const st = this.standings(), lead = st[0].e;
    const pos = st.findIndex((s) => s.e.me) + 1;
    const me = this.entries[0];
    const bestAi = Math.min(...this.entries.filter((e) => !e.me && e.best).map((e) => e.best));
    const notes: string[] = [];
    notes.push(`${this.gridPos + 1}번 그리드 → ${pos}위 (${pos < this.gridPos + 1 ? `${this.gridPos + 1 - pos}계단 상승` : pos > this.gridPos + 1 ? `${pos - this.gridPos - 1}계단 하락` : '유지'})`);
    if (me.offences) notes.push(`트랙 리밋 위반 ${me.offences}회 — 위반마다 최소 2초간 1단 고정이라 크게 손해 봐요. 코너 탈출에서 가속을 조금 늦춰 보세요.`);
    if (this.jump) notes.push('부정 출발로 5초가 더해졌어요. 다섯 번째 불이 켜진 뒤 불이 꺼지는 순간 출발하세요.');
    if (!this.sprint && me.best && isFinite(bestAi)) notes.push(me.best <= bestAi ? `베스트 랩 ${fmtT(me.best)} — 이 레이스의 최고 랩이에요.` : `베스트 랩 ${fmtT(me.best)} · AI 최고 ${fmtT(bestAi)} (${(me.best - bestAi).toFixed(2)} s 차이)`);
    this.result = {
      place: pos,
      title: pos === 1 ? '우승' : `${pos}위`,
      sub: `${this.g.track.name} · ${this.sprint ? `${(this.finishP / 1000).toFixed(1)} km` : `${this.o.laps}랩`} · ${this.entries.length}대`,
      head: ['드라이버', '차', '기록', this.sprint ? '' : '베스트 랩', '페널티'],
      rows: st.map((s, i) => ({
        name: `${i + 1}. ${s.e.name}`, me: s.e.me,
        cells: [s.e.carName, s.e.finish ? (i ? '+' + (s.e.finish - lead.finish).toFixed(3) : fmtT(s.e.finish)) : this.sprint ? 'DNF' : `${s.e.laps.length}랩`, this.sprint ? '' : fmtT(s.e.best), s.e.offences ? `트랙 리밋 ${s.e.offences}` : '—'],
      })),
      stats: this.sprint ? [['순위', `${pos} / ${this.entries.length}`], ['기록', fmtT(me.finish)]] : [['순위', `${pos} / ${this.entries.length}`], ['기록', fmtT(me.finish)], ['베스트 랩', fmtT(me.best)], ['트랙 리밋', String(me.offences)]],
      notes,
      record: this.sprint ? (me.finish ? { key: 'sprint', value: me.finish } : undefined) : me.best ? { key: 'gt-' + this.g.track.id.replace(/^gt-/, ''), value: me.best } : undefined,
    } satisfies RaceResult;
  }

  showGuide(on: boolean) { this.guide.mesh.visible = on; }

  frame() {
    const g = this.g, me = this.entries[0], st = this.standings();
    if (this.guide.mesh.visible) this.guide.update(this.field.state[0].i, me.car.tel.speed);
    const pos = st.findIndex((s) => s.e.me) + 1;
    g.hud.pos = `${pos}/${st.length}`;
    const lap = Math.min(this.o.laps, me.laps.length + 1);
    const cur = this.t > 0 && !me.finish ? this.t - me.lapStart : 0;
    const ahead = pos > 1 ? st[pos - 2] : null, behind = st[pos] ?? null;
    const gap = (s: { p: number; e: Entry } | null) => (s ? `${Math.abs((s.p - this.field.state[0].progress) / Math.max(10, me.car.tel.speed)).toFixed(1)} s` : '—');
    const html = `<div class="rp-row"><div><small>POS</small><b>${pos}/${st.length}</b></div>${this.sprint ? `<div><small>DIST</small><b>${Math.max(0, Math.min(100, (this.field.state[0].progress / this.finishP) * 100)).toFixed(0)}%</b></div>` : `<div><small>LAP</small><b>${lap}/${this.o.laps}</b></div>`}<div><small>TIME</small><b>${fmtT(cur) === '—' ? '0.000' : fmtT(cur)}</b></div>${this.sprint ? '' : `<div><small>BEST</small><b>${fmtT(me.best)}</b></div>`}</div>
      <div class="rp-row"><div><small>앞 차</small>${gap(ahead)}</div><div><small>뒤 차</small>${gap(behind)}</div></div>
      ${me.pen > 0 ? `<div class="rp-pen">TRACK LIMITS · 1단 고정 ${me.pen.toFixed(1)} s</div>` : ''}
      <div class="rp-list">${st.map((s, i) => `<div class="${s.e.me ? 'me' : ''}"><span>${i + 1}. ${s.e.name}</span><span>${s.e.finish ? 'FIN' : s.e.pen > 0 ? 'PEN' : ''}</span></div>`).join('')}</div>`;
    if (html !== this.html) { this.panel.innerHTML = html; this.html = html; }
  }

  dispose() {
    this.g.renderer.scene.remove(this.guide.mesh);
    this.guide.dispose();
    this.panel.remove();
    this.lights.el.remove();
  }
}
