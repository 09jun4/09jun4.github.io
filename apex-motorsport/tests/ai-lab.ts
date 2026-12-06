// Shared AI test setup: test track world + racing line + AI cars on the grid.
import { AIDriver, RaceField, type Difficulty, type Personality } from '../src/ai/AIDriver';
import type { RacingLine } from '../src/ai/RacingLine';
import { initRapier, type Rapier } from '../src/physics/PhysicsWorld';
import { VehiclePhysics } from '../src/physics/VehiclePhysics';
import { buildTestTrack, type TrackData } from '../src/tracks/TestTrack';
import { buildTrackWorld, groundY, racingLine } from '../src/tracks/TrackPhysics';
import { defaultSetup, type VehicleSpec } from '../src/vehicles/types';

let cache: { track: TrackData; line: RacingLine } | null = null;
/** Test track + its racing line (needs Rapier initialised: call after initRapier()). */
export function trackAndLine() {
  if (!cache) {
    const track = buildTestTrack();
    cache = { track, line: racingLine(buildTrackWorld(R!, track, 120, false).pw, track) };
  }
  return cache;
}
let R: Rapier | null = null;
export const ready = async () => { R = await initRapier(); };

export interface Entry { spec: VehicleSpec; difficulty?: Difficulty; personality?: Personality; s: number; u: number; ai?: boolean; v0?: number }

export async function lab(entries: Entry[], seed = 1) {
  await ready();
  const { track, line } = trackAndLine();
  const { pw } = buildTrackWorld(R!, track, 120, false);
  const field = new RaceField(line, [], track.nearest, line.pts[track.nearest(track.spawn.x + 80, track.spawn.z).i].s);
  const drivers: (AIDriver | null)[] = [];
  const cars: VehiclePhysics[] = [];
  const n = line.pts.length;
  for (const e of entries) {
    const i = Math.round((((e.s % track.length) + track.length) % track.length) / track.length * n) % n; // e.s = track (centre-line) distance
    const p = track.path[i], q = track.path[(i + 1) % n];
    const nx = p.dz, nz = -p.dx;
    const x = p.x + nx * e.u, z = p.z + nz * e.u;
    const yaw = Math.atan2(q.x - p.x, q.z - p.z);
    const car = new VehiclePhysics(pw, e.spec, defaultSetup(e.spec), { abs: true, tcs: true, esc: false, autoShift: true, autoClutch: true }, { x, y: groundY(pw, track, x, z) + e.spec.cgHeight + 0.05, z }, yaw);
    if (e.v0) {
      car.body.setLinvel({ x: Math.sin(yaw) * e.v0, y: 0, z: Math.cos(yaw) * e.v0 }, true);
      for (const w of car.wheels) w.omega = e.v0 / w.radius;
    }
    cars.push(car);
    field.add(car);
    drivers.push(e.ai === false ? null : new AIDriver(car, field, cars.length - 1, e.difficulty ?? 'expert', e.personality ?? 'technical', seed));
  }
  // order: field → drivers → cars (each car already pushed itself)
  pw.bodies.unshift(field, ...drivers.filter((d): d is AIDriver => !!d));
  for (const d of drivers) if (d) d.active = true;
  return { pw, field, drivers, cars, track, line };
}
