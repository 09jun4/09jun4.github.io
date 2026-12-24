import { HitDef, MoveDef } from '../types';

/** 키포즈 문자열 'a:0 b:.4 c:1' → 키 배열 */
export const k = (s: string) => s.trim().split(/\s+/).map((p) => { const [pose, t] = p.split(':'); return { pose, t: +t }; });

export const h = (t0: number, t1: number, range: number, dmg: number, kb: number, stun: number, o: Partial<HitDef> = {}): HitDef =>
  ({ t0, t1, range, arc: 110, dmg, kb, stun, stop: 0.05, ...o });

export const mv = (name: string, keys: string, dur: number, hits: HitDef[], o: Partial<MoveDef> = {}): MoveDef =>
  ({ name, keys: k(keys), dur, hits, cancel: 0.55, sfx: 'light', ...o });

/** 스탠드 연타(러시) — every 간격으로 여러 번 맞히는 다단히트 */
export const rush = (name: string, dur: number, dmg: number, o: Partial<MoveDef> = {}, hit: Partial<HitDef> = {}): MoveDef =>
  mv(name, 'rushA:0 rushB:.08 rushA:.16 rushB:.24 rushA:.32 rushB:.4 rushA:.48 rushB:.56 rushA:.64 rushB:.72 rushA:.8 straight_R:.92 straight_R:1', dur,
    [h(0.05, dur * 0.82, 2.2, dmg, 0.6, 0.25, { every: 0.07, stop: 0.02, ...hit }), h(dur * 0.86, dur * 0.95, 2.4, dmg * 5, 9, 0.6, { heavy: true, stop: 0.14 })],
    { by: 'stand', sfx: 'rush', cancel: 0.95, ...o });
