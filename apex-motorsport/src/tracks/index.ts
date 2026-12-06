// Every venue, built on first use and cached (building a track takes ~50–300 ms).
import type { TrackData } from './Track';
import { buildTestTrack } from './TestTrack';
import { buildDragStrip } from './DragStrip';
import { buildCircuit, CIRCUIT_DEFS } from './Circuits';
import { buildCity } from './City';
import { buildGarage } from './Garage';

export const TRACK_BUILDERS: Record<string, () => TrackData> = {
  proving: buildTestTrack,
  dragway: buildDragStrip,
  city: buildCity,
  garage: buildGarage,
  ...Object.fromEntries(CIRCUIT_DEFS.map((d) => [d.id, () => buildCircuit(d)])),
};

/** GT race venues (menu list) */
export const CIRCUITS: { id: string; name: string; desc: string }[] = CIRCUIT_DEFS.map(({ id, name, desc }) => ({ id, name, desc }));

const cache = new Map<string, TrackData>();
export function getTrack(id: string): TrackData {
  let t = cache.get(id);
  if (!t) cache.set(id, (t = (TRACK_BUILDERS[id] ?? buildTestTrack)()));
  return t;
}
