# Jojo's Bizarre Battle

플레이: https://09jun4.github.io/jojos-bizarre-battle/

목각 인형 스타일의 오리지널 캐릭터들이 반투명 **수호령**을 불러 싸우는 3D 액션 게임이에요.
(Three.js + Vite + TypeScript, 외부 이미지·모델 없이 전부 코드로 생성)

## 실행

```bash
cd source
npm install
npm run dev        # → http://localhost:5173/
```

- 같은 와이파이의 휴대폰에서는 터미널에 나오는 `Network:` 주소로 열면 돼요(`host: true`).
- 배포용 빌드: `source/`에서 `npm run build` → 한 단계 위(`index.html`, `build/`)에 바로 써져요
- 리그 미리보기(개발용): http://localhost:5173/rigtest.html?pose=stance_ren

## 모드
| 모드 | 내용 |
|---|---|
| 캠페인 | 6챕터(웨이브 + 보스), 클리어하면 다음 챕터 자동 진행 |
| 자유 대전 | 상대·인원(1~3)·난이도·아레나 선택, 영웅끼리 대전도 가능 |
| 보스 러시 | 보스 6연전, 체력·궁극기 이어짐, 사이마다 25% 회복 |
| 캐릭터 | 의상·기술·패시브 확인 / 도감·관계도 / 설정(품질·볼륨·초기화) |

## 조작
**PC** — WASD 이동 · 좌클릭/J 약 · 우클릭/K 강 · Space 회피 · Shift 방어 · Q 패링 · E 수호령 · 1~4 기술 · R 궁극기 · F 점프 · Tab 락온 · Esc 메뉴
(키 배치는 `src/core/Input.ts`의 `KEYMAP` 데이터)

**모바일(세로)** — 왼쪽 아무 곳 터치 = 이동 조이스틱, 오른쪽 드래그 = 카메라, 적 탭 = 락온, 방어 버튼 빠르게 탭 = 패링

## GLB 모델 교체
`source/public/assets/models/characters/<캐릭터id>.glb` 를 넣으면 자동으로 절차 생성 모델 대신 써요.
본 이름은 Mixamo(`mixamorig:Hips`…)·VRM·일반 이름(`hips, spine, chest, neck, head, leftUpperArm…`)을 자동으로 맞춰요(`src/characters/ModelLoader.ts`의 `ALIASES`).
GLB 안에 애니메이션 클립이 있으면 `idle/walk/run/attack…` 이름으로 재생하고, 없으면 절차 애니메이션을 본에 입혀요.

캐릭터 id: `edmund, leo, ren, daichi, luca, wyatt, vallis, ahzar, malvane, keene, fantasma, silas`

## 구조
```
source/src/core       Game 루프 · Input · Audio(Web Audio 합성) · Save(버전·손상 복구)
src/rendering  Renderer(블룸·만화 후처리) · Materials(툰·외곽선·수호령 셰이더) · Effects
src/characters Rig(스킨드 메시) · Poses · Animator · Stand · Fighter · ModelLoader
src/combat     World(판정·투사체·시간 정지) · Actions · Abilities(기술·궁극기)
src/ai         일반 적·보스 AI
src/data       heroes · bosses · enemies · stages · lore (데이터만 바꿔 밸런스 조정)
src/modes      Battle(웨이브·카메라·연출)
src/ui         HUD · Screens · Preview · style.css
```

## 단순화한 부분 (나중에 보강할 곳)
- 캐릭터는 절차 생성 목각 인형(고품질 GLB를 넣으면 교체됨)
- 배경 음악·보이스 없음(효과음만 합성) — `Audio.ts`의 `musicBus`
- 카메라 가림은 소품 원기둥 충돌만 검사, LOD 없음
- 저장은 브라우저(localStorage)만, 구글 로그인 없음
