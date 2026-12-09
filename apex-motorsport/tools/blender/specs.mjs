// Car dimensions for the Blender build, straight from the game data (one source of truth).
// node tools/blender/specs.mjs  → tools/blender/specs.json
import { createServer } from 'vite';
import { writeFileSync } from 'node:fs';
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { VEHICLES } = await vite.ssrLoadModule('/src/vehicles/index.ts');
const out = VEHICLES.map((v) => ({
  id: v.id, name: v.name, category: v.category, style: v.body.style, length: v.body.length, width: v.body.width, height: v.body.height,
  color: v.body.color, wheelbase: v.wheelbase, trackFront: v.trackFront, trackRear: v.trackRear, cgHeight: v.cgHeight, frontWeight: v.frontWeight,
  tireF: { r: v.front.tire.radius, w: v.front.tire.width }, tireR: { r: v.rear.tire.radius, w: v.rear.tire.width },
  wing: v.aero.wingRange[1] > 0, cylinders: v.engine.cylinders, layout: v.drive.layout, turbo: !!v.engine.turbo, supercharger: !!v.engine.supercharger,
}));
writeFileSync(new URL('./specs.json', import.meta.url), JSON.stringify(out, null, 1));
await vite.close();
console.log(out.length, 'cars');
