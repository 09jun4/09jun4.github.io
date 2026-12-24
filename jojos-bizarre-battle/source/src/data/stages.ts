/*
 * 스테이지(아레나) 데이터. 소품 종류별 모양은 stages/Stage.ts 가 만들어요.
 * d = 파괴 가능 여부. 캠페인 wave 는 [적 id, 수] 목록.
 */
export type PropType = 'pillar' | 'crate' | 'barrel' | 'statue' | 'lamp' | 'wall' | 'house' | 'tree' | 'cactus' | 'rock' | 'fence' | 'arch' | 'tank' | 'chimney' | 'car' | 'candle' | 'column' | 'bench' | 'cart' | 'obelisk';
export interface PropDef { type: PropType; x: number; z: number; r?: number; s?: number; d?: boolean }

export interface StageDef {
  id: string; name: string; chapter: number; part: string; subtitle: string;
  sky: [number, number]; fog: number; fogDensity: number; ground: number; groundLine: number;
  key: number; keyIntensity: number; fill: number; rim: number; ambient: number;
  radius: number;
  props: PropDef[];
  waves: [string, number][][];
  boss: string;
  intro: string; bossIntro: string; bossLine: string; outro: string;
}

const ring = (type: PropType, n: number, r: number, d = false, s = 1, off = 0): PropDef[] =>
  Array.from({ length: n }, (_, i) => { const a = off + (i / n) * Math.PI * 2; return { type, x: Math.cos(a) * r, z: Math.sin(a) * r, r: -a + Math.PI / 2, s, d }; });
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const scatter = (type: PropType, n: number, rmin: number, rmax: number, d = true, s = 1): PropDef[] =>
  Array.from({ length: n }, () => { const a = rnd() * Math.PI * 2, r = rmin + rnd() * (rmax - rmin); return { type, x: Math.cos(a) * r, z: Math.sin(a) * r, r: rnd() * 6, s: s * (0.85 + rnd() * 0.3), d }; });

export const STAGES: StageDef[] = [
  {
    id: 'manor', name: '진홍의 장원', chapter: 1, part: 'CHAPTER I', subtitle: '꺼진 등대',
    sky: [0x120a1e, 0x4a1a3a], fog: 0x2a1530, fogDensity: 0.022, ground: 0x3a3440, groundLine: 0x2a2430,
    key: 0xb8a0ff, keyIntensity: 2.0, fill: 0x502040, rim: 0xff6a8a, ambient: 0.55, radius: 22,
    props: [...ring('column', 10, 19), ...ring('statue', 4, 14, true, 1, 0.4), ...scatter('crate', 6, 6, 13), ...scatter('candle', 8, 4, 15, true, 1), { type: 'house', x: 0, z: -27, s: 2.2 }],
    waves: [[['ghoul', 3]], [['ghoul_knight', 1], ['ghoul', 2]]], boss: 'vallis',
    intro: '등대의 불이 꺼진 밤. 장원의 창마다 붉은 빛이 켜졌다.',
    bossIntro: '발리스 백작', bossLine: '등불은 꺼지기 위해 있는 것이다. 이 마을에 아침은 오지 않는다.',
    outro: '등대에 다시 불이 켜졌다. 그러나 모래시계의 조각은 아직 남아 있다.',
  },
  {
    id: 'temple', name: '가라앉은 신전', chapter: 2, part: 'CHAPTER II', subtitle: '깨어난 수호자',
    sky: [0x6a3a1a, 0xf0a860], fog: 0xd89a60, fogDensity: 0.018, ground: 0xb89a70, groundLine: 0x8a7050,
    key: 0xffd8a0, keyIntensity: 2.6, fill: 0x8a5030, rim: 0xffe0a0, ambient: 0.6, radius: 23,
    props: [...ring('pillar', 8, 17, true), ...ring('obelisk', 4, 21, false, 1.2, 0.3), ...scatter('rock', 6, 8, 15), ...scatter('barrel', 4, 5, 12), { type: 'arch', x: 0, z: -22, s: 1.6 }],
    waves: [[['thrall', 3]], [['acolyte', 1], ['thrall', 2]]], boss: 'ahzar',
    intro: '밀림 아래 가라앉은 신전. 탐사대의 횃불에 돌로 된 눈이 빛났다.',
    bossIntro: '고대의 아자르', bossLine: '침입자여. 네 싸움법은 이미 배웠다.',
    outro: '수호자는 다시 잠들었다. 탐사대는 조각 하나를 안고 밀림을 빠져나왔다.',
  },
  {
    id: 'rooftops', name: '시계탑 옥상', chapter: 3, part: 'CHAPTER III', subtitle: '멈춘 도시',
    sky: [0x050a20, 0x1a2a5a], fog: 0x101a3a, fogDensity: 0.02, ground: 0x4a4a55, groundLine: 0x33333d,
    key: 0x9ab8ff, keyIntensity: 2.1, fill: 0x1a2a5a, rim: 0xffd080, ambient: 0.5, radius: 21,
    props: [...ring('wall', 12, 21, false, 1), ...scatter('tank', 3, 9, 15), ...scatter('chimney', 5, 7, 16), ...scatter('crate', 5, 5, 12), ...scatter('lamp', 4, 10, 16)],
    waves: [[['hired', 2], ['duelist', 0]], [['duelist', 1], ['hired', 2]]], boss: 'malvane',
    intro: '도시의 시계가 하나둘 멈췄다. 마지막으로 움직이는 시계는 탑 꼭대기에 있다.',
    bossIntro: '말베인 경', bossLine: '시간은 상품이다. 그리고 이 도시의 시간은 전부 내 것이다.',
    outro: '도시의 시계들이 일제히 다시 울렸다.',
  },
  {
    id: 'town', name: '축제의 항구 거리', chapter: 4, part: 'CHAPTER IV', subtitle: '불꽃 전야',
    sky: [0x3a2a5a, 0xff9a7a], fog: 0xe08a8a, fogDensity: 0.016, ground: 0x6a6a6a, groundLine: 0x555555,
    key: 0xffc0a0, keyIntensity: 2.4, fill: 0x6a4a8a, rim: 0xffe0c0, ambient: 0.6, radius: 22,
    props: [...ring('house', 6, 26, false, 1.4), ...scatter('lamp', 6, 10, 18), ...scatter('tree', 5, 14, 19, true), ...scatter('car', 3, 8, 14), ...scatter('bench', 4, 5, 12), ...scatter('fence', 4, 15, 19)],
    waves: [[['delinquent', 3]], [['bruiser', 1], ['delinquent', 2]]], boss: 'keene',
    intro: '불꽃축제 전날 저녁. 거리 곳곳에 화약 냄새가 남아 있다.',
    bossIntro: '킨 사토', bossLine: '내일 밤, 이 항구는 역사상 가장 큰 불꽃이 된다.',
    outro: '축제는 예정대로 열렸다. 부서진 거리는 모두 고쳐져 있었다.',
  },
  {
    id: 'colosseum', name: '폐허의 야외극장', chapter: 5, part: 'CHAPTER V', subtitle: '도둑맞은 하루',
    sky: [0x5a7ab0, 0xffd890], fog: 0xe8c890, fogDensity: 0.014, ground: 0xc8b080, groundLine: 0xa08860,
    key: 0xfff0c0, keyIntensity: 2.8, fill: 0x8a7050, rim: 0xffe8b0, ambient: 0.65, radius: 22,
    props: [...ring('arch', 14, 24, false, 1.1), ...ring('column', 6, 16, true, 1, 0.2), ...scatter('rock', 5, 7, 14), ...scatter('statue', 2, 10, 14)],
    waves: [[['gunman', 2], ['enforcer', 0]], [['enforcer', 1], ['gunman', 2]]], boss: 'fantasma',
    intro: '버려진 야외극장. 사람들이 잃어버린 하루가 무대 위에서 상영되고 있다.',
    bossIntro: '일 판타스마', bossLine: '막이 오르면, 관객은 아무것도 기억하지 못하지.',
    outro: '훔친 하루들이 주인에게 돌아갔다. 극장에 꽃이 피었다.',
  },
  {
    id: 'trail', name: '운석 협곡', chapter: 6, part: 'CHAPTER VI', subtitle: '마지막 배달',
    sky: [0x4a90d0, 0xffd0a0], fog: 0xf0c090, fogDensity: 0.012, ground: 0xd09a60, groundLine: 0xb07a48,
    key: 0xfff4d8, keyIntensity: 3.0, fill: 0xa06040, rim: 0xfff0d0, ambient: 0.7, radius: 24,
    props: [...scatter('cactus', 8, 8, 20), ...scatter('rock', 8, 10, 22, false, 1.5), ...ring('fence', 10, 20, true), ...scatter('cart', 2, 6, 12), ...scatter('barrel', 4, 5, 14)],
    waves: [[['raptor', 3]], [['outrider', 1], ['raptor', 2]]], boss: 'silas',
    intro: '운석이 떨어진 붉은 협곡. 배달 가방 속 조각이 뜨겁게 떨린다.',
    bossIntro: '사일러스 크로우', bossLine: '그 조각을 내놓아라, 우편배달부. 여기가 네 종착역이다.',
    outro: '마지막 조각이 제자리를 찾았다. 등불의 혈통의 긴 여정이 끝났다.',
  },
];
