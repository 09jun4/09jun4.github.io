// Tuning: part upgrades and setup ranges.
// Parts are applied to the car's base spec before a session starts
// (applyParts → the spec the physics is built from); the setup is adjusted
// live inside the ranges the fitted parts allow. Nothing here is cosmetic:
// every grade changes a physics parameter.
import type { Setup, VehicleSpec } from '../vehicles/types';
import { defaultSetup } from '../vehicles/types';
import { interpCurve } from '../physics/Powertrain';

export const GRADES = ['Stock', 'Street', 'Sport', 'Pro', 'Racing'] as const;

export const PART_IDS = [
  'engine', 'ecu', 'turbo', 'supercharger', 'intercooler', 'intake', 'exhaust',
  'transmission', 'clutch', 'differential', 'driveshaft',
  'suspension', 'brakes', 'tires', 'wheels', 'aero', 'weight',
] as const;
export type PartId = (typeof PART_IDS)[number];
export type Parts = Partial<Record<PartId, number>>; // grade 0..4, missing = Stock

const forced = (s: VehicleSpec) => !!(s.engine.turbo || s.engine.supercharger);

export const PART_INFO: Record<PartId, { name: string; en: string; what: string; fits?: (s: VehicleSpec) => boolean }> = {
  engine: { name: '엔진 내부', en: 'Engine', what: '토크(고회전일수록 크게), 레드라인·리미터 상승' },
  ecu: { name: 'ECU', en: 'ECU', what: '토크, 리미터, 스로틀 반응, 부스트 목표' },
  turbo: { name: '터보차저', en: 'Turbocharger', what: '최대 부스트 상승 · 스풀 시간·부스트 시작 회전수도 늦어짐 (터보 래그)', fits: (s) => !!s.engine.turbo },
  supercharger: { name: '슈퍼차저', en: 'Supercharger', what: '부스트·풀리비 상승, 크랭크 구동 손실 증가', fits: (s) => !!s.engine.supercharger },
  intercooler: { name: '인터쿨러', en: 'Intercooler', what: '부스트 1 bar당 토크 증가 (흡기 온도↓)', fits: forced },
  intake: { name: '흡기', en: 'Intake', what: '고회전 토크, 스로틀 반응, 터보 스풀' },
  exhaust: { name: '배기', en: 'Exhaust', what: '고회전 토크, 터보 스풀·부스트 시작 회전수' },
  transmission: { name: '변속기', en: 'Transmission', what: '변속 시간 단축, 효율, 기어비 조절 범위' },
  clutch: { name: '클러치·플라이휠', en: 'Clutch', what: '클러치 용량, 경량 플라이휠(엔진 관성↓)' },
  differential: { name: '디퍼렌셜', en: 'Differential', what: 'LSD 장착(오픈 디퍼렌셜일 때), 프리로드·잠금률 조절 범위' },
  driveshaft: { name: '드라이브샤프트', en: 'Driveshaft', what: '구동축 관성↓, 효율' },
  suspension: { name: '서스펜션', en: 'Suspension', what: '롤 캠버 보정, 스프링·댐퍼·차고·캠버 조절 범위' },
  brakes: { name: '브레이크', en: 'Brakes', what: '최대 제동 토크, 핸드브레이크' },
  tires: { name: '타이어', en: 'Tires', what: '그립(μ), 카커스 강성(피크 슬립각↓), 반응, 구름 저항' },
  wheels: { name: '휠', en: 'Wheels', what: '휠 회전 관성·무게↓' },
  aero: { name: '에어로 파츠', en: 'Aero', what: '앞·뒤 다운포스, 항력, 윙 장착·각도 범위' },
  weight: { name: '경량화', en: 'Weight Reduction', what: '차량 무게, 무게중심 높이, 회전 관성' },
};

export const fits = (s: VehicleSpec, id: PartId) => PART_INFO[id].fits?.(s) ?? true;

const scaleCurve = (s: VehicleSpec, k: (x: number) => number) => {
  const lim = s.engine.limiter;
  s.engine.torqueCurve = s.engine.torqueCurve.map(([rpm, nm]) => [rpm, nm * k(rpm / lim)]);
};

/** The car as built with these parts. Pure: the base spec is not touched. */
export function applyParts(base: VehicleSpec, parts: Parts): VehicleSpec {
  const s = structuredClone(base);
  const g = (id: PartId) => (fits(base, id) ? Math.max(0, Math.min(4, Math.round(parts[id] ?? 0))) : 0);
  const e = s.engine, t = e.turbo, sc = e.supercharger;

  let n = g('engine');
  scaleCurve(s, (x) => 1 + n * (0.006 + 0.022 * x)); // cams/pistons: most gain up top
  e.redline += 75 * n; e.limiter += 75 * n;
  n = g('ecu');
  scaleCurve(s, () => 1 + 0.01 * n);
  e.limiter += 40 * n;
  e.throttleLag *= 1 - 0.08 * n;
  if (t) t.maxBoost += 0.04 * n;
  if (sc) sc.maxBoost += 0.03 * n;
  if (t) { // bigger turbo: more boost, but it lights later and spools slower
    n = g('turbo');
    t.maxBoost *= 1 + 0.2 * n;
    t.spoolTime *= 1 + 0.18 * n;
    t.minRpm += 120 * n;
    t.fullRpm += 350 * n;
  }
  if (sc) {
    n = g('supercharger');
    sc.maxBoost *= 1 + 0.15 * n;
    sc.pulley *= 1 + 0.06 * n;
    sc.dragPerBar *= 1 + 0.05 * n;
  }
  n = g('intercooler');
  if (t) t.boostGain *= 1 + 0.035 * n;
  if (sc) sc.boostGain *= 1 + 0.035 * n;
  n = g('intake');
  scaleCurve(s, (x) => 1 + n * (0.003 + 0.008 * x));
  e.throttleLag *= 1 - 0.05 * n;
  if (t) t.spoolTime *= 1 - 0.04 * n;
  n = g('exhaust');
  scaleCurve(s, (x) => 1 + n * (0.005 + 0.01 * x));
  if (t) { t.spoolTime *= 1 - 0.05 * n; t.minRpm -= 80 * n; }

  n = g('transmission');
  s.gearbox.shiftTime *= 1 - 0.16 * n;
  s.gearbox.efficiency = Math.min(0.96, s.gearbox.efficiency + 0.008 * n);
  s.gearbox.shaftInertia *= 1 - 0.05 * n;
  n = g('clutch');
  s.clutchTorque *= 1 + 0.22 * n;
  e.inertia *= 1 - 0.07 * n; // lightweight flywheel: revs build and drop faster
  n = g('differential');
  const d = s.drive.layout === 'FWD' ? s.drive.front! : s.drive.rear!;
  if (n > 0 && d.type === 'open') Object.assign(d, { type: 'lsd', preload: 20, accelLock: 0.2, decelLock: 0.1 });
  else if (d.type === 'lsd') { // stiffer clutch packs: the part's own base tune locks harder
    d.preload += 10 * n;
    d.accelLock = Math.min(0.9, d.accelLock + 0.04 * n);
    d.decelLock = Math.min(0.9, d.decelLock + 0.02 * n);
  }
  if (s.drive.center?.type === 'lsd') s.drive.center.accelLock = Math.min(0.9, s.drive.center.accelLock + 0.05 * n);
  n = g('driveshaft');
  s.gearbox.shaftInertia *= 1 - 0.1 * n;
  s.gearbox.efficiency = Math.min(0.96, s.gearbox.efficiency + 0.004 * n);

  n = g('suspension');
  for (const ax of [s.front, s.rear]) {
    ax.camberComp = Math.min(0.85, ax.camberComp + 0.05 * n);
    ax.damperKnee *= 1 + 0.1 * n;
  }
  n = g('brakes');
  s.front.brakeTorque *= 1 + 0.12 * n;
  s.rear.brakeTorque *= 1 + 0.12 * n;
  s.handbrakeTorque *= 1 + 0.1 * n;
  n = g('tires');
  for (const ax of [s.front, s.rear]) {
    const tr = (ax.tire = { ...ax.tire });
    tr.mu *= 1 + [0, 0.04, 0.08, 0.13, 0.19][n];
    tr.peakAngle *= 1 - 0.03 * n;
    tr.relaxY *= 1 - 0.06 * n;
    tr.loadSens *= 1 - 0.05 * n;
    tr.rollRes *= 1 + 0.06 * n;
    tr.optCamber -= 0.2 * n; // stiffer, wider-shoulder tires want more negative camber
    tr.camberSens *= 1 + 0.08 * n;
  }
  n = g('wheels');
  for (const ax of [s.front, s.rear]) ax.tire.inertia *= 1 - 0.07 * n;
  s.mass -= 3 * n;
  n = g('aero');
  const a = s.aero;
  a.clAFront += 0.03 * n;
  a.clARear += 0.04 * n;
  a.cdA += 0.012 * n;
  if (a.wingRange[1] > 0) a.wingRange = [a.wingRange[0], a.wingRange[1] + 2 * n];
  else if (n >= 2) { a.wingRange = [0, 6 + 2 * n]; a.wingAngle = 4; } // bolt-on wing from Sport up
  n = g('weight');
  s.mass *= 1 - 0.022 * n;
  s.cgHeight -= 0.004 * n;
  s.gyration = s.gyration.map((r) => r * (1 - 0.01 * n)) as [number, number, number];
  return s;
}

// --- Setup fields ------------------------------------------------------------------

export interface Field {
  key: keyof Setup;
  idx?: number; // element of an array field
  group: string;
  label: string;
  unit: string;
  show: (v: number) => string; // display value
  range: (s: VehicleSpec, p: Parts) => [number, number, number] | null; // min, max, step; null = not adjustable
}

const fx = (d: number, k = 1) => (v: number) => (v * k).toFixed(d);
const grade = (p: Parts, id: PartId) => Math.max(0, Math.min(4, Math.round(p[id] ?? 0)));
const axleName = ['앞', '뒤'];
const per = (key: keyof Setup, group: string, label: string, unit: string, show: (v: number) => string,
  range: (s: VehicleSpec, p: Parts, ax: 0 | 1) => [number, number, number] | null): Field[] =>
  ([0, 1] as const).map((ax) => ({ key, idx: ax, group, label: `${label} ${axleName[ax]}`, unit, show, range: (s, p) => range(s, p, ax) }));
const axle = (s: VehicleSpec, ax: 0 | 1) => (ax === 0 ? s.front : s.rear);
const rel = (base: number, lo: number, hi: number, step: number): [number, number, number] => [base * lo, base * hi, step];
const drivenDiff = (s: VehicleSpec) => (s.drive.layout === 'FWD' ? s.drive.front! : s.drive.rear!);

const lockRange = (s: VehicleSpec, p: Parts, base: number): [number, number, number] | null =>
  drivenDiff(s).type === 'lsd' ? [0, Math.min(1, Math.max(0.4, base * 1.3) + 0.15 * grade(p, 'differential')), 0.01] : null;

export function setupFields(s: VehicleSpec): Field[] {
  const sus = (p: Parts) => grade(p, 'suspension');
  const tr = (p: Parts) => grade(p, 'transmission');
  const gears: Field[] = s.gearbox.ratios.map((r, i) => ({
    key: 'ratios', idx: i, group: '기어비 Gear Ratios', label: `${i + 1}단`, unit: '', show: fx(2),
    range: (_s, p) => rel(r, 1 - 0.08 - 0.06 * tr(p), 1 + 0.08 + 0.06 * tr(p), 0.01),
  }));
  return [
    ...per('pressure', '타이어 Tires', '공기압', 'kPa', fx(0), (sp, _p, ax) => {
      const o = axle(sp, ax).tire.optPressure;
      return [o - 60, o + 60, 1];
    }),
    ...per('camber', '정렬 Alignment', '캠버', '°', fx(1), (sp, p, ax) => {
      const b = axle(sp, ax).camber;
      return [b - 1 - 0.6 * sus(p), Math.min(0.5, b + 1.5), 0.1];
    }),
    ...per('toe', '정렬 Alignment', '토', '°', fx(2), () => [-0.6, 0.6, 0.01]),
    { key: 'caster', group: '정렬 Alignment', label: '캐스터', unit: '°', show: fx(1), range: (sp) => [sp.steering.caster - 2, sp.steering.caster + 2, 0.1] },
    ...per('spring', '서스펜션 Suspension', '스프링', 'N/mm', fx(1, 0.001), (sp, p, ax) => rel(axle(sp, ax).spring, 0.85 - 0.06 * sus(p), 1.2 + 0.25 * sus(p), 500)),
    ...per('bump', '서스펜션 Suspension', '압축 감쇠', 'N·s/mm', fx(2, 0.001), (sp, p, ax) => rel(axle(sp, ax).bump, 0.6 - 0.05 * sus(p), 1.4 + 0.25 * sus(p), 50)),
    ...per('rebound', '서스펜션 Suspension', '신장 감쇠', 'N·s/mm', fx(2, 0.001), (sp, p, ax) => rel(axle(sp, ax).rebound, 0.6 - 0.05 * sus(p), 1.4 + 0.25 * sus(p), 50)),
    ...per('rideHeight', '서스펜션 Suspension', '차고', 'mm', fx(0, 1000), (_sp, p) => [-(0.012 + 0.01 * sus(p)), 0.02 + 0.008 * sus(p), 0.001]),
    ...per('arb', '서스펜션 Suspension', '안티롤바', 'N/mm', fx(1, 0.001), (sp, p, ax) => [0, axle(sp, ax).arb * (1.5 + 0.4 * sus(p)), 500]),
    { key: 'brakeBias', group: '브레이크·조향 Brakes & Steering', label: '브레이크 배분 (앞)', unit: '%', show: fx(1, 100), range: () => [0.4, 0.8, 0.005] },
    { key: 'steeringRatio', group: '브레이크·조향 Brakes & Steering', label: '조향비', unit: ':1', show: fx(1), range: (sp) => [Math.max(8, sp.steering.ratio - 3), sp.steering.ratio + 3, 0.1] },
    { key: 'diffPreload', group: '디퍼렌셜 Differential', label: '프리로드', unit: 'Nm', show: fx(0), range: (sp, p) => (drivenDiff(sp).type === 'lsd' ? [0, Math.max(60, drivenDiff(sp).preload * 1.5) + 70 * grade(p, 'differential'), 5] : null) },
    { key: 'diffAccel', group: '디퍼렌셜 Differential', label: '가속 잠금률', unit: '%', show: fx(0, 100), range: (sp, p) => lockRange(sp, p, drivenDiff(sp).accelLock) },
    { key: 'diffDecel', group: '디퍼렌셜 Differential', label: '감속 잠금률', unit: '%', show: fx(0, 100), range: (sp, p) => lockRange(sp, p, drivenDiff(sp).decelLock) },
    ...gears,
    { key: 'final', group: '기어비 Gear Ratios', label: '최종 감속비', unit: '', show: fx(2), range: (sp, p) => rel(sp.gearbox.final, 1 - 0.12 - 0.05 * tr(p), 1 + 0.12 + 0.05 * tr(p), 0.01) },
    { key: 'wing', group: '공력 Aero', label: '리어윙 각도', unit: '°', show: fx(1), range: (sp) => (sp.aero.wingRange[1] > 0 ? [sp.aero.wingRange[0], sp.aero.wingRange[1], 0.5] : null) },
  ];
}

export function getField(set: Setup, f: Field): number {
  const v = set[f.key] as number | number[];
  return f.idx === undefined ? (v as number) : (v as number[])[f.idx];
}

export function setField(set: Setup, f: Field, v: number) {
  if (f.idx === undefined) (set[f.key] as number) = v;
  else (set[f.key] as number[])[f.idx] = v;
}

/**
 * A setup that is valid for this car and parts: missing/garbled values (saves are
 * external input) fall back to the default, everything is clamped to its range,
 * gears stay in descending order.
 */
export function clampSetup(spec: VehicleSpec, parts: Parts, raw: unknown): Setup {
  const def = defaultSetup(spec);
  const out = defaultSetup(spec);
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  for (const f of setupFields(spec)) {
    const src = r[f.key];
    const v = f.idx === undefined ? src : Array.isArray(src) ? src[f.idx] : undefined;
    const rg = f.range(spec, parts);
    let x = typeof v === 'number' && isFinite(v) ? v : getField(def, f);
    if (!rg) x = getField(def, f);
    else x = Math.min(rg[1], Math.max(rg[0], x));
    setField(out, f, x);
  }
  for (let i = 1; i < out.ratios.length; i++) out.ratios[i] = Math.min(out.ratios[i], out.ratios[i - 1] - 0.05);
  return out;
}

// --- Dyno ----------------------------------------------------------------------------

/** Full-throttle steady-state torque (boost settled) — what a dyno run shows. */
export function dynoTorque(s: VehicleSpec, rpm: number): number {
  const e = s.engine;
  let t = interpCurve(e.torqueCurve, rpm);
  if (e.turbo) {
    const reach = Math.min(1, Math.max(0, (rpm - e.turbo.minRpm) / (e.turbo.fullRpm - e.turbo.minRpm)));
    t *= 1 + e.turbo.maxBoost * reach * e.turbo.boostGain;
  }
  if (e.supercharger) {
    const sc = e.supercharger;
    const b = sc.maxBoost * (sc.kind === 'roots' ? Math.min(1, rpm / 2500) : (rpm / e.limiter) ** 2);
    t = t * (1 + b * sc.boostGain) - b * sc.dragPerBar * 0.3;
  }
  return t;
}

export function dyno(s: VehicleSpec, step = 100) {
  const pts: { rpm: number; nm: number; ps: number }[] = [];
  for (let rpm = 1000; rpm <= s.engine.limiter; rpm += step) {
    const nm = dynoTorque(s, rpm);
    pts.push({ rpm, nm, ps: (nm * rpm * 2 * Math.PI) / 60 / 735.5 });
  }
  const peakNm = pts.reduce((a, p) => (p.nm > a.nm ? p : a));
  const peakPs = pts.reduce((a, p) => (p.ps > a.ps ? p : a));
  return { pts, ps: Math.round(peakPs.ps), psRpm: peakPs.rpm, nm: Math.round(peakNm.nm), nmRpm: peakNm.rpm };
}

/** Top speed per gear at the limiter (km/h), ignoring drag — for the gear chart. */
export function gearSpeeds(s: VehicleSpec, set: Setup): number[] {
  const r = (s.drive.layout === 'FWD' ? s.front : s.rear).tire.radius;
  return set.ratios.map((g) => ((s.engine.limiter / (g * set.final)) * 2 * Math.PI * r * 60) / 1000);
}
