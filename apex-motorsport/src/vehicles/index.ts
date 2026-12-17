import type { VehicleSpec } from './types';
import { gtHyperV8 } from './data/gt-hyper-v8';
import { gtHyperW16 } from './data/gt-hyper-w16';
import { gtRearFlat6 } from './data/gt-rear-flat6';
import { gtMidV8 } from './data/gt-mid-v8';
import { gtMidV12 } from './data/gt-mid-v12';
import { gtHybridV8 } from './data/gt-hybrid-v8';
import { dragScV8 } from './data/drag-sc-v8';
import { dragMuscleV8 } from './data/drag-muscle-v8';
import { dragMidV8 } from './data/drag-mid-v8';
import { dragModernV8 } from './data/drag-modern-v8';
import { streetFr90s } from './data/street-fr-90s';
import { streetAwdI6 } from './data/street-awd-i6';
import { streetLightFr } from './data/street-light-fr';
import { streetRotaryFr } from './data/street-rotary-fr';

// 14 cars (6 GT, 4 drag, 4 street). New car = one data file + one line here.
export const VEHICLES: VehicleSpec[] = [
  gtHyperV8, gtHyperW16, gtRearFlat6, gtMidV8, gtMidV12, gtHybridV8,
  dragScV8, dragMuscleV8, dragMidV8, dragModernV8,
  streetFr90s, streetAwdI6, streetLightFr, streetRotaryFr,
];
/** cars replaced by the 2026 line-up: a save that owned one gets its successor */
export const RENAMED: Record<string, string> = {
  'gt-front-v8': 'gt-mid-v12', 'gt-front-i6': 'gt-hyper-w16', 'gt-mid-v6t': 'gt-hybrid-v8',
  'drag-i6-fr': 'drag-muscle-v8', 'drag-fwd-hatch': 'drag-muscle-v8', 'drag-awd-sedan': 'drag-mid-v8', 'drag-pro-mod': 'drag-modern-v8',
  'street-awd-sedan': 'street-awd-i6', 'street-lwb-sedan': 'street-fr-90s',
};
export const vehicleById = (id: string) => VEHICLES.find((v) => v.id === (RENAMED[id] ?? id)) ?? VEHICLES[0];
