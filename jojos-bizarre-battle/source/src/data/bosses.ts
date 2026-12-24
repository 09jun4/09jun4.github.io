import { FighterDef, MoveDef } from '../types';
import { h, mv, rush } from './moves';

const noPassives: FighterDef['passives'] = [];
const one = (wood: number, joint: number, accent: number) => [{ name: '기본', wood, joint, accent }];
const ult = { id: 'none', name: '-', desc: '', cd: 0, cost: 0 };

/*
 * 보스 6명(오리지널). skills 의 id 는 ai/BossAI.ts 의 고유 기믹이에요.
 */
export const BOSSES: FighterDef[] = [
  {
    id: 'vallis', name: '발리스 백작', title: '피의 장원의 주인', kind: 'boss', chapter: 1, undead: true, ai: 'boss', phases: [0.5], armor: 1,
    stats: { hp: 4200, atk: 56, def: 1.1, speed: 5.2 },
    body: { height: 2.0, shoulder: 1.22, bulk: 1.1, head: 0.95, leg: 0.52, wood: 0xe8e0d0, joint: 0x7a0f1f, accent: 0x7a0f1f, extras: ['cape', 'collar', 'spikes'] },
    hitColor: 0xff2a4a, voice: { pitch: 0.75, tone: 'organic' }, stance: 'regal',
    resource: { name: '피', color: 0xff2a4a, max: 100, regen: 5, start: 50 },
    combo: [
      mv('할퀴기', 'ready:0 clawPrep_R:.3 claw_R:.55 ready:1', 0.5, [h(0.2, 0.3, 2.2, 0.9, 3, 0.35, { arc: 150 })], { sfx: 'whoosh' }),
      mv('역할퀴기', 'ready:0 clawPrep_L:.3 claw_L:.55 ready:1', 0.5, [h(0.2, 0.3, 2.2, 0.9, 3, 0.35, { arc: 150 })], { sfx: 'whoosh' }),
      mv('흡혈 돌진', 'ready:0 lunge:.4 lunge:.7 ready:1', 0.7, [h(0.25, 0.45, 2.4, 1.4, 6, 0.5)], { step: 3, sfx: 'heavy' }),
    ],
    heavy: mv('얼음 손아귀', 'ready:0 wind_R:.45 palm_R:.65 palm_R:.8 ready:1', 0.9, [h(0.5, 0.62, 2.2, 1.8, 3, 0.6)], { sfx: 'heavy' }),
    skills: [
      { id: 'eye_beam', name: '체액 광선', desc: '눈에서 고압 광선을 쏴요(빠른 직선, 큰 피해).', cd: 7, cost: 0 },
      { id: 'freeze_touch', name: '동결의 손', desc: '닿은 상대를 얼려 3초 동안 느리게 하고 지속 피해.', cd: 8, cost: 0 },
      { id: 'blood_drain', name: '흡혈', desc: '2페이즈: 공격 적중 시 피해의 30% 회복.', cd: 0, cost: 0 },
      { id: 'night_dash', name: '밤의 연참', desc: '2페이즈: 사라졌다 나타나며 세 번 베어요.', cd: 12, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xe8e0d0, 0x7a0f1f, 0x7a0f1f),
    dodge: { dist: 4, dur: 0.35, style: 'blink' }, guard: 0.6,
  },
  {
    id: 'ahzar', name: '고대의 아자르', title: '진화하는 기둥의 전사', kind: 'boss', chapter: 2, ai: 'boss', phases: [0.6, 0.25], armor: 2,
    stats: { hp: 5000, atk: 60, def: 1.25, speed: 5.0 },
    body: { height: 2.2, shoulder: 1.4, bulk: 1.4, head: 0.9, leg: 0.5, wood: 0xc9a27a, joint: 0x6b4a2a, accent: 0xe9d8a6, extras: ['horns', 'belt', 'kneepads', 'pads'] },
    hitColor: 0xfff0a0, voice: { pitch: 0.65, tone: 'organic' }, stance: 'brawler',
    resource: { name: '빛', color: 0xfff0a0, max: 100, regen: 5, start: 50 },
    combo: [
      mv('빛의 칼날', 'ready:0 chopPrep_R:.3 chop_R:.55 ready:1', 0.55, [h(0.22, 0.32, 3.0, 1.0, 4, 0.4, { arc: 170 })], { sfx: 'whoosh' }),
      mv('역칼날', 'ready:0 chopPrep_L:.3 chop_L:.55 ready:1', 0.55, [h(0.22, 0.32, 3.0, 1.0, 4, 0.4, { arc: 170 })], { sfx: 'whoosh' }),
      mv('어깨 돌격', 'ready:0 lunge:.4 lunge:.7 ready:1', 0.7, [h(0.25, 0.45, 2.2, 1.5, 9, 0.6, { heavy: true })], { step: 3.5, sfx: 'heavy' }),
    ],
    heavy: mv('내려찍기', 'ready:0 slamPrep:.45 slam:.65 slam:.8 ready:1', 1.0, [h(0.55, 0.66, 3.4, 2.2, 7, 0.7, { arc: 360, heavy: true, up: 4 })], { sfx: 'heavy' }),
    skills: [
      { id: 'wind_blades', name: '바람 칼날', desc: '부채꼴로 바람 칼날 5개를 날려요.', cd: 6, cost: 0 },
      { id: 'adapt', name: '적응', desc: '같은 기술에 연속으로 맞으면 그 기술 피해를 15%씩(최대 60%) 덜 받아요.', cd: 0, cost: 0 },
      { id: 'evolve_dive', name: '궁극 진화: 급강하', desc: '3페이즈: 날개를 펴고 높이 날아올라 목표 지점을 내리꽂아요.', cd: 8, cost: 0 },
      { id: 'flash', name: '섬광', desc: '3페이즈: 온몸에서 빛을 터뜨려 주변을 밀어내요.', cd: 10, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xc9a27a, 0x6b4a2a, 0xe9d8a6),
    dodge: { dist: 3.5, dur: 0.4, style: 'step' }, guard: 0.7,
  },
  {
    id: 'malvane', name: '말베인 경', title: '검은 자오선의 지배자', kind: 'boss', chapter: 3, ai: 'boss', phases: [0.6, 0.3], armor: 1,
    stats: { hp: 5200, atk: 62, def: 1.2, speed: 5.4 },
    body: { height: 1.95, shoulder: 1.2, bulk: 1.12, head: 0.95, leg: 0.53, wood: 0xf0d8a8, joint: 0x8a6d1f, accent: 0x2a1f3d, extras: ['collar', 'sash', 'pads'] },
    stand: { name: '블랙 메리디언', color: 0xff3355, opacity: 0.55, glow: 0.8, body: { height: 2.2, shoulder: 1.45, bulk: 1.25, head: 0.9, leg: 0.52, wood: 0xff3355, joint: 0x1a1a1a, accent: 0x8a1030, extras: ['horns', 'wings', 'pads', 'gauntlet'] } },
    hitColor: 0xff3355, voice: { pitch: 0.8, tone: 'metal' }, stance: 'regal',
    resource: { name: '자오선', color: 0xff3355, max: 100, regen: 5, start: 50 },
    combo: [
      mv('자오선 잽', 'ready:0 jab_R:.35 ready:1', 0.36, [h(0.1, 0.2, 2.3, 0.9, 2, 0.3)], { by: 'stand' }),
      mv('자오선 훅', 'ready:0 hook_L:.4 ready:1', 0.4, [h(0.12, 0.22, 2.3, 1.0, 3, 0.35, { arc: 150 })], { by: 'stand' }),
      rush('자오선 러시', 1.0, 0.3),
    ],
    heavy: mv('지배자의 발차기', 'ready:0 kickPrep_R:.35 kick_R:.6 ready:1', 0.7, [h(0.3, 0.42, 2.0, 2.0, 10, 0.6, { heavy: true })], { sfx: 'heavy', step: 1 }),
    skills: [
      { id: 'knife_fan', name: '나이프 부채', desc: '나이프 7자루를 부채꼴로 던져요.', cd: 5, cost: 0 },
      { id: 'meridian_stop', name: '자오선 정지', desc: '시간을 멈추고(1페이즈 2초 → 3페이즈 4초) 나이프를 둘러싸듯 던져 둔 뒤 시간을 되돌려요.', cd: 16, cost: 0 },
      { id: 'pillar_drop', name: '석주 낙하', desc: '2페이즈부터: 하늘에서 석주를 떨어뜨려요(그림자를 보고 피하기).', cd: 12, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xf0d8a8, 0x8a6d1f, 0x2a1f3d),
    dodge: { dist: 4, dur: 0.35, style: 'blink' }, guard: 0.7,
  },
  {
    id: 'keene', name: '킨 사토', title: '조용한 불씨', kind: 'boss', chapter: 4, ai: 'boss', phases: [0.5], armor: 1,
    stats: { hp: 4600, atk: 58, def: 1.1, speed: 5.2 },
    body: { height: 1.84, shoulder: 1.08, bulk: 1.0, head: 1.0, leg: 0.52, wood: 0xe2c9a6, joint: 0x5f6b73, accent: 0x5f6b73, extras: ['collar', 'belt'] },
    stand: { name: '콰이엇 엠버', color: 0xff8a3d, opacity: 0.55, glow: 0.8, body: { height: 2.0, shoulder: 1.2, bulk: 1.05, head: 1.05, leg: 0.53, wood: 0xff8a3d, joint: 0x2a2a2a, accent: 0xffd0a0, extras: ['visor', 'fins', 'pads'] } },
    hitColor: 0xff8a3d, voice: { pitch: 1.0, tone: 'glass' }, stance: 'elegant',
    resource: { name: '불씨', color: 0xff8a3d, max: 100, regen: 5, start: 50 },
    combo: [
      mv('엠버 잽', 'ready:0 jab_R:.35 ready:1', 0.36, [h(0.1, 0.2, 2.2, 0.9, 2, 0.3)], { by: 'stand' }),
      mv('엠버 킥', 'ready:0 kickPrep_R:.3 kick_R:.55 ready:1', 0.5, [h(0.18, 0.28, 2.2, 1.1, 5, 0.4)], { by: 'stand' }),
    ],
    heavy: mv('점화 손바닥', 'ready:0 wind_R:.4 palm_R:.6 palm_R:.8 ready:1', 0.8, [h(0.42, 0.54, 2.2, 1.2, 2, 0.4)], { by: 'stand', sfx: 'heavy' }),
    skills: [
      { id: 'touch_bomb', name: '접촉 폭탄', desc: '손이 닿은 상대에 폭탄 표식을 붙여요. 2초 뒤 폭발(회피 중이면 피해 절반).', cd: 6, cost: 0 },
      { id: 'seeker_tank', name: '불씨 정령', desc: '가장 가까운 대상을 쫓아가 닿으면 폭발하는 불씨 정령을 보내요. 공격하면 꺼뜨릴 수 있어요.', cd: 10, cost: 0 },
      { id: 'prop_mine', name: '사물 지뢰', desc: '근처 오브젝트를 폭탄으로 바꿔요. 다가가거나 때리면 터져요.', cd: 12, cost: 0 },
      { id: 'bubble_bombs', name: '떠도는 재', desc: '2페이즈: 천천히 다가오는 흐릿한 재 덩어리 4개를 띄워요. 닿으면 폭발.', cd: 11, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xe2c9a6, 0x5f6b73, 0x5f6b73),
    dodge: { dist: 3.8, dur: 0.38, style: 'step' }, guard: 0.7,
  },
  {
    id: 'fantasma', name: '일 판타스마', title: '지워진 왕관', kind: 'boss', chapter: 5, ai: 'boss', phases: [0.5], armor: 1,
    stats: { hp: 5000, atk: 66, def: 1.15, speed: 5.5 },
    body: { height: 1.92, shoulder: 1.18, bulk: 1.08, head: 0.98, leg: 0.52, wood: 0xd9b99b, joint: 0x3a2a4a, accent: 0x3a2a4a, extras: ['cape', 'spikes'] },
    stand: { name: '이레이즈드 크라운', color: 0x9b30ff, opacity: 0.55, glow: 0.85, body: { height: 2.15, shoulder: 1.35, bulk: 1.2, head: 0.95, leg: 0.52, wood: 0x9b30ff, joint: 0xffe27a, accent: 0x4a0f8a, extras: ['halo', 'horns', 'pads', 'gauntlet'] } },
    hitColor: 0xc060ff, voice: { pitch: 0.85, tone: 'bell' }, stance: 'regal',
    resource: { name: '왕관', color: 0x9b30ff, max: 100, regen: 5, start: 50 },
    combo: [
      mv('크라운 수도', 'ready:0 chopPrep_R:.3 chop_R:.55 ready:1', 0.42, [h(0.14, 0.24, 2.4, 1.1, 3, 0.35, { arc: 150 })], { by: 'stand' }),
      mv('크라운 관수', 'ready:0 wind_R:.35 straight_R:.55 ready:1', 0.55, [h(0.22, 0.32, 2.6, 1.5, 7, 0.5, { heavy: true })], { by: 'stand', sfx: 'heavy' }),
    ],
    heavy: mv('왕관의 일격', 'ready:0 wind_R:.45 straight_R:.62 straight_R:.8 ready:1', 0.8, [h(0.46, 0.56, 2.7, 2.8, 12, 0.8, { heavy: true, stop: 0.15 })], { by: 'stand', sfx: 'heavy' }),
    skills: [
      { id: 'time_erase', name: '위상 이탈', desc: '2.5초 동안 세계에서 위상을 벗어나요. 그동안 보스에게 공격이 닿지 않고, 보스는 플레이어 뒤로 이동해 강타를 준비해요.', cd: 14, cost: 0 },
      { id: 'premonition', name: '선견', desc: '공격 동작 중이 아닐 때 받는 공격을 35%(2페이즈 50%) 확률로 미리 보고 옆으로 피해요.', cd: 0, cost: 0 },
      { id: 'erase_chop', name: '위상 연격', desc: '2페이즈: 순간이동하며 수도를 세 번 휘둘러요.', cd: 9, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xd9b99b, 0x3a2a4a, 0x3a2a4a),
    dodge: { dist: 4, dur: 0.3, style: 'blink' }, guard: 0.7,
  },
  {
    id: 'silas', name: '사일러스 크로우', title: '원시의 기수', kind: 'boss', chapter: 6, ai: 'boss', phases: [0.6, 0.3], armor: 1,
    stats: { hp: 5400, atk: 64, def: 1.15, speed: 6.0 },
    body: { height: 1.86, shoulder: 1.1, bulk: 1.02, head: 1.0, leg: 0.52, wood: 0xd8b07a, joint: 0x2a4a2a, accent: 0x2a4a2a, extras: ['visor', 'belt', 'kneepads'] },
    stand: { name: '프라이멀 라이더', color: 0x6fdc4a, opacity: 0.5, glow: 0.7, body: { height: 1.6, shoulder: 1.1, bulk: 1.3, head: 1.3, leg: 0.48, wood: 0x6fdc4a, joint: 0xffe066, accent: 0x2a6b2a, extras: ['jaw', 'tail', 'spikes'] } },
    hitColor: 0x8bff5a, voice: { pitch: 1.05, tone: 'organic' }, stance: 'boxer',
    resource: { name: '본능', color: 0x8bff5a, max: 100, regen: 5, start: 50 },
    combo: [
      mv('기수 잽', 'ready:0 jab_R:.35 ready:1', 0.32, [h(0.08, 0.16, 1.8, 0.9, 2, 0.3)]),
      mv('기수 킥', 'ready:0 kickPrep_R:.3 round_R:.55 ready:1', 0.48, [h(0.16, 0.28, 2.0, 1.1, 5, 0.4, { arc: 170 })]),
      mv('발톱 돌진', 'ready:0 lunge:.4 claw_R:.7 ready:1', 0.6, [h(0.22, 0.42, 2.3, 1.4, 6, 0.5)], { step: 3, sfx: 'whoosh' }),
    ],
    heavy: mv('꼬리 휩쓸기', 'ready:0 sweep_R:.45 sweep_R:.7 ready:1', 0.8, [h(0.35, 0.5, 3.0, 1.8, 6, 0.6, { arc: 360, up: 3 })], { sfx: 'heavy' }),
    skills: [
      { id: 'dino_form', name: '야수화', desc: '1페이즈 종료 시 비늘 덮인 야수 형태로 변해 속도·공격력이 올라요.', cd: 0, cost: 0 },
      { id: 'raptor_pack', name: '사냥 무리', desc: '작은 비늘 짐승 2마리를 불러요.', cd: 14, cost: 0 },
      { id: 'pounce', name: '덮치기', desc: '높이 도약해 목표를 덮쳐요.', cd: 7, cost: 0 },
    ],
    ult, passives: noPassives, costumes: one(0xd8b07a, 0x2a4a2a, 0x2a4a2a),
    dodge: { dist: 4.5, dur: 0.35, style: 'roll' }, guard: 0.6,
  },
];

/** 사일러스 야수 형태 몸체(페이즈 전환 시 모델 교체) */
export const SILAS_BEAST = { height: 2.0, shoulder: 1.15, bulk: 1.35, head: 1.35, leg: 0.48, wood: 0x6f9a4a, joint: 0x2a3a1a, accent: 0xd8c070, extras: ['jaw', 'tail', 'spikes', 'kneepads'] as const };
export const BEAST_MOVES: MoveDef[] = [
  mv('물어뜯기', 'stance_beast:0 lunge:.4 lunge:.6 stance_beast:1', 0.45, [h(0.15, 0.3, 2.4, 1.3, 4, 0.4)], { step: 2.5, sfx: 'whoosh' }),
  mv('발톱 연격', 'stance_beast:0 clawPrep_R:.25 claw_R:.45 clawPrep_L:.6 claw_L:.8 stance_beast:1', 0.6, [h(0.15, 0.25, 2.2, 0.9, 2, 0.3, { arc: 150 }), h(0.4, 0.5, 2.2, 1.0, 4, 0.35, { arc: 150 })], { sfx: 'whoosh' }),
];
