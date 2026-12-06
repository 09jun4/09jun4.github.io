// Garage drift run: from the start line on the roof to the finish line two levels up after
// the helix. Scoring (judged every physics step, from the car's real motion):
//   rate = 220 pt/s × angle × speed × line × proximity
//   angle     slip angle β: nothing below 12°, full from 35° to 55°, fading past it
//   speed     nothing below 25 km/h, full at 80 km/h — a huge angle at walking pace scores ~0
//   line      the car's velocity must follow the course (sideways across it or backwards = 0)
//   proximity up to ×1.6 when within 1.5 m of a wall
// Points pile up in a chain while the slide continues (gaps under 1.2 s keep it alive).
// The chain multiplier grows with chain time (up to ×3) and each transition (β flips side
// mid-chain: +0.25 and a bonus). When the chain ends it is banked ×multiplier.
// A spin (β past 100°) loses the chain and 300 points; a wall hit banks it at ×1.
import { Race, fmtT, type RaceResult } from './Race';
import type { Game } from '../core/Game';

export const SLIDE_MIN = 12; // deg
const GRACE = 1.2; // s without sliding before the chain is banked
const SPIN = 100; // deg

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const angleFactor = (b: number) => (b < SLIDE_MIN ? 0 : b < 35 ? (b - SLIDE_MIN) / (35 - SLIDE_MIN) : b < 55 ? 1 : Math.max(0.3, 1 - (b - 55) / 50));
export const speedFactor = (v: number) => clamp01((v * 3.6 - 25) / 55);
export const lineFactor = (cosCourse: number) => clamp01((cosCourse - 0.5) / 0.45);
export const proxFactor = (gap: number) => 1 + 0.6 * clamp01(1 - gap / 1.5);

interface Chain { pts: number; time: number; transitions: number; prox: number; angleSum: number; samples: number }

export class DriftRace extends Race {
  t = 0; // run clock (from the start line)
  started = false;
  total = 0;
  chain: Chain | null = null;
  best = 0; // best banked chain
  private grace = 0;
  private side = 0; // which way the current slide goes (sign of β)
  private lastSide = 0;
  private sinceSide = 9; // s since the last slide on lastSide
  private s = 0; // course progress
  private vPrev = 0;
  private flash = '';
  private flashT = 0;
  readonly f = { angle: 0, speed: 0, line: 0, prox: 1 };
  readonly stats = { driftTime: 0, maxAngle: 0, angleSum: 0, speedSum: 0, transitions: 0, spins: 0, walls: 0, chains: 0, proxTime: 0 };
  private html = '';

  constructor(g: Game) {
    super(g);
    const p = g.track.path[4];
    g.place(p.x, p.z, Math.atan2(p.dx, p.dz), p.y);
    this.s = p.s;
    g.pw.bodies.unshift(this);
    g.hud.toast(`${g.track.name} · 출발선을 지나면 채점 시작${g.car.settings.tcs || g.car.settings.esc ? ' · TCS/ESC를 끄면 미끄러지기 쉬워요' : ''}`, 4);
  }

  private say(text: string, t = 1.2) { this.flash = text; this.flashT = t; }

  private bank(mult = this.mult()) {
    const c = this.chain;
    if (!c) return;
    const v = Math.round(c.pts * mult);
    this.total += v;
    this.best = Math.max(this.best, v);
    if (v > 0) this.stats.chains++;
    this.chain = null;
  }

  mult() {
    const c = this.chain;
    return c ? Math.min(4, 1 + Math.min(2, c.time / 4) + 0.25 * c.transitions) : 1;
  }

  postPhysics(dt: number) {
    const { car, track } = this.g;
    if (this.result) return;
    // progress along the course (nearest with height: the helix loops are stacked)
    const { i } = track.nearest(car.pos.x, car.pos.z, car.pos.y);
    const p = track.path[i];
    if (Math.abs(p.s - this.s) < 40) this.s = p.s;
    if (!this.started) { if (this.s >= track.startS) { this.started = true; this.say('START'); } else return; }
    this.t += dt;
    if (this.s >= track.finishS || this.t > 240) { this.bank(); this.finish(); return; }

    const lv = car.body.linvel(), v = Math.hypot(lv.x, lv.z);
    const beta = car.tel.betaDeg, ab = Math.abs(beta);
    const grounded = car.tel.surface.some((s) => s !== 'air');
    // wall hit: a sudden loss of speed next to a wall (harder than any brake can do)
    const l = { x: p.dz, z: -p.dx }, u = (car.pos.x - p.x) * l.x + (car.pos.z - p.z) * l.z;
    const open = track.openS?.some(([a, b]) => p.s >= a && p.s <= b);
    const gap = open ? 9 : track.halfWidth - Math.abs(u) - 1.0; // no wall to be close to on an open deck
    const decel = (this.vPrev - v) / dt;
    this.vPrev = v;
    if (decel > 16 && gap < 0.8) {
      this.stats.walls++;
      if (this.chain) { this.bank(1); this.say('WALL · 체인 ×1'); }
    }
    // spin: the chain is lost
    if (ab > SPIN && this.chain) {
      this.chain = null; this.stats.spins++;
      this.total = Math.max(0, this.total - 300);
      this.say('SPIN −300', 1.6);
    }
    const cosCourse = v > 1 ? (lv.x * p.dx + lv.z * p.dz) / v : 0;
    this.f.angle = angleFactor(ab); this.f.speed = speedFactor(v); this.f.line = lineFactor(cosCourse); this.f.prox = proxFactor(gap);
    const sliding = grounded && ab >= SLIDE_MIN && ab <= SPIN && v > 5 && cosCourse > 0.3;
    this.sinceSide += dt;
    if (sliding) {
      const side = Math.sign(beta);
      this.chain ??= { pts: 0, time: 0, transitions: 0, prox: 0, angleSum: 0, samples: 0 };
      const c = this.chain;
      if (side !== this.side) {
        // transition: the slide flips side without the chain breaking
        if (this.lastSide && side !== this.lastSide && this.sinceSide < 1.0 && c.time > 0.5) {
          c.transitions++; this.stats.transitions++;
          c.pts += 150 * this.f.speed;
          this.say('TRANSITION +' + Math.round(150 * this.f.speed));
        }
        this.side = side;
      }
      this.lastSide = side; this.sinceSide = 0;
      this.grace = 0;
      const rate = 220 * this.f.angle * this.f.speed * this.f.line * this.f.prox;
      c.pts += rate * dt; c.time += dt; c.angleSum += ab; c.samples++;
      if (this.f.prox > 1.2) { c.prox += dt; this.stats.proxTime += dt; }
      this.stats.driftTime += dt; this.stats.angleSum += ab * dt; this.stats.speedSum += v * dt;
      this.stats.maxAngle = Math.max(this.stats.maxAngle, ab);
    } else {
      this.side = 0;
      if (this.chain && (this.grace += dt) > GRACE) this.bank();
    }
    if (this.flashT > 0) this.flashT -= dt;
  }

  private finish() {
    const s = this.stats, dtm = Math.max(0.01, s.driftTime);
    const avgAngle = s.angleSum / dtm, avgKmh = (s.speedSum / dtm) * 3.6, ratio = s.driftTime / Math.max(1, this.t);
    const notes: string[] = [];
    if (ratio < 0.4) notes.push(`주행 시간의 ${(ratio * 100).toFixed(0)}%만 드리프트했어요. 코너 사이도 슬라이드를 이어 가면(1.2초 안에 다시 미끄러지기) 체인 배율이 커져요.`);
    if (avgAngle > 45 && avgKmh < 50) notes.push(`평균 각도 ${avgAngle.toFixed(0)}°는 크지만 평균 속도가 ${avgKmh.toFixed(0)} km/h라 점수가 낮아요. 각도만으로는 점수가 나오지 않아요 — 속도를 싣고 들어가세요.`);
    else if (avgAngle < 25) notes.push(`평균 각도 ${avgAngle.toFixed(0)}° — 35~55°에서 각도 점수가 최대예요. 진입에서 클러치 킥이나 핸드브레이크로 뒤를 더 던져 보세요.`);
    if (s.spins) notes.push(`스핀 ${s.spins}회 (−${s.spins * 300}점, 체인 소멸). 뒤가 돌 때 카운터스티어를 더 빨리 주고 스로틀을 살짝 풀어 각도를 잡으세요.`);
    if (!s.transitions) notes.push('트랜지션(좌→우 전환)이 없었어요. 1층 U턴 뒤 S자에서 하중을 반대로 던지면 보너스와 배율이 붙어요.');
    if (s.proxTime < 3) notes.push('벽 가까이(1.5 m 이내) 붙은 시간이 짧아요. 바깥 난간에 붙여 미끄러지면 최대 ×1.6이에요.');
    if (s.walls) notes.push(`벽 접촉 ${s.walls}회 — 접촉하면 그때까지의 체인이 배율 없이 정산돼요.`);
    if (this.t > 240) notes.push('제한 시간 4분을 넘겨 주행이 끝났어요.');
    this.result = {
      title: `${this.total.toLocaleString()} 점`,
      sub: `${this.g.track.name} · ${fmtT(this.t)}`,
      head: ['항목', '값'],
      rows: [
        ['최고 체인', this.best.toLocaleString()], ['체인 수', String(s.chains)], ['최대 각도', `${s.maxAngle.toFixed(0)}°`],
        ['평균 각도 / 속도', `${avgAngle.toFixed(0)}° / ${avgKmh.toFixed(0)} km/h`], ['드리프트 비율', `${(ratio * 100).toFixed(0)}%`],
        ['트랜지션', String(s.transitions)], ['벽 근접 시간', `${s.proxTime.toFixed(1)} s`], ['스핀 / 벽 접촉', `${s.spins} / ${s.walls}`],
      ].map(([name, v]) => ({ name, cells: [v] })),
      stats: [['총점', this.total.toLocaleString()], ['최고 체인', this.best.toLocaleString()], ['시간', fmtT(this.t)]],
      notes,
      record: this.total > 0 ? { key: 'drift', value: this.total, high: true } : undefined,
    } satisfies RaceResult;
  }

  frame() {
    const c = this.chain, m = this.mult(), live = c ? Math.round(c.pts * m) : 0;
    const grade = live > 3500 ? 'INSANE' : live > 1500 ? 'AWESOME' : live > 500 ? 'GREAT' : live > 0 ? 'NICE' : '';
    const bar = (k: string, x: number) => `<div class="dr-f"><small>${k}</small><i style="--v:${(clamp01(x) * 100).toFixed(0)}%"></i></div>`;
    const html = `<div class="rp-row"><div><small>SCORE</small><b>${this.total.toLocaleString()}</b></div><div><small>TIME</small><b>${this.t > 0 ? fmtT(this.t) : this.started ? '0.000' : '—'}</b></div><div><small>ANGLE</small><b>${Math.abs(this.g.car.tel.betaDeg).toFixed(0)}°</b></div></div>
      <div class="dr-chain${c ? ' on' : ''}"><small>CHAIN</small><b>${live.toLocaleString()}</b><span>×${m.toFixed(2)} ${grade}</span></div>
      <div class="dr-bars">${bar('각도', this.f.angle)}${bar('속도', this.f.speed)}${bar('라인', this.f.line)}${bar('근접', (this.f.prox - 1) / 0.6)}</div>
      ${this.flashT > 0 ? `<div class="dr-flash">${this.flash}</div>` : ''}`;
    if (html !== this.html) { this.panel.innerHTML = html; this.html = html; }
  }

  dispose() { this.panel.remove(); }
}
