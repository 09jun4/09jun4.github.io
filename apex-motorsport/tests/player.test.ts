// Arcade handling with a human-like player: full throttle everywhere, a late brake before
// corners, steering aimed at the centre line with a reaction lag and a shaky hand. On every
// GT circuit and the city sprint the car must stay on the track.
import { describe, expect, test } from 'vitest';
import { initRapier } from '../src/physics/PhysicsWorld';
import { VehiclePhysics } from '../src/physics/VehiclePhysics';
import { offTrack } from '../src/race/CircuitRace';
import { getTrack } from '../src/tracks';
import { CIRCUIT_DEFS } from '../src/tracks/Circuits';
import { buildTrackWorld, groundY } from '../src/tracks/TrackPhysics';
import { arcadeLatAccel, ARCADE_BRAKE } from '../src/physics/DriftModel';
import { VEHICLES } from '../src/vehicles';
import { defaultSetup } from '../src/vehicles/types';

export async function drive(trackId: string, carId: string, maxT = 240, seed = 1) {
  const R = await initRapier();
  const track = getTrack(trackId), { pw } = buildTrackWorld(R, track, 120, false);
  const spec = VEHICLES.find((v) => v.id === carId)!;
  const P = track.path, n = P.length;
  const i0 = Math.round(track.startS / 2) % n, p0 = P[i0], q0 = P[(i0 + 1) % n];
  const yaw0 = Math.atan2(q0.x - p0.x, q0.z - p0.z);
  const car = new VehiclePhysics(pw, spec, defaultSetup(spec), { abs: true, tcs: true, esc: true, autoShift: true, autoClutch: true }, { x: p0.x, y: groundY(pw, track, p0.x, p0.z) + spec.cgHeight + 0.05, z: p0.z }, yaw0);
  let rnd = seed * 9301 + 49297;
  const rand = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
  const aLat = arcadeLatAccel(spec) * 0.8, aBrk = ARCADE_BRAKE * 0.6; // what the player thinks the car can do (cautious)
  const hist: number[] = []; // steering intent, delayed 0.15 s (reaction)
  let braking = false, i = i0, dist = 0, offT = 0, maxD = 0, t = 0, wobble = 0, lastS = P[i0].s, done = false, brakeT = 0;
  const end = track.closed ? track.length : track.finishS - track.startS;
  for (let k = 0; k < maxT * 120 && !done; k++) {
    const x = car.pos.x, z = car.pos.z, v = Math.max(0, car.tel.speed);
    let bd = Infinity;
    for (let j = -10; j <= 10; j++) { const m = (i + j + n) % n, d = (P[m].x - x) ** 2 + (P[m].z - z) ** 2; if (d < bd) { bd = d; i = m; } }
    if (bd > 60 ** 2) i = track.nearest(x, z, car.pos.y).i;
    const L = track.length, ds = P[i].s - lastS;
    dist += ds < -L / 2 ? ds + L : ds > L / 2 ? ds - L : ds; lastS = P[i].s;
    // steer at the centre line ~0.7 s ahead
    const look = Math.round(Math.max(6, v * 0.7) / 2), a = P[track.closed ? (i + look) % n : Math.min(n - 1, i + look)];
    const ang = Math.atan2(a.x - x, a.z - z) - car.yaw, err = Math.atan2(Math.sin(ang), Math.cos(ang));
    if (k % 12 === 0) wobble = (rand() - 0.5) * 0.12; // a hand is never still
    // a driver also turns the wheel by how much the road bends ahead (under-judged by 20%)
    const ff = (0.8 * v * v * P[track.closed ? (i + Math.round(look / 2)) % n : Math.min(n - 1, i + Math.round(look / 2))].curv) / arcadeLatAccel(spec);
    hist.push(Math.max(-1, Math.min(1, err * 2.2 + ff + wobble)));
    const steer = hist.length > 18 ? hist.shift()! : 0;
    // brake when a corner ahead needs it (looks 250 m ahead, brakes late)
    let brake = 0;
    for (let j = 2; j < 125 && !brake; j++) {
      const m = track.closed ? (i + j) % n : Math.min(n - 1, i + j), c = Math.abs(P[m].curv);
      const vmax = Math.sqrt(aLat / Math.max(c, 1e-4)), d = j * 2;
      if (v > vmax && v * v - vmax * vmax > 2 * aBrk * d * (braking ? 1.3 : 1)) brake = 1; // once on the brakes, stays on a little longer
    }
    braking = brake === 1;
    brakeT += brake / 120;
    car.input.throttle = brake ? 0 : 1;
    car.input.brake = brake;
    car.input.steer = steer;
    pw.step(); t += 1 / 120;
    if (offTrack(car)) offT += 1 / 120;
    maxD = Math.max(maxD, Math.sqrt(bd));
    if (t > 5 && (track.closed ? dist >= end : P[i].s >= track.finishS)) done = true;
  }
  return { t, offT, maxD, hw: track.halfWidth, finished: done, brakeT };
}

describe('arcade: a full-throttle player who brakes before corners stays on the track', () => {
  for (const id of [...CIRCUIT_DEFS.map((d) => d.id), 'city']) for (const carId of ['gt-mid-v8', 'street-lwb-sedan']) {
    test(`${id} · ${carId}`, async () => {
      const r = await drive(id, carId);
      console.log(`${id} ${carId}: lap ${r.t.toFixed(1)} s, off track ${r.offT.toFixed(1)} s, max ${r.maxD.toFixed(1)} m from centre (half width ${r.hw}), braking ${r.brakeT.toFixed(1)} s`);
      expect(r.finished).toBe(true);
      expect(r.offT).toBeLessThan(1);
    }, 120000);
  }
});
