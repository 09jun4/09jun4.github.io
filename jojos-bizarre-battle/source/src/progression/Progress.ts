import { SaveData, charProgress } from '../core/Save';
import { FighterDef } from '../types';

/** 레벨 상한 없음. 필요 경험치는 완만하게 늘어나요. */
export const expToNext = (lv: number) => Math.round(80 * Math.pow(lv, 1.35) + 40);

export interface LevelResult { from: number; to: number; exp: number; unlocked: string[] }

export function grantExp(save: SaveData, def: FighterDef, exp: number): LevelResult {
  const p = charProgress(save, def.id);
  const from = p.lv;
  p.exp += exp;
  while (p.exp >= expToNext(p.lv)) { p.exp -= expToNext(p.lv); p.lv++; }
  const unlocked = def.passives.filter((x) => x.lv > from && x.lv <= p.lv).map((x) => x.name);
  return { from, to: p.lv, exp, unlocked };
}

export interface BattleStats { time: number; dealt: number; taken: number; maxCombo: number; kills: number; parries: number; dodges: number; won: boolean; bosses: number }

/** 평가 등급과 획득 경험치 */
export function grade(s: BattleStats): { rank: string; exp: number } {
  if (!s.won) return { rank: 'D', exp: Math.round(20 + s.kills * 10) };
  let score = 50;
  score += Math.min(25, s.maxCombo * 0.8);
  score += Math.min(15, s.parries * 4 + s.dodges * 0.5);
  score -= Math.min(30, (s.taken / Math.max(1, s.dealt)) * 60);
  score += s.time < 90 ? 10 : s.time < 180 ? 5 : 0;
  const rank = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 60 ? 'B' : 'C';
  const mul = { S: 1.6, A: 1.3, B: 1.1, C: 1 }[rank]!;
  return { rank, exp: Math.round((60 + s.kills * 18 + s.bosses * 120) * mul) };
}
