// Save data: browser storage for guests, Firestore for signed-in players.
// First sign-in moves the guest progress into the account and empties the
// guest slot; signing out returns to a (fresh) guest state.
import type { Setup, VehicleSpec } from '../vehicles/types';
import { VEHICLES, vehicleById } from '../vehicles';
import { applyParts, clampSetup, PART_IDS, type Parts } from '../tuning/Tuning';
import type { CameraMode } from '../render/CameraRig';
import { DIFFICULTIES, type Difficulty } from '../ai/AIDriver';
import { EVENTS, type EventKind } from '../race/index';
import { TRACK_BUILDERS } from '../tracks/index';

export interface Settings {
  abs: boolean;
  tcs: boolean;
  esc: boolean;
  autoShift: boolean;
  autoClutch: boolean;
  steeringAssist: boolean;
  hz: 120 | 240;
  quality: 'low' | 'high';
  volume: number;
  camera: CameraMode;
  touch: 'auto' | 'on' | 'off';
  aiCount: number; // AI opponents in practice (0–7)
  aiLevel: Difficulty;
  event: EventKind;
  circuit: string; // GT race venue
  laps: number; // GT race laps (2–3)
  launchControl: boolean; // drag two-step limiter
}

export interface CarRecord {
  lap?: number; t100?: number; b100?: number; maxLat?: number;
  ev?: Record<string, number>; // event bests: 'drag' ET, 'gt:<circuit>' best lap, 'sprint' time, 'drift' score (higher = better)
}
export const higherIsBetter = (key: string) => key === 'drift';

export interface SaveData {
  v: 1;
  carId: string;
  settings: Settings;
  setups: Record<string, Setup>;
  parts: Record<string, Parts>;
  records: Record<string, CarRecord>;
  updatedAt: number;
}

const GUEST_KEY = 'apex:guest';
const mobile = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;

export const defaultSave = (): SaveData => ({
  v: 1,
  carId: 'gt-mid-v8',
  settings: {
    abs: true, tcs: true, esc: true, autoShift: true, autoClutch: true, steeringAssist: true,
    hz: 120, quality: mobile ? 'low' : 'high', volume: 0.7, camera: 'chase', touch: 'auto', aiCount: 3, aiLevel: 'intermediate',
    event: 'practice', circuit: 'gt-coast', laps: 2, launchControl: false,
  },
  setups: {},
  parts: {},
  records: {},
  updatedAt: 0,
});

/** Validate and fill a parsed save (external input: storage or network). */
export function sanitize(raw: unknown): SaveData {
  const d = defaultSave();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Partial<SaveData>;
  if (typeof r.carId === 'string' && r.carId.length < 40) d.carId = r.carId;
  if (r.settings && typeof r.settings === 'object') {
    const s = r.settings as Partial<Settings>;
    for (const k of ['abs', 'tcs', 'esc', 'autoShift', 'autoClutch', 'steeringAssist'] as const) if (typeof s[k] === 'boolean') d.settings[k] = s[k]!;
    if (s.hz === 120 || s.hz === 240) d.settings.hz = s.hz;
    if (s.quality === 'low' || s.quality === 'high') d.settings.quality = s.quality;
    if (typeof s.volume === 'number' && s.volume >= 0 && s.volume <= 1) d.settings.volume = s.volume;
    if (['chase', 'cockpit', 'hood', 'bumper'].includes(s.camera as string)) d.settings.camera = s.camera!;
    if (['auto', 'on', 'off'].includes(s.touch as string)) d.settings.touch = s.touch!;
    if (Number.isInteger(s.aiCount) && s.aiCount! >= 0 && s.aiCount! <= 7) d.settings.aiCount = s.aiCount!;
    if (DIFFICULTIES.includes(s.aiLevel as Difficulty)) d.settings.aiLevel = s.aiLevel!;
    if (EVENTS.includes(s.event as EventKind)) d.settings.event = s.event!;
    if (typeof s.circuit === 'string' && s.circuit in TRACK_BUILDERS) d.settings.circuit = s.circuit;
    if (s.laps === 2 || s.laps === 3) d.settings.laps = s.laps;
    if (typeof s.launchControl === 'boolean') d.settings.launchControl = s.launchControl;
  }
  // parts and setups only for known cars; setups clamped to what the fitted parts allow
  const obj = (o: unknown) => (o && typeof o === 'object' ? (o as Record<string, unknown>) : {});
  for (const v of VEHICLES) {
    const pr = obj(obj(r.parts)[v.id]), parts: Parts = {};
    for (const k of PART_IDS) if (Number.isInteger(pr[k]) && (pr[k] as number) >= 1 && (pr[k] as number) <= 4) parts[k] = pr[k] as number;
    if (Object.keys(parts).length) d.parts[v.id] = parts;
    const st = obj(r.setups)[v.id];
    if (st && typeof st === 'object') d.setups[v.id] = clampSetup(applyParts(v, parts), parts, st);
  }
  if (r.records && typeof r.records === 'object') {
    for (const [id, rec] of Object.entries(r.records)) {
      if (!rec || typeof rec !== 'object') continue;
      const o: CarRecord = {};
      for (const k of ['lap', 't100', 'b100', 'maxLat'] as const) {
        const v = (rec as CarRecord)[k];
        if (typeof v === 'number' && isFinite(v) && v > 0 && v < 3600) o[k] = v;
      }
      const ev = (rec as CarRecord).ev;
      if (ev && typeof ev === 'object') for (const [k, v] of Object.entries(ev).slice(0, 30)) {
        if (k.length <= 32 && /^[a-z0-9:-]+$/.test(k) && typeof v === 'number' && isFinite(v) && v > 0 && v < 1e7) (o.ev ??= {})[k] = v;
      }
      d.records[id.slice(0, 40)] = o;
    }
  }
  if (typeof r.updatedAt === 'number') d.updatedAt = r.updatedAt;
  return d;
}

/** Keep the better of two record books (lower times/distances, higher g). */
export function mergeRecords(a: Record<string, CarRecord>, b: Record<string, CarRecord>) {
  const out: Record<string, CarRecord> = JSON.parse(JSON.stringify(a));
  for (const [id, r] of Object.entries(b)) {
    const o = (out[id] ??= {});
    for (const k of ['lap', 't100', 'b100'] as const) if (r[k] && (!o[k] || r[k]! < o[k]!)) o[k] = r[k];
    if (r.maxLat && (!o.maxLat || r.maxLat > o.maxLat)) o.maxLat = r.maxLat;
    for (const [k, v] of Object.entries(r.ev ?? {})) {
      const cur = o.ev?.[k];
      if (cur === undefined || (higherIsBetter(k) ? v > cur : v < cur)) (o.ev ??= {})[k] = v;
    }
  }
  return out;
}

export interface RemoteWriter { set(data: SaveData): Promise<unknown> }

export class Store {
  data: SaveData;
  uid: string | null = null;
  status: 'guest' | 'loading' | 'synced' | 'saving' | 'error' = 'guest';
  private remote: RemoteWriter | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  onChange: () => void = () => {};

  constructor() {
    this.data = this.readGuest();
  }

  private readGuest(): SaveData {
    try {
      return sanitize(JSON.parse(localStorage.getItem(GUEST_KEY) ?? 'null'));
    } catch {
      return defaultSave();
    }
  }

  save() {
    this.data.updatedAt = Date.now();
    if (!this.uid || !this.remote) {
      try { localStorage.setItem(GUEST_KEY, JSON.stringify(this.data)); } catch { /* storage full/blocked: keep in memory */ }
      return;
    }
    try { localStorage.setItem('apex:acct:' + this.uid, JSON.stringify(this.data)); } catch { /* cache only */ }
    if (this.timer) clearTimeout(this.timer);
    this.status = 'saving';
    this.onChange();
    this.timer = setTimeout(() => this.flush(), 1500);
  }

  private flush() {
    this.timer = null;
    if (!this.remote) return;
    const uid = this.uid;
    this.remote.set(this.data).then(
      () => { if (this.uid === uid) { this.status = 'synced'; this.onChange(); } },
      (e) => { console.error('[APEX] cloud save failed', e); this.status = 'error'; this.onChange(); },
    );
  }

  attachAccount(uid: string, remote: SaveData | null, writer: RemoteWriter) {
    const guest = this.readGuest();
    const hasGuest = guest.updatedAt > 0;
    this.uid = uid;
    this.remote = writer;
    if (!remote) this.data = guest; // first sign-in: the guest progress becomes the account's
    else {
      this.data = remote;
      if (hasGuest) {
        this.data.records = mergeRecords(remote.records, guest.records);
        // a car tuned only as a guest keeps its tune
        for (const id of new Set([...Object.keys(guest.setups), ...Object.keys(guest.parts)])) if (!remote.setups[id] && !remote.parts[id]) {
          if (guest.setups[id]) this.data.setups[id] = guest.setups[id];
          if (guest.parts[id]) this.data.parts[id] = guest.parts[id];
        }
      }
    }
    if (hasGuest) try { localStorage.removeItem(GUEST_KEY); } catch { /* ignore */ }
    this.status = 'synced';
    if (!remote || hasGuest) { this.save(); this.flush(); }
    this.onChange();
  }

  detachAccount() {
    if (this.timer) { clearTimeout(this.timer); this.flush(); }
    this.uid = null;
    this.remote = null;
    this.data = this.readGuest();
    this.status = 'guest';
    this.onChange();
  }
}

export interface Tuned { base: VehicleSpec; parts: Parts; spec: VehicleSpec; setup: Setup }

/** The car as the player has built and set it up. The returned setup object is the stored one. */
export function tuned(d: SaveData, id: string): Tuned {
  const base = vehicleById(id);
  const parts = (d.parts[id] ??= {});
  const spec = applyParts(base, parts);
  const clamped = clampSetup(spec, parts, d.setups[id]);
  // keep the stored object's identity: a running session holds a reference to it
  const setup = d.setups[id] ? Object.assign(d.setups[id], clamped) : (d.setups[id] = clamped);
  return { base, parts, spec, setup };
}
