import { describe, expect, it } from 'vitest';
import { carPrice, driftPlace, LADDERS, payout, START_MONEY, STARTER_CAR, tierOpen } from '../src/career/Career';
import { VEHICLES, vehicleById } from '../src/vehicles';
import { dyno } from '../src/tuning/Tuning';

describe('career', () => {
  it('tiers open only after a podium in every event of the one before', () => {
    const l = LADDERS[0], p: Record<string, number> = {};
    expect(tierOpen(p, l, 0)).toBe(true);
    expect(tierOpen(p, l, 1)).toBe(false);
    l.tiers[0].events.forEach((e, i) => { p[e.id] = i === 2 ? 4 : 3; });
    expect(tierOpen(p, l, 1)).toBe(false);
    p[l.tiers[0].events[2].id] = 1;
    expect(tierOpen(p, l, 1)).toBe(true);
  });
  it('pays the full prize once per place, half on repeats, nothing off the podium', () => {
    const e = LADDERS[1].tiers[0].events[0];
    expect(payout(e, 1, undefined)).toBe(e.prize[0]);
    expect(payout(e, 1, 2)).toBe(e.prize[0]); // improved from 2nd
    expect(payout(e, 2, 1)).toBe(Math.round(e.prize[1] / 2));
    expect(payout(e, 4, undefined)).toBe(0);
  });
  it('drift goals map a score to a place', () => {
    const e = LADDERS[0].tiers[0].events.find((x) => x.kind === 'drift')!;
    expect(driftPlace(e, e.goals![0])).toBe(1);
    expect(driftPlace(e, e.goals![2])).toBe(3);
    expect(driftPlace(e, e.goals![2] - 1)).toBe(4);
  });
  it('the starter car can enter the first street tier and prices rise with power', () => {
    expect(dyno(vehicleById(STARTER_CAR)).ps).toBeLessThanOrEqual(LADDERS[0].tiers[0].maxPs);
    const sorted = [...VEHICLES].sort((a, b) => dyno(a).ps - dyno(b).ps).map(carPrice);
    expect(sorted).toEqual([...sorted].sort((a, b) => a - b));
    expect(START_MONEY).toBeGreaterThan(0);
  });
  it('every ladder has a car that fits its first tier', () => {
    for (const l of LADDERS) expect(VEHICLES.some((v) => v.category === l.cat && dyno(v).ps <= l.tiers[0].maxPs)).toBe(true);
  });
});
