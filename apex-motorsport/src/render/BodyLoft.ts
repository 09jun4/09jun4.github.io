// Procedural car body: a loft of cross-sections along the car (no box extrusions).
// Each station's section is built from the side profile (roof line, beltline under the glass)
// and a plan-view width with rounded nose/tail and flared fenders over the wheels; the
// sills are cut up into wheel arches. Quads are split into paint (group 0) and glass
// (group 1): cabin sides and the sloped windscreen / rear window are glass, the pillars and
// the flat roof are paint. Body frame: ground y = 0, wheelbase centre z = 0, +Z forward.
// ponytail: original generic shapes from 6 profile styles; a real per-car model is
// `models/<id>.glb` (VehicleView loads it over this).
import * as THREE from 'three';
import type { VehicleSpec } from '../vehicles/types';

export interface Profile { body: number[][]; glass: number[][] }

const N = 72; // stations along the car
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Piecewise-linear y(x) through points sorted by x. */
function pl(pts: number[][], x: number) {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return lerp(y0, y1, (x - x0) / (x1 - x0 || 1)); }
  return pts[pts.length - 1][1];
}

function smooth(a: number[], passes: number) {
  for (let p = 0; p < passes; p++) for (let i = 1; i < a.length - 1; i++) a[i] = (a[i - 1] + 2 * a[i] + a[i + 1]) / 4;
}

export interface Loft {
  geometry: THREE.BufferGeometry;
  /** half width, roof and belt heights (m) at a normalized position u (0 = rear, 1 = front) */
  at: (u: number) => { hw: number; top: number; belt: number; z: number };
}

export function loftBody(s: VehicleSpec, prof: Profile): Loft {
  const b = s.body, L = b.length, H = b.height, W = b.width;
  // roof line = the profile from the tail up over the top to the nose (z rises monotonically)
  const iFront = prof.body.reduce((m, p, i) => (p[0] > prof.body[m][0] ? i : m), 0);
  const topPts = prof.body.slice(0, iFront + 1);
  const floor = Math.min(...prof.body.map((p) => p[1])) * H;
  const g0 = Math.min(...prof.glass.map((p) => p[0])), g1 = Math.max(...prof.glass.map((p) => p[0]));
  // glass lower edge (beltline under the windows): the glass points that are not on the roof line
  const lower = prof.glass.filter((p) => Math.abs(pl(topPts, p[0]) - p[1]) > 0.02 || p[0] === g0 || p[0] === g1).sort((a, c) => a[0] - c[0]);
  const wheels = [s.wheelbase / 2, -s.wheelbase / 2].map((z, i) => ({ z, r: (i ? s.rear : s.front).tire.radius }));

  const us: number[] = [], hw: number[] = [], top: number[] = [], belt: number[] = [];
  for (let i = 0; i <= N; i++) {
    const u = 0.5 - 0.5 * Math.cos((Math.PI * i) / N); // denser at nose and tail
    const z = (u - 0.5) * L, e = Math.abs(2 * u - 1);
    let w = (W / 2) * Math.pow(1 - Math.pow(e, 4.5), 1 / 4.5); // rounded corners in plan view
    for (const wh of wheels) w += 0.035 * Math.exp(-(((z - wh.z) / (wh.r * 1.25)) ** 2)) * Math.min(1, (1 - e) * 6); // fender flares
    const t = pl(topPts, u) * H;
    us.push(u); hw.push(w); top.push(t);
    belt.push(u > g0 && u < g1 ? Math.min(t, pl(lower, u) * H) : t);
  }
  smooth(top, 3); smooth(belt, 3);
  const cabinH = 0.12 * H;

  // one side of the section, bottom centre → roof centre (11 points)
  const side = (i: number) => {
    const w = hw[i], yb = floor, yt = top[i], yl = Math.min(belt[i], yt), c = clamp((yt - yl) / cabinH, 0, 1);
    const z = (us[i] - 0.5) * L;
    const deck = [[w * 0.8, yl + 0.012 * H], [w * 0.62, yl + 0.02 * H], [w * 0.45, yl + 0.026 * H], [w * 0.25, yl + 0.03 * H], [0, yl + 0.032 * H]];
    const cab = [[w * 0.8, yl + 0.01 * H], [w * 0.7, lerp(yl, yt, 0.55)], [w * 0.6, yt - 0.03 * H], [w * 0.32, yt], [0, yt + 0.012 * H]];
    const pts = [
      [0, yb], [w * 0.86, yb], [w * 0.98, yb + 0.06 * H], [w, lerp(yb, yl, 0.38)], [w * 0.985, yl - 0.07 * H], [w * 0.93, yl],
      ...deck.map((d, k) => [lerp(d[0], cab[k][0], c), lerp(d[1], cab[k][1], c)]),
    ];
    // wheel arches: lift the sills over each wheel
    for (const wh of wheels) {
      const R = wh.r * 1.1, dz = z - wh.z;
      if (Math.abs(dz) >= R) continue;
      const ay = wh.r + Math.sqrt(R * R - dz * dz) - 0.02;
      for (let k = 0; k <= 3; k++) pts[k][1] = Math.max(pts[k][1], ay);
    }
    for (let k = 1; k < pts.length; k++) pts[k][1] = Math.max(pts[k][1], pts[k - 1][1] + 0.004);
    return { pts, c, z };
  };

  const SIDE = 11, RING = SIDE * 2 - 2; // shared bottom-centre and roof-centre points
  const pos: number[] = [], uv: number[] = [];
  const meta: { c: number }[] = [];
  for (let i = 0; i <= N; i++) {
    const { pts, c, z } = side(i);
    meta.push({ c });
    const ring = [...pts.map((p) => [p[0], p[1]]), ...pts.slice(1, SIDE - 1).reverse().map((p) => [-p[0], p[1]])];
    ring.forEach((p, k) => { pos.push(p[0], p[1], z); uv.push(us[i], k / RING); });
  }
  // which side segment (0…9) a ring edge k→k+1 is
  const seg = (k: number) => (k < SIDE - 1 ? k : RING - 1 - k);
  const slope = (i: number) => Math.abs(top[Math.min(N, i + 1)] - top[Math.max(0, i - 1)]) / (us[Math.min(N, i + 1)] - us[Math.max(0, i - 1)]);
  const sedanB = b.style === 'sedan' ? (g0 + g1) / 2 : -1;
  const paint: number[] = [], glass: number[] = [];
  for (let i = 0; i < N; i++) {
    const um = (us[i] + us[i + 1]) / 2, cab = Math.min(meta[i].c, meta[i + 1].c) > 0.5;
    const pillar = um < g0 + 0.035 || um > g1 - 0.03 || Math.abs(um - sedanB) < 0.012;
    const sloped = slope(i) > 0.4 * H;
    for (let k = 0; k < RING; k++) {
      const j = seg(k), a = i * RING + k, bq = i * RING + ((k + 1) % RING), c = a + RING, d = bq + RING;
      const isGlass = cab && ((j >= 6 && j <= 7 && !pillar) || (j >= 8 && sloped && um > g0 + 0.02 && um < g1 - 0.01));
      (isGlass ? glass : paint).push(a, bq, c, bq, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex([...paint, ...glass]);
  g.addGroup(0, paint.length, 0);
  g.addGroup(paint.length, glass.length, 1);
  g.computeVertexNormals();

  const at = (u: number) => {
    let i = 0;
    while (i < N && us[i + 1] < u) i++;
    const t = clamp((u - us[i]) / (us[i + 1] - us[i] || 1), 0, 1);
    return { hw: lerp(hw[i], hw[i + 1], t), top: lerp(top[i], top[i + 1], t), belt: lerp(belt[i], belt[i + 1], t), z: (u - 0.5) * L };
  };
  return { geometry: g, at };
}
