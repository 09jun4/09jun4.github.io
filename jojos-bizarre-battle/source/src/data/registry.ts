import { FighterDef } from '../types';
import { HEROES } from './heroes';
import { BOSSES } from './bosses';
import { ENEMIES } from './enemies';
import { STAGES } from './stages';

/** 모든 캐릭터 데이터 조회(새 캐릭터는 각 데이터 파일 배열에 추가하면 자동 등록) */
const ALL = new Map<string, FighterDef>([...HEROES, ...BOSSES, ...ENEMIES].map((d) => [d.id, d]));
export const findDef = (id: string) => ALL.get(id);
export { HEROES, BOSSES, ENEMIES, STAGES };
