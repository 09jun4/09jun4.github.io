/**
 * 자동 저장(localStorage). 버전 관리 + 손상 복구.
 * 저장본이 깨졌거나 형식이 달라도 기본값으로 채워서 게임이 항상 실행되게 해요.
 */
import type { Quality } from '../rendering/Renderer';

export const SAVE_VERSION = 2;
const KEY = 'jbb-save';

export interface CharProgress { lv: number; exp: number; costume: number }
export interface SaveData {
  version: number;
  chars: Record<string, CharProgress>;
  campaign: { cleared: number };           // 깬 챕터 수(0~6)
  bossesCleared: string[];
  bossRushBest: number;                    // 최고 기록(초), 0 = 없음
  stats: { battles: number; maxCombo: number };
  settings: { quality: Quality; sfx: number; joystickX: number; joystickY: number; showHints: boolean };
}

export const defaults = (): SaveData => ({
  version: SAVE_VERSION,
  chars: {},
  campaign: { cleared: 0 },
  bossesCleared: [],
  bossRushBest: 0,
  stats: { battles: 0, maxCombo: 0 },
  settings: { quality: matchMedia('(pointer:coarse)').matches ? 'high' : 'ultra', sfx: 0.7, joystickX: 0.22, joystickY: 0.78, showHints: true },
});

const num = (v: unknown, d: number, min = -Infinity, max = Infinity) => (typeof v === 'number' && isFinite(v) ? Math.min(max, Math.max(min, v)) : d);

/** 알 수 없는 입력을 안전한 SaveData 로 정리(필드별 검증) */
export function sanitize(raw: unknown): SaveData {
  const d = defaults();
  if (!raw || typeof raw !== 'object') return d;
  const r = raw as Record<string, any>;
  // v1 → v2: v1 은 settings.volume 을 썼어요.
  if (r.version === 1 && r.settings && typeof r.settings.volume === 'number') r.settings.sfx = r.settings.volume;
  if (r.chars && typeof r.chars === 'object') {
    for (const [id, c] of Object.entries(r.chars as Record<string, any>)) {
      if (!/^[a-z0-9_-]{1,32}$/.test(id) || !c) continue;
      d.chars[id] = { lv: Math.floor(num(c.lv, 1, 1, 9999)), exp: num(c.exp, 0, 0), costume: Math.floor(num(c.costume, 0, 0, 9)) };
    }
  }
  d.campaign.cleared = Math.floor(num(r.campaign?.cleared, 0, 0, 6));
  if (Array.isArray(r.bossesCleared)) d.bossesCleared = r.bossesCleared.filter((x: unknown) => typeof x === 'string').slice(0, 20);
  d.bossRushBest = num(r.bossRushBest, 0, 0);
  d.stats.battles = Math.floor(num(r.stats?.battles, 0, 0));
  d.stats.maxCombo = Math.floor(num(r.stats?.maxCombo, 0, 0));
  const s = r.settings ?? {};
  if (['low', 'medium', 'high', 'ultra'].includes(s.quality)) d.settings.quality = s.quality;
  d.settings.sfx = num(s.sfx, d.settings.sfx, 0, 1);
  d.settings.joystickX = num(s.joystickX, d.settings.joystickX, 0.05, 0.6);
  d.settings.joystickY = num(s.joystickY, d.settings.joystickY, 0.4, 0.95);
  if (typeof s.showHints === 'boolean') d.settings.showHints = s.showHints;
  return d;
}

export function load(): SaveData {
  try {
    const txt = localStorage.getItem(KEY);
    if (!txt) return defaults();
    return sanitize(JSON.parse(txt));
  } catch (e) {
    // 손상된 저장본은 지우지 않고 백업해 둔 뒤 기본값으로 시작해요.
    try { localStorage.setItem(KEY + '-corrupt-' + Date.now(), localStorage.getItem(KEY) ?? ''); } catch { /* 저장 공간 부족 */ }
    console.warn('저장 데이터 손상 → 기본값으로 복구', e);
    return defaults();
  }
}

export function save(d: SaveData): boolean {
  try { localStorage.setItem(KEY, JSON.stringify({ ...d, version: SAVE_VERSION })); return true; }
  catch (e) { console.warn('자동 저장 실패(저장 공간 부족 또는 비공개 모드)', e); return false; }
}

export function charProgress(d: SaveData, id: string): CharProgress {
  return (d.chars[id] ??= { lv: 1, exp: 0, costume: 0 });
}

export function reset(): SaveData { const d = defaults(); save(d); return d; }
