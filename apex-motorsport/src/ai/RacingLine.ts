// Racing line and speed profile.
// The line is a minimum-curvature path inside the track edges (an elastic band
// relaxed over several scales). The speed profile is what a driver who knows the
// car would aim for: corner speed from the tire grip (plus downforce), then
// braking and acceleration limits worked backward and forward along the line.
// It uses only the car's spec — the same numbers the physics uses — so the AI
// has no grip the player doesn't have; the physics decides what really happens.
import { ARCADE, ARCADE_BRAKE, arcadeLatAccel } from '../physics/DriftModel';
import type { Sample } from '../tracks/TrackBuilder';
import { left } from '../tracks/TrackBuilder';
import type { Setup, VehicleSpec } from '../vehicles/types';
import { dyno } from '../tuning/Tuning';

export interface LinePoint {
  x: number; y: number; z: number;
  u: number; // offset from the track centre (+ = left)
  s: number; // distance along the line
  curv: number; // signed curvature of the line (+ = turning left)
  nx: number; nz: number; // track left normal at this sample
}

export interface RacingLine {
  pts: LinePoint[]; length: number; lim: number;
  closed: boolean; // loop; open lines (sprints) have a start and an end
  mu?: Float64Array; // surface grip per point (1 = dry asphalt) — drivers know where the track is wet
}

export function buildRacingLine(path: Sample[], halfWidth: number, margin = 1.35, closed = true): RacingLine {
  const n = path.length, lim = halfWidth - margin;
  const at = closed ? (i: number) => ((i % n) + n) % n : (i: number) => Math.max(0, Math.min(n - 1, i));
  const N = path.map(left);
  const u = new Float64Array(n);
  for (const stride of [24, 12, 6, 3, 1]) {
    for (let it = 0; it < 120; it++) {
      for (let i = 0; i < n; i++) {
        if (!closed && (i < 2 || i > n - 3)) continue; // ends stay on the centre line
        const a = at(i - stride), b = at(i + stride);
        const mx = (path[a].x + N[a].x * u[a] + path[b].x + N[b].x * u[b]) / 2;
        const mz = (path[a].z + N[a].z * u[a] + path[b].z + N[b].z * u[b]) / 2;
        const t = (mx - path[i].x) * N[i].x + (mz - path[i].z) * N[i].z;
        u[i] = Math.max(-lim, Math.min(lim, t));
      }
    }
  }
  const pts: LinePoint[] = path.map((p, i) => ({
    x: p.x + N[i].x * u[i], z: p.z + N[i].z * u[i], y: p.y + u[i] * Math.tan(p.bank),
    u: u[i], s: 0, curv: 0, nx: N[i].x, nz: N[i].z,
  }));
  let s = 0;
  for (let i = 0; i < n; i++) {
    pts[i].s = s;
    if (!closed && i === n - 1) break;
    const q = pts[(i + 1) % n];
    s += Math.hypot(q.x - pts[i].x, q.z - pts[i].z);
  }
  // signed curvature from a circle through points ±k apart, then smoothed
  const k = 3, raw = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const a = pts[at(i - k)], b = pts[i], c = pts[at(i + k)];
    const abx = b.x - a.x, abz = b.z - a.z, bcx = c.x - b.x, bcz = c.z - b.z, acx = c.x - a.x, acz = c.z - a.z;
    const cr = abz * bcx - abx * bcz; // > 0 → turning left (+X is left of +Z)
    raw[i] = (2 * cr) / (Math.hypot(abx, abz) * Math.hypot(bcx, bcz) * Math.hypot(acx, acz) || 1);
  }
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = -3; j <= 3; j++) sum += raw[at(i + j)];
    pts[i].curv = sum / 7;
  }
  return { pts, length: s, lim, closed };
}

const RHO = 1.225, G = 9.81;

/** What the driver believes the car can do. grip/brake scale how close to the limit they drive. */
export function speedProfile(line: RacingLine, spec: VehicleSpec, setup: Setup, grip: number, brake: number): Float64Array {
  const { pts } = line, n = pts.length;
  const m = spec.mass;
  // effective lateral friction of a car on these tires (load sensitivity, slip balance): ~0.82 × tire μ (measured on the grip model: the GT car holds ~1.05 g on μ 1.24 tires; this leaves a margin)
  const lat = (t: typeof spec.front.tire) => t.mu * (t.latMu ?? 1); // cornering grip (drag radials have less sideways)
  // the axles share the corner, but a much weaker axle (drag radials sideways, skinny fronts) limits it
  const lf = lat(spec.front.tire), lr = lat(spec.rear.tire);
  // ponytail: drag setups (soft rear bar → the fronts take the load transfer and lose grip to load
  // sensitivity) corner below the usual 0.82 × μ; a flat caution factor for now. Upgrade: per-axle
  // load transfer from the roll-stiffness split.
  const dragSetup = spec.category === 'drag' ? 0.93 : 1;
  const muReal = 0.82 * dragSetup * (Math.abs(lf - lr) < 0.05 * Math.min(lf, lr) ? (lf + lr) / 2 : Math.min(lf, lr)) * grip;
  const a = spec.aero;
  const cl = Math.max(0, a.clAFront + a.clARear + a.wingClPerDeg * setup.wing);
  const cd = a.cdA + a.wingCdPerDeg * setup.wing;
  // ponytail: downforce shared over the whole car. A strongly rear-biased car would need it per axle
  // (the nose sets the limit at speed); tried, but it shifted every car's braking points — cars keep a balanced aero instead
  // arcade MVP: the handling holds a fixed lateral limit (no downforce), brakes at a fixed rate and never spins the wheels
  const mu = ARCADE ? (arcadeLatAccel(spec) / G) * 0.95 * grip : muReal;
  const c = ARCADE ? 0 : (0.5 * RHO * cl) / m; // downforce per v² per kg
  const P = dyno(spec).ps * 735.5 * 0.82 * spec.gearbox.efficiency; // average usable power across a gear
  const driven = spec.drive.layout === 'AWD' ? 1 : spec.drive.layout === 'RWD' ? 1 - spec.frontWeight + 0.08 : spec.frontWeight - 0.06;
  const vTop = Math.cbrt((2 * P) / (RHO * cd));
  const v = new Float64Array(n);
  const sm = (i: number) => mu * (line.mu?.[i] ?? 1);
  const latMax = (vv: number, i: number) => sm(i) * (G + c * vv * vv);
  for (let i = 0; i < n; i++) {
    const kc = Math.abs(pts[i].curv);
    const den = kc - sm(i) * c;
    v[i] = den <= 1e-6 ? vTop : Math.min(vTop, Math.sqrt((sm(i) * G) / den));
  }
  const ds = (i: number) => (pts[(i + 1) % n].s - pts[i].s + line.length) % line.length || 2;
  const K = line.closed ? 2 * n : n - 1; // a loop is swept twice so the wrap settles
  const circle = (vv: number, i: number) => {
    const lat = vv * vv * Math.abs(pts[i].curv), lm = latMax(vv, i);
    return Math.sqrt(Math.max(0.05, 1 - (lat / lm) ** 2));
  };
  for (let pass = 0; pass < 2; pass++) {
    // braking: work backward
    for (let k = K; k > 0; k--) {
      const i = (k - (line.closed ? 0 : 1)) % n, j = (i + 1) % n;
      const vv = v[j];
      const dec = (ARCADE ? ARCADE_BRAKE * brake : latMax(vv, j) * brake * circle(vv, j)) + (0.5 * RHO * cd * vv * vv) / m;
      v[i] = Math.min(v[i], Math.sqrt(vv * vv + 2 * dec * ds(i)));
    }
    // acceleration: work forward
    for (let k = 0; k < K; k++) {
      const i = k % n, j = (k + 1) % n;
      const vv = Math.max(1, v[i]);
      const trac = ARCADE ? Infinity : sm(i) * G * driven * circle(vv, i);
      const acc = Math.min(trac, P / (m * vv)) - (0.5 * RHO * cd * vv * vv) / m - 0.015 * G;
      v[j] = Math.min(v[j], Math.sqrt(Math.max(0, vv * vv + 2 * acc * ds(i))));
    }
  }
  return v;
}

/** Estimated lap time from a profile (for logs / sanity). */
export function profileTime(line: RacingLine, v: Float64Array) {
  let t = 0;
  const n = v.length;
  for (let i = 0; i < n - (line.closed ? 0 : 1); i++) {
    const d = (line.pts[(i + 1) % n].s - line.pts[i].s + line.length) % line.length;
    t += d / Math.max(1, (v[i] + v[(i + 1) % n]) / 2);
  }
  return t;
}
