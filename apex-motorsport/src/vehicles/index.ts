import type { VehicleSpec } from './types';
import { gtMidV8 } from './data/gt-mid-v8';
import { streetFr90s } from './data/street-fr-90s';
import { dragAwdSedan } from './data/drag-awd-sedan';
import { dragScV8 } from './data/drag-sc-v8';

// ponytail: 3 of 15 cars so far (Phase 1–2). New cars = one data file + one line here.
export const VEHICLES: VehicleSpec[] = [gtMidV8, streetFr90s, dragAwdSedan, dragScV8];
export const vehicleById = (id: string) => VEHICLES.find((v) => v.id === id) ?? VEHICLES[0];
