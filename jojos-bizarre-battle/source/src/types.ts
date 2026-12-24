// 게임 전체가 함께 쓰는 데이터 형태. 캐릭터·보스·적·스테이지는 모두 이 형태의 데이터로만 추가해요.

export const BONES = [
  'hips', 'spine', 'chest', 'neck', 'head',
  'leftShoulder', 'rightShoulder', 'leftUpperArm', 'rightUpperArm', 'leftLowerArm', 'rightLowerArm', 'leftHand', 'rightHand',
  'leftUpperLeg', 'rightUpperLeg', 'leftLowerLeg', 'rightLowerLeg', 'leftFoot', 'rightFoot',
] as const;
export type BoneName = (typeof BONES)[number];
export type V3 = [number, number, number];
/** 각 본의 회전(도 단위). root = [엉덩이 높이 변화(m), 앞뒤 기울기(도), 몸통 비틀기(도)] */
export type Pose = Partial<Record<BoneName | 'root', V3>>;

export type Accessory =
  | 'scarf' | 'cape' | 'coat' | 'sash' | 'hat' | 'crest' | 'horns' | 'visor' | 'pads' | 'belt' | 'gauntlet'
  | 'mohawk' | 'topknot' | 'collar' | 'wings' | 'tail' | 'jaw' | 'spikes' | 'halo' | 'fins' | 'kneepads';

export interface BodySpec {
  height: number;    // 키(m)
  shoulder: number;  // 어깨 너비 배율
  bulk: number;      // 굵기 배율
  head: number;      // 머리 크기 배율
  leg: number;       // 다리 길이 비율(0.45~0.55)
  wood: number;      // 몸 나무색
  joint: number;     // 관절 구슬색
  accent: number;    // 장식 천 색
  extras: Accessory[];
}

export interface StandSpec {
  name: string;
  body: BodySpec;
  color: number;      // 고유 발광색
  opacity: number;    // 0.3~0.8
  glow: number;       // 발광 세기
  /** 터스크처럼 단계별로 외형이 바뀌는 스탠드 */
  acts?: BodySpec[];
}

export interface HitDef {
  t0: number; t1: number;     // 판정이 켜지는 시간(초, 동작 시작 기준)
  range: number; arc: number; // 거리(m), 부채꼴 각도(도)
  offset?: number;            // 앞쪽으로 판정 중심을 옮기는 거리
  dmg: number;                // 공격력 배율
  kb: number; up?: number;    // 넉백, 띄우기
  stun: number;               // 경직(초)
  stop?: number;              // 히트스톱(초)
  every?: number;             // 다단히트 간격
  heavy?: boolean;            // 강한 타격 연출
  unblockable?: boolean;
}

export interface MoveDef {
  name: string;
  keys: { t: number; pose: string }[]; // 0~1 정규화 시간의 키포즈(이름은 Poses.ts)
  dur: number;
  by?: 'self' | 'stand';
  hits?: HitDef[];
  step?: number;           // 앞으로 내딛는 거리
  cancel?: number;         // 이 시간 이후 다음 콤보 입력 가능(정규화)
  sfx?: 'light' | 'heavy' | 'shot' | 'whoosh' | 'rush';
  shot?: { t: number; kind: string; count?: number; spread?: number }; // 투사체 발사
  air?: boolean;
}

export interface SkillDef {
  id: string;        // Abilities.ts 레지스트리 키
  name: string;
  desc: string;      // 실제 동작과 같은 설명
  cd: number;        // 쿨타임(초)
  cost: number;      // 고유 자원 소모
}

export interface PassiveDef { lv: number; name: string; desc: string; key: string; value: number }

export interface Costume { name: string; wood: number; joint: number; accent: number }

export interface ResourceDef { name: string; color: number; max: number; regen: number; start: number }

export interface FighterDef {
  id: string;
  name: string;
  title: string;
  kind: 'hero' | 'boss' | 'enemy';
  chapter: number;
  stats: { hp: number; atk: number; def: number; speed: number };
  body: BodySpec;
  stand?: StandSpec;
  ripple?: number;         // 스탠드 대신 쓰는 호흡 에너지 이펙트 색
  hitColor: number;
  voice: { pitch: number; tone: 'brass' | 'wood' | 'glass' | 'metal' | 'organic' | 'bell' };
  stance: 'boxer' | 'gentle' | 'cool' | 'brawler' | 'elegant' | 'gunslinger' | 'beast' | 'regal';
  resource: ResourceDef;
  combo: MoveDef[];
  heavy: MoveDef;
  launcher?: MoveDef;
  air?: MoveDef;
  skills: SkillDef[];
  ult: SkillDef;
  passives: PassiveDef[];
  costumes: Costume[];
  dodge: { dist: number; dur: number; style: 'step' | 'roll' | 'flip' | 'slide' | 'blink' };
  guard: number;            // 방어 시 피해 감소율
  undead?: boolean;         // 태양 호흡 추가 피해
  ai?: 'brawler' | 'ranged' | 'rusher' | 'tank' | 'boss';
  phases?: number[];        // 보스 페이즈 전환 체력 비율
  armor?: number;           // 슈퍼아머(경직 무시) 수치
}
