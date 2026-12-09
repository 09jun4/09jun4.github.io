// Track geometry from a closed waypoint polygon: each waypoint is a corner
// filleted with an arc of radius R, joined by straights. Elevation and
// banking are interpolated along the path. Output is plain data (positions,
// indices, uvs per surface) shared by the physics (Rapier trimesh) and the
// renderer, so the two can never disagree about where the road is.

export interface Waypoint {
  x: number;
  z: number;
  r: number; // corner radius (m)
  h: number; // elevation at the corner (m)
  bank?: number; // deg, banked toward the inside of the corner
  lin?: boolean; // height changes linearly to the next waypoint (constant-grade ramps)
}

export interface Sample {
  s: number; // distance along the centre line
  x: number; y: number; z: number;
  dx: number; dz: number; // unit heading (XZ)
  bank: number; // signed: y(u) = y + u·tan(bank), u = offset to the left
  curv: number; // signed curvature (+ = turning left)
}

export interface MeshPart {
  surface: string;
  positions: number[];
  uvs: number[];
  indices: number[];
}

export interface WallBox { x: number; y: number; z: number; hx: number; hy: number; hz: number; yaw: number; kind: 'concrete' | 'tires' | 'chevron'; fence?: number /* chain-link above it (m; a thin collider too) */;
  ends?: [WallEnd, WallEnd] /* edge walls: the two ends on the path, so the drawn wall runs on without seams */ }
/** a wall end: centre (x, z), base height y, horizontal outward normal of the path there (nx, nz), distance s along it */
export interface WallEnd { x: number; z: number; y: number; nx: number; nz: number; s: number }

export const left = (p: Sample) => ({ x: p.dz, z: -p.dx }); // +X is left of +Z

/** Sample a filleted path every `step` metres. Closed: a loop through all waypoints.
 *  Open: from the first waypoint to the last (those two get no fillet) — point-to-point courses. */
export function buildPath(wps: Waypoint[], step = 2, closed = true): Sample[] {
  const n = wps.length;
  type Seg = { kind: 'line'; ax: number; az: number; bx: number; bz: number; len: number }
    | { kind: 'arc'; cx: number; cz: number; r: number; a0: number; sweep: number; len: number; turn: number };
  type Corner = { a: [number, number]; b: [number, number]; cx: number; cz: number; a0: number; sweep: number; turn: number; r: number; T: number };
  const segs: Seg[] = [];
  const corners: (Corner | null)[] = [];
  for (let i = 0; i < n; i++) {
    if (!closed && (i === 0 || i === n - 1)) { corners.push(null); continue; }
    const p = wps[(i - 1 + n) % n], c = wps[i], q = wps[(i + 1) % n];
    let ix = c.x - p.x, iz = c.z - p.z;
    let ox = q.x - c.x, oz = q.z - c.z;
    const li = Math.hypot(ix, iz), lo = Math.hypot(ox, oz);
    ix /= li; iz /= li; ox /= lo; oz /= lo;
    const crossY = iz * ox - ix * oz; // >0 → turning left (toward +X when heading +Z)
    const theta = Math.acos(Math.max(-1, Math.min(1, ix * ox + iz * oz)));
    const T = c.r * Math.tan(theta / 2);
    const turn = crossY >= 0 ? 1 : -1;
    const a: [number, number] = [c.x - ix * T, c.z - iz * T];
    const b: [number, number] = [c.x + ox * T, c.z + oz * T];
    // centre: from A along the left (turn=+1) or right normal
    const nx = iz * turn, nz = -ix * turn;
    const cx = a[0] + nx * c.r, cz = a[1] + nz * c.r;
    const a0 = Math.atan2(a[1] - cz, a[0] - cx);
    corners.push({ a, b, cx, cz, a0, sweep: theta, turn, r: c.r, T });
  }
  const startOf = (i: number): [number, number] => corners[i]?.b ?? [wps[i].x, wps[i].z];
  const endOf = (i: number): [number, number] => corners[i]?.a ?? [wps[i].x, wps[i].z];
  // node i (waypoint) → s of its middle; used for elevation / bank interpolation
  const mids: number[] = [];
  const arcRange: [number, number, number][] = []; // [start, end, signed bank]
  let acc = 0;
  const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const c = corners[i];
    if (c) {
      segs.push({ kind: 'arc', cx: c.cx, cz: c.cz, r: c.r, a0: c.a0, sweep: c.sweep, len: c.r * c.sweep, turn: c.turn });
      mids.push(acc + (c.r * c.sweep) / 2);
      arcRange.push([acc, acc + c.r * c.sweep, (-c.turn * (wps[i].bank ?? 0) * Math.PI) / 180]);
      acc += c.r * c.sweep;
    } else mids.push(acc);
    const j = (i + 1) % n, A = startOf(i), B = endOf(j);
    if ((corners[i]?.T ?? 0) + (corners[j]?.T ?? 0) > Math.hypot(wps[j].x - wps[i].x, wps[j].z - wps[i].z) + 1e-6) {
      throw new Error(`track: corners ${i} and ${j} overlap`);
    }
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    segs.push({ kind: 'line', ax: A[0], az: A[1], bx: B[0], bz: B[1], len });
    acc += len;
  }
  const total = acc;
  if (!closed) mids.push(total);
  const heightAt = (s: number) => {
    // cosine blend between consecutive node heights (linear where a waypoint asks: ramps)
    const K = mids.length;
    for (let i = 0; i < K; i++) {
      const last = i + 1 === K;
      if (last && !closed) return wps[n - 1].h;
      const s0 = mids[i], s1 = last ? mids[0] + total : mids[i + 1];
      let ss = s;
      if (closed && ss < s0) ss += total;
      if (ss >= s0 && ss <= s1) {
        const t = (ss - s0) / (s1 - s0 || 1);
        const k = wps[i].lin ? t : (1 - Math.cos(Math.PI * t)) / 2;
        return wps[i].h + (wps[(i + 1) % n].h - wps[i].h) * k;
      }
    }
    return wps[0].h;
  };
  const bankAt = (s: number) => {
    let b = 0;
    const ramp = 30;
    for (const [a, e, bk] of arcRange) {
      if (!bk) continue;
      for (const off of closed ? [0, total, -total] : [0]) {
        const ss = s + off;
        let w = 0;
        if (ss >= a && ss <= e) w = 1;
        else if (ss < a && ss > a - ramp) w = 1 - (a - ss) / ramp;
        else if (ss > e && ss < e + ramp) w = 1 - (ss - e) / ramp;
        if (w > 0) b = bk * w;
      }
    }
    return b;
  };

  const out: Sample[] = [];
  const count = Math.round(total / step);
  const ds = total / count;
  let segI = 0, segS = 0;
  for (let k = 0; k <= count - (closed ? 1 : 0); k++) {
    const s = Math.min(total, k * ds);
    while (segI < segs.length - 1 && s > segS + segs[segI].len) { segS += segs[segI].len; segI++; }
    const g = segs[segI], u = Math.min(g.len, s - segS);
    let x: number, z: number, dx: number, dz: number, curv = 0;
    if (g.kind === 'line') {
      const t = u / g.len;
      x = g.ax + (g.bx - g.ax) * t; z = g.az + (g.bz - g.az) * t;
      dx = (g.bx - g.ax) / g.len; dz = (g.bz - g.az) / g.len;
    } else {
      // turning left (turn=+1) means angle decreasing around the centre in this frame
      const ang = g.a0 - g.turn * (u / g.r);
      x = g.cx + Math.cos(ang) * g.r; z = g.cz + Math.sin(ang) * g.r;
      dx = Math.sin(ang) * g.turn; dz = -Math.cos(ang) * g.turn;
      curv = g.turn / g.r;
    }
    out.push({ s, x, y: heightAt(s), z, dx, dz, bank: bankAt(s), curv });
  }
  return out;
}

/** Ribbon between lateral offsets u0 < u1 (left positive) over samples [i0, i1). */
export function ribbon(path: Sample[], u0: number, u1: number, lift: number, part: MeshPart, from = 0, to = path.length, closed = true, vScale = 0.1) {
  const base = part.positions.length / 3;
  const n = path.length;
  const last = closed && from === 0 && to === n ? n : to - from - 1;
  for (let k = from; k <= from + last; k++) {
    const p = path[k % n];
    const l = left(p);
    for (const u of [u0, u1]) {
      part.positions.push(p.x + l.x * u, p.y + u * Math.tan(p.bank) + lift, p.z + l.z * u);
      part.uvs.push(u === u0 ? 0 : 1, (k === n ? path[n - 1].s + (path[1].s - path[0].s) : p.s) * vScale);
    }
  }
  for (let k = 0; k < last; k++) {
    const a = base + k * 2;
    // winding: counter-clockwise seen from above (+Y normal)
    part.indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
  }
}
