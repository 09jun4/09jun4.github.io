// AI 상대. 사람과 똑같은 정보만 쓴다: 숨을 때는 0.5초 늦은 레이저 점, 쏠 때는 벽의 구멍과 지난 기록.
import { REACH, TURN, exposed, speedOf, swayOf, sway, WALK, STAND_Z, HIDE_Z, WALL } from './rules.js';
const R = (a, b) => a + Math.random() * (b - a), K = (STAND_Z + HIDE_Z) / (STAND_Z + WALL.z);

export class AI {
  constructor(level) { this.level = level; this.seen = []; this.x = 0; this.c = 0; this.ph = 0; this.yaw = 0; }
  /// 이 턴에 AI가 숨는가, 쏘는가
  start(hiding, state, holes) { Object.assign(this, { hiding, state, holes, t: 0, laser: null, wait: 0, gx: R(-REACH, REACH), low: 0, ax: 0, ay: 1.2, plan: null, spot: null, fired: false }); if (!hiding) this.#scheme(); }
  /// 사람이 마지막에 있던 곳을 기억한다(어려움)
  remember(pose) { this.seen.push({ x: pose.x, c: pose.c }); if (this.seen.length > 8) this.seen.shift(); }

  hide(dt, laser) {
    this.t += dt; this.wait -= dt; const L = this.level, threat = laser && Math.abs(laser.x - this.x) < [0.2, 0.42, 0.55][L] && Math.random() < [0.4, 4, 9][L] * dt;
    if (this.wait <= 0 || threat) {
      const score = x => (L ? -this.holes.reduce((a, h) => a + Math.max(0, 0.5 - Math.abs(h.x * K - x)) * 3, 0) : 0) + (laser && L ? Math.min(1, Math.abs(laser.x - x)) * (L === 2 ? 1.1 : 0.6) : 0) + Math.random() * [1, 1, 0.8][L] - Math.max(0, Math.abs(this.x - x) - 1.6) * 0.2;
      this.gx = Array.from({ length: L ? 9 : 1 }, () => R(-REACH, REACH)).sort((a, b) => score(b) - score(a))[0]; this.low = Math.random() < [0.15, 0.38, 0.48][L] ? 1 : 0; this.wait = threat ? R(0.7, 1.5) : R(...[[2.4, 4.5], [1.4, 3.2], [0.8, 2.4]][L]);
    }
    const d = this.gx - this.x, sp = WALK * speedOf(this.state) * (this.low ? 0.6 : 1), move = Math.abs(d) > 0.04; if (move) this.x += Math.sign(d) * Math.min(Math.abs(d), sp * dt);
    this.c += Math.sign(this.low - this.c) * Math.min(Math.abs(this.low - this.c), dt * 5); this.ph += dt; this.m = (this.m || 0) + ((move ? 1 : 0) - (this.m || 0)) * Math.min(1, dt * 9); return { x: this.x, c: this.c, m: this.m, ph: this.ph, dir: move ? Math.sign(d) : 0 };
  }

  #scheme() {
    const L = this.level, pts = [], pick = () => { if (!L) return [R(-REACH, REACH), R(0.4, 1.7)]; let best, bs = -9; for (let i = 0; i < 14; i++) { const x = R(-REACH, REACH), s = Math.random() * (L === 2 ? 0.8 : 1.4) + (L === 2 ? this.seen.reduce((a, p, k) => a + Math.exp(-((p.x - x) ** 2) * 9) * (0.12 + k * 0.05), 0) : 0) - this.holes.reduce((a, h) => a + Math.exp(-((h.x * K - x) ** 2) * 30) * 0.5, 0); if (s > bs) { bs = s; best = x; } } return [best, L === 2 ? R(0.8, 1.15) : R(0.65, 1.45)]; };
    const n = [2, 3, 4][L]; let t = R(0.6, 1.4); for (let i = 0; i < n; i++) { pts.push({ at: t, p: pick() }); t += R(1.2, 2.4); } this.plan = pts; this.fire = Math.min(TURN - 0.6, t - R(0.6, 1.1));
    if (L === 2) { pts[n - 1].at = this.fire - 0.42; const a = pts[n - 1].p, b = pts[n - 2].p; if (Math.abs(a[0] - b[0]) < 0.7) b[0] = a[0] > 0 ? a[0] - 1.4 : a[0] + 1.4; }     // 마지막 순간에 다른 곳으로 휙 옮겨 쏜다
  }
  /// pose: 구멍으로 보일 때만 전달되는 상대 자세
  shoot(dt, pose) {
    this.t += dt; const L = this.level; let goal = this.plan.filter(p => p.at <= this.t).pop()?.p || [this.ax, this.ay], fire = this.t >= this.fire;
    if (L && pose && this.holes.some(h => Math.abs(h.x * K - pose.x) < 0.2)) { this.spot ??= { t: 0 }; this.spot.x = pose.x; this.spot.dir = pose.dir || 0; this.spot.c = pose.c; this.spot.t = 0; this.spot.age = this.spot.age ?? 0; }
    if (this.spot) { this.spot.t += dt; this.spot.age += dt; if (this.spot.t > 1.3) this.spot = null; else { goal = [Math.max(-REACH, Math.min(REACH, (this.spot.x + this.spot.dir * (0.3 + this.spot.t) * 0.7))) / K, this.spot.c > 0.5 ? 0.75 : 1.15]; fire ||= this.spot.age > [9, 0.75, 0.5][L] && Math.hypot(goal[0] - this.ax, goal[1] - this.ay) < 0.12; } }
    const k = 1 - Math.exp(-dt * [3, 5, 9][L]); this.ax += (goal[0] - this.ax) * k; this.ay += (goal[1] - this.ay) * k;
    const [sx, sy] = sway(this.state, this.t), n = [0.05, 0.02, 0.008][L], x = this.ax + sx + Math.sin(this.t * 2.3) * n, y = this.ay + sy + Math.cos(this.t * 1.9) * n; return { x, y, s: this.t > 1, fire };
  }
}
