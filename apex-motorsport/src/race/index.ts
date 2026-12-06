// Event list and the race each one runs.
import type { Game } from '../core/Game';
import type { Settings } from '../save/Save';
import type { VehicleSpec } from '../vehicles/types';
import { DragRace } from './DragRace';
import { CircuitRace } from './CircuitRace';
import { DriftRace } from './DriftRace';
import { VEHICLES } from '../vehicles';
import type { Race } from './Race';

export const EVENTS = ['practice', 'drag', 'gt', 'sprint', 'drift'] as const;
export type EventKind = (typeof EVENTS)[number];
export const EVENT_INFO: Record<EventKind, { name: string; desc: string; track: (s: Settings) => string }> = {
  practice: { name: '연습 Practice', desc: '테스트 시설 자유 주행 · AI 상대 선택', track: () => 'proving' },
  drag: { name: '드래그 Drag', desc: '1/4 마일 · H 패턴 수동 변속 · 반응 시간·ET·트랩 속도', track: () => 'dragway' },
  gt: { name: 'GT 레이스', desc: '8대 · 2~3랩 · 트랙 리밋 페널티', track: (s) => s.circuit },
  sprint: { name: '시티 스프린트', desc: '밤의 도시 · 교차로·고가도로·지하차도 · 결승선 먼저', track: () => 'city' },
  drift: { name: '주차타워 드리프트', desc: '나선 램프 다층 코스 · 각도·속도·라인·연결 점수', track: () => 'garage' },
};

export function createRace(kind: EventKind, g: Game, s: Settings, base: VehicleSpec): Race | null {
  if (kind === 'drag') return new DragRace(g, { opponent: base, level: s.aiLevel, launchControl: s.launchControl });
  // circuit fields: same class, minus spool-axle dragsters (a solid rear axle plows through every
  // hairpin — a straight-line car), unless it is the player's own
  const circuitField = () => VEHICLES.filter((v) => v.category === base.category && v.drive.rear?.type !== 'spool');
  if (kind === 'gt') {
    const same = circuitField();
    return new CircuitRace(g, { laps: s.laps, level: s.aiLevel, field: [...same.filter((v) => v.id !== base.id), base] });
  }
  if (kind === 'sprint') {
    const street = circuitField();
    return new CircuitRace(g, { laps: 1, cars: 6, level: s.aiLevel, field: [...street.filter((v) => v.id !== base.id), base] });
  }
  if (kind === 'drift') return new DriftRace(g);
  return null;
}
