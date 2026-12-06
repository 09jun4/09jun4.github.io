import type { VehicleSpec } from './types';
import { gtMidV8 } from './data/gt-mid-v8';
import { gtFrontV8 } from './data/gt-front-v8';
import { gtMidV6t } from './data/gt-mid-v6t';
import { gtRearFlat6 } from './data/gt-rear-flat6';
import { gtFrontI6 } from './data/gt-front-i6';
import { dragScV8 } from './data/drag-sc-v8';
import { dragI6Fr } from './data/drag-i6-fr';
import { dragAwdSedan } from './data/drag-awd-sedan';
import { dragFwdHatch } from './data/drag-fwd-hatch';
import { dragProMod } from './data/drag-pro-mod';
import { streetFr90s } from './data/street-fr-90s';
import { streetRotaryFr } from './data/street-rotary-fr';
import { streetLightFr } from './data/street-light-fr';
import { streetAwdSedan } from './data/street-awd-sedan';
import { streetLwbSedan } from './data/street-lwb-sedan';

// All 15 cars (5 GT, 5 drag, 5 street). New car = one data file + one line here.
export const VEHICLES: VehicleSpec[] = [
  gtMidV8, gtFrontV8, gtMidV6t, gtRearFlat6, gtFrontI6,
  dragScV8, dragI6Fr, dragAwdSedan, dragFwdHatch, dragProMod,
  streetFr90s, streetRotaryFr, streetLightFr, streetAwdSedan, streetLwbSedan,
];
export const vehicleById = (id: string) => VEHICLES.find((v) => v.id === id) ?? VEHICLES[0];
