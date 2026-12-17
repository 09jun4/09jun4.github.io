// Career (Phase 6): one ladder per category (street · GT · drag), three tiers each. A tier's events
// pay prize money; a podium in every event of a tier opens the next. Money buys cars and part
// grades (setup tuning is free). Pure data + rules: the menu draws it, main.ts pays out.
import type { Difficulty } from '../ai/AIDriver';
import type { EventKind } from '../race/index';
import type { Category, VehicleSpec } from '../vehicles/types';
import { dyno, type PartId } from '../tuning/Tuning';

export const START_MONEY = 10000;
export const STARTER_CAR = 'street-light-fr';
export const REPEAT_PAY = 0.5; // an event already on the podium pays half

/** Car price from its stock power (street ~25k, GT ~70k, Pro Mod ~470k), to 500. */
export const carPrice = (base: VehicleSpec) => Math.round((dyno(base).ps ** 1.25 * 25) / 500) * 500;
/** One part grade (1 Street … 4 Racing): grows with the grade squared and the car's price. */
export const partPrice = (base: VehicleSpec, _id: PartId, grade: number) => Math.max(200, Math.round((carPrice(base) * 0.008 * grade * grade) / 100) * 100);

export interface CareerEvent {
  id: string;
  name: string;
  kind: Exclude<EventKind, 'practice'>;
  circuit?: string; // GT venue
  laps?: number;
  level: Difficulty;
  prize: [number, number, number]; // 1st / 2nd / 3rd
  goals?: [number, number, number]; // drift: score for 1st / 2nd / 3rd
}
export interface Tier { id: string; name: string; maxPs: number; events: CareerEvent[] }
export interface Ladder { cat: Category; name: string; desc: string; tiers: Tier[] }

const pay = (base: number, k: number): [number, number, number] => [base * k, Math.round(base * k * 0.6), Math.round(base * k * 0.3)];
// ponytail: drift goals are first estimates from scripted runs; tune them from real players' scores
const TIERS = [['C', '클럽', 1, 'beginner'], ['B', '내셔널', 2.5, 'intermediate'], ['A', '챔피언십', 6, 'expert']] as const;

// names here so this module stays free of the track builders (they pull in Three.js)
const CIRCUIT_NAMES: Record<string, string> = {
  'gt-coast': 'Saltreef Coast Ring', 'gt-forest': 'Pinehollow Park', 'gt-desert': 'Red Mesa Raceway', 'gt-alpine': 'Glacier Pass Circuit', 'gt-harbor': 'Harbor Lights',
};

export const LADDERS: Ladder[] = [
  {
    cat: 'street', name: '스트리트', desc: '밤의 도시 스프린트와 주차타워 드리프트',
    tiers: TIERS.map(([id, nm, k, lv], t) => ({
      id: `street-${id}`, name: `${id} · ${nm}`, maxPs: [300, 450, Infinity][t],
      events: [
        { id: `street-${id}-1`, name: '시티 스프린트', kind: 'sprint', level: lv, prize: pay(6000, k) },
        { id: `street-${id}-2`, name: '주차타워 드리프트', kind: 'drift', level: lv, prize: pay(6000, k), goals: ([[9000, 6000, 3000], [16000, 11000, 6000], [26000, 18000, 10000]] as const)[t].slice() as [number, number, number] },
        { id: `street-${id}-3`, name: '시티 스프린트 · 야간 결전', kind: 'sprint', level: t ? 'expert' : 'intermediate', prize: pay(8000, k) },
      ],
    })),
  },
  {
    cat: 'gt', name: 'GT', desc: '서킷 레이스 8대 출전',
    tiers: TIERS.map(([id, nm, k, lv], t) => ({
      id: `gt-${id}`, name: `${id} · ${nm}`, maxPs: [560, 750, Infinity][t],
      events: ([['gt-coast', 'gt-forest', 'gt-desert'], ['gt-forest', 'gt-alpine', 'gt-harbor'], ['gt-desert', 'gt-alpine', 'gt-harbor']] as const)[t].map((c, i) => ({
        id: `gt-${id}-${i + 1}`, name: CIRCUIT_NAMES[c], kind: 'gt' as const, circuit: c, laps: t === 2 ? 3 : 2, level: lv, prize: pay(12000 + i * 2000, k),
      })),
    })),
  },
  {
    cat: 'drag', name: '드래그', desc: '1 마일 1:1 승부',
    tiers: TIERS.map(([id, nm, k, lv], t) => ({
      id: `drag-${id}`, name: `${id} · ${nm}`, maxPs: [400, 1100, Infinity][t],
      events: [0, 1, 2].map((i) => ({
        id: `drag-${id}-${i + 1}`, name: ['예선', '준결승', '결승'][i], kind: 'drag' as const, level: (['beginner', 'intermediate', 'advanced', 'expert'] as const)[Math.min(3, t + i)], prize: pay(8000 + i * 2000, k),
      })),
    })),
  },
];

export const careerEvent = (id: string) => {
  for (const l of LADDERS) for (const t of l.tiers) for (const e of t.events) if (e.id === id) return { ladder: l, tier: t, event: e };
  return null;
};

/** best place per event id (1–3 = podium) */
export type CareerProgress = Record<string, number>;

/** A tier is open when every event of the tier before it has a podium. */
export function tierOpen(progress: CareerProgress, ladder: Ladder, t: number) {
  return t === 0 || ladder.tiers[t - 1].events.every((e) => (progress[e.id] ?? 99) <= 3);
}

/** Place for a drift score against the event's goals (4 = off the podium). */
export const driftPlace = (e: CareerEvent, score: number) => (e.goals ? e.goals.findIndex((g) => score >= g) + 1 || 4 : 4);

/** Money for finishing `place`: full prize the first time on the podium at that place or better, half after. */
export function payout(e: CareerEvent, place: number, prevBest: number | undefined) {
  if (place < 1 || place > 3) return 0;
  const full = e.prize[place - 1];
  return prevBest !== undefined && prevBest <= place ? Math.round(full * REPEAT_PAY) : full;
}
