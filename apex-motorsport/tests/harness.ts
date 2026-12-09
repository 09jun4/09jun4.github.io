// Headless test rig: flat ground (optionally split surfaces) + one car.
import { initRapier, PhysicsWorld, SURFACES, type Surface } from '../src/physics/PhysicsWorld';
import { VehiclePhysics, type DriveSettings } from '../src/physics/VehiclePhysics';
import { defaultSetup, type Setup, type VehicleSpec } from '../src/vehicles/types';

export async function rig(spec: VehicleSpec, opts: { settings?: Partial<DriveSettings>; setup?: (s: Setup) => void; surface?: Surface; hz?: number } = {}) {
  const R = await initRapier();
  const pw = new PhysicsWorld(R, opts.hz ?? 120);
  const S = 3000;
  const v = new Float32Array([-S, 0, -S, S, 0, -S, S, 0, S, -S, 0, S]);
  pw.addTrimesh(v, new Uint32Array([0, 2, 1, 0, 3, 2]), opts.surface ?? SURFACES.asphalt);
  const setup = defaultSetup(spec);
  opts.setup?.(setup);
  const settings: DriveSettings = { abs: false, tcs: false, esc: false, autoShift: true, autoClutch: true, ...opts.settings };
  const car = new VehiclePhysics(pw, spec, setup, settings, { x: 0, y: spec.cgHeight + 0.05, z: 0 }, 0);
  car.model = 'grip'; // the realistic model is still tested here (the game runs the arcade one)
  return { pw, car, R };
}

/** Run until cond() or maxT seconds. Returns elapsed time. */
export function run(pw: PhysicsWorld, maxT: number, each?: (t: number) => boolean | void): number {
  const n = Math.round(maxT * pw.hz);
  for (let i = 0; i < n; i++) {
    pw.step();
    if (each && each((i + 1) / pw.hz)) return (i + 1) / pw.hz;
  }
  return maxT;
}
