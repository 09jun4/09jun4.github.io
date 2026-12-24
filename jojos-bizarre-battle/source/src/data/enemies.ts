import { BodySpec, FighterDef } from '../types';
import { h, mv } from './moves';

/*
 * 일반 적·엘리트. 원형(archetype)별 동작 세트를 공유하고, 챕터마다 외형·능력치만 달라요.
 */
const SETS = {
  brawler: {
    combo: [
      mv('잽', 'ready:0 jab_R:.4 ready:1', 0.45, [h(0.16, 0.26, 1.7, 0.8, 2, 0.3)]),
      mv('훅', 'ready:0 hook_L:.45 ready:1', 0.5, [h(0.2, 0.3, 1.8, 0.9, 3, 0.35, { arc: 140 })]),
    ],
    heavy: mv('강타', 'ready:0 wind_R:.45 straight_R:.65 ready:1', 0.8, [h(0.45, 0.55, 2.0, 1.6, 6, 0.5, { heavy: true })], { sfx: 'heavy' }),
  },
  rusher: {
    combo: [
      mv('할퀴기', 'ready:0 clawPrep_R:.3 claw_R:.55 ready:1', 0.42, [h(0.15, 0.25, 1.9, 0.8, 2, 0.3, { arc: 150 })], { sfx: 'whoosh' }),
      mv('돌진', 'ready:0 lunge:.4 lunge:.65 ready:1', 0.55, [h(0.2, 0.38, 2.0, 1.1, 5, 0.4)], { step: 2.6, sfx: 'whoosh' }),
    ],
    heavy: mv('뛰어들기', 'ready:0 jumpUp:.35 diveKick:.6 land:.85 ready:1', 0.8, [h(0.45, 0.6, 2.0, 1.5, 6, 0.5, { heavy: true })], { step: 3.5, sfx: 'heavy' }),
  },
  ranged: {
    combo: [mv('사격', 'ready:0 aim_R:.3 aim_R:.8 ready:1', 0.6, [], { shot: { t: 0.25, kind: 'bullet' }, sfx: 'shot' })],
    heavy: mv('연사', 'ready:0 aim_R:.2 aim_R:.9 ready:1', 1.0, [], { shot: { t: 0.3, kind: 'bullet', count: 3, spread: 14 }, sfx: 'shot' }),
  },
  tank: {
    combo: [
      mv('내려치기', 'ready:0 hammerUp_R:.4 hammer_R:.6 ready:1', 0.75, [h(0.38, 0.5, 2.2, 1.3, 5, 0.45, { arc: 140, heavy: true })], { sfx: 'heavy' }),
      mv('밀쳐내기', 'ready:0 palms:.45 ready:1', 0.6, [h(0.22, 0.32, 2.0, 1.0, 8, 0.4)]),
    ],
    heavy: mv('땅울림', 'ready:0 slamPrep:.45 slam:.65 ready:1', 1.1, [h(0.6, 0.72, 3.2, 1.8, 6, 0.6, { arc: 360, up: 4, heavy: true })], { sfx: 'heavy' }),
  },
} as const;

type Arch = keyof typeof SETS;
const B = (height: number, bulk: number, wood: number, joint: number, accent: number, extras: BodySpec['extras'], shoulder = 1.1): BodySpec =>
  ({ height, shoulder, bulk, head: 1, leg: 0.5, wood, joint, accent, extras });

function enemy(id: string, name: string, chapter: number, ai: Arch, body: BodySpec, hp: number, atk: number, speed: number, color: number, extra: Partial<FighterDef> = {}): FighterDef {
  const set = SETS[ai];
  return {
    id, name, title: '', kind: 'enemy', chapter, ai, body, hitColor: color,
    stats: { hp, atk, def: 1, speed }, voice: { pitch: 1, tone: 'wood' }, stance: ai === 'rusher' ? 'beast' : ai === 'ranged' ? 'gunslinger' : 'brawler',
    resource: { name: '-', color, max: 1, regen: 0, start: 0 },
    combo: [...set.combo], heavy: set.heavy, skills: [], ult: { id: 'none', name: '-', desc: '', cd: 0, cost: 0 },
    passives: [], costumes: [{ name: '기본', wood: body.wood, joint: body.joint, accent: body.accent }],
    dodge: { dist: 3, dur: 0.4, style: 'step' }, guard: 0.5, ...extra,
  };
}

export const ENEMIES: FighterDef[] = [
  enemy('ghoul', '장원의 굴', 1, 'rusher', B(1.75, 0.95, 0x9aa38a, 0x4a3a3a, 0x4a3a3a, ['spikes']), 360, 34, 4.4, 0x9aff6a, { undead: true }),
  enemy('ghoul_knight', '굴 기사', 1, 'tank', B(2.1, 1.35, 0x8a8f80, 0x3a2a2a, 0x5a1a1a, ['pads', 'horns', 'kneepads'], 1.3), 1100, 44, 3.8, 0x9aff6a, { undead: true, armor: 1 }),
  enemy('thrall', '기둥의 종', 2, 'rusher', B(1.8, 1.0, 0xc9b28a, 0x5a4a2a, 0xe9d8a6, ['belt']), 400, 36, 5.0, 0xfff0a0),
  enemy('acolyte', '기둥의 사도', 2, 'tank', B(2.05, 1.3, 0xb89a6a, 0x4a3a1a, 0xe9d8a6, ['horns', 'belt', 'pads'], 1.3), 1150, 46, 4.0, 0xfff0a0, { armor: 1 }),
  enemy('hired', '고용된 사용자', 3, 'ranged', B(1.82, 1.0, 0xc8a07a, 0x2a2a4a, 0x4a3a7a, ['visor', 'sash']), 380, 34, 4.6, 0xb08aff),
  enemy('duelist', '수호령 결투가', 3, 'brawler', B(1.95, 1.15, 0xb88a5a, 0x2a2a2a, 0x8a2a4a, ['pads', 'coat'], 1.2), 1100, 48, 4.8, 0xff6a8a, { armor: 1 }),
  enemy('delinquent', '골목 불량배', 4, 'brawler', B(1.8, 1.05, 0xc8a07a, 0x2a3050, 0x2a3050, ['collar', 'mohawk']), 400, 36, 4.8, 0x6ab0ff),
  enemy('bruiser', '거구의 불량배', 4, 'tank', B(2.1, 1.4, 0xb8906a, 0x2a2a2a, 0x2a3050, ['collar', 'pads'], 1.35), 1200, 46, 3.9, 0x6ab0ff, { armor: 1 }),
  enemy('gunman', '조직의 총잡이', 5, 'ranged', B(1.84, 1.0, 0xd0b090, 0x1a1a1a, 0x1a1a1a, ['hat', 'sash']), 380, 36, 4.6, 0xffd06a),
  enemy('enforcer', '조직의 해결사', 5, 'brawler', B(2.0, 1.2, 0xc0a080, 0x1a1a1a, 0x6a1a1a, ['coat', 'pads'], 1.25), 1150, 50, 4.8, 0xffd06a, { armor: 1 }),
  enemy('raptor', '비늘 짐승', 6, 'rusher', B(1.3, 1.0, 0x7a9a4a, 0x2a3a1a, 0xd8c070, ['jaw', 'tail']), 340, 34, 6.2, 0x8bff5a),
  enemy('outrider', '황야의 추격자', 6, 'ranged', B(1.85, 1.05, 0xd8b07a, 0x5a3a1a, 0x8a4a2a, ['hat', 'scarf']), 1000, 46, 5.2, 0xffb06a, { armor: 1 }),
];
