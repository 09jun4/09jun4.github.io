# APEX MOTORSPORT

브라우저에서 돌아가는 3D 자동차 시뮬레이터예요. 차의 움직임을 미리 만든 애니메이션으로 흉내 내지 않아요.
타이어·서스펜션·구동계·공기역학을 매 스텝 직접 계산해요.
주소: https://09jun4.github.io/apex-motorsport/

> 지금 상태: **Phase 1–2** (물리 코어 + 테스트 트랙, 차 3대). 튜닝 화면, AI, 레이스 모드, 커리어는 다음 Phase에서 만들어요.

## 개발 · 빌드

```bash
npm install
npm run dev        # http://localhost:5173/dev.html
npm test           # 물리 · 트랙 자동 테스트 (Node에서 Rapier 실행)
npm run build      # tsc 검사 → vite 빌드 → index.html + build/ 생성 (커밋 대상)
```

- `dev.html`이 개발용 진입점이에요. `npm run build`가 끝나면 `scripts/publish.mjs`가 `dist/dev.html`을 `index.html`로, `dist/build/`를 `build/`로 복사해요.
  GitHub Pages는 빌드 과정 없이 이 두 결과물만 서비스해요.
- 사용 기술: Three.js r187, Rapier 3D (compat, WASM 내장), Vite, TypeScript, Vitest.

## 조작

| 동작 | 키보드 | 터치 |
|---|---|---|
| 가속 / 브레이크 | W·↑ / S·↓ (정지 상태에서 S를 누르고 있으면 후진) | GAS / BRAKE 페달 (누르는 높이로 세기 조절) |
| 조향 | A·D / ←→ (속도에 따라 조향 보조) | 왼쪽 패드를 좌우로 드래그 |
| 핸드브레이크 | Space | HB |
| 기어 업 / 다운 | Shift·E / Ctrl·Q | ▲ / ▼ |
| 클러치 (자동 클러치를 끈 경우) | Z | — |
| 카메라 (3인칭 → 콕핏 → 후드 → 범퍼) | C | CAM |
| 옆 보기 | , / . | — |
| 일시정지 · 리셋 · 텔레메트리 | Esc·P / R / T | II |

## 폴더 구조

```
src/
  physics/   TireModel(마법 공식 + 복합 슬립) · Powertrain(엔진·터보·슈퍼차저·기어박스)
             Drivetrain(클러치·디퍼렌셜·브레이크 구속 풀이) · Aerodynamics · Assists(ABS/TCS/ESC)
             VehiclePhysics(서스펜션 레이캐스트, 힘 합성) · PhysicsWorld(Rapier, 노면 종류, 고정 스텝)
  vehicles/  types.ts(사양·세팅 타입) · data/*.ts(차별 수치) · index.ts
  tracks/    TrackBuilder(웨이포인트 → 아크 필렛 → 리본 메시) · TestTrack(테스트 시설)
  render/    Renderer(하늘·IBL·그림자) · TrackView · VehicleView(임시 모델 + GLB 교체) · CameraRig · Textures
  core/      Game(고정 스텝 루프, 보간, 랩·테스트 기록) · Input(키보드 + 터치 합치기)
  ui/        Menu · Hud(계기판, 경고, 텔레메트리) · Touch
  audio/     EngineAudio(실린더 수·점화 순서별 합성음, 터보, 타이어, 바람)
  save/      Save(localStorage, 게스트 → 계정 옮기기) · Cloud(Firebase 구글 로그인 + Firestore)
tests/       physics.test.ts · track.test.ts · harness.ts
```

## 물리 메모

- 좌표: 차 기준 +Z 앞, +Y 위, +X 왼쪽. 바퀴 순서 FL, FR, RL, RR.
- 고정 스텝 120Hz(설정에서 240Hz), 스텝마다 구동계 4회 서브스텝. 화면은 직전 두 물리 상태 사이를 보간해서 그려요.
- 타이어: 종·횡 슬립을 각각의 피크 값으로 정규화한 복합 슬립 ρ에 마법 공식(Pacejka)을 적용해요.
  하중 민감도, 공기압, 캠버, 이완 길이(relaxation length)를 반영하고, 저속에서는 감쇠 항으로 떨림을 막아요.
- 구동계: 엔진·축·디퍼렌셜·바퀴를 강체로 두고, 클러치·디퍼렌셜(오픈/LSD 프리로드+잠금률)·브레이크를 속도 구속으로 한 번에 풀어요.
- 보조 장치는 실제 힘에 작용해요: TCS는 점화 컷(PI 제어), ABS는 바퀴별 압력 해제·재가압, ESC는 목표 요레이트와 비교해 바깥 앞바퀴나 안쪽 뒷바퀴를 제동해요.
- 노면: 아스팔트 1.0 · 연석 0.9 · 젖은 노면 0.66 · 콘크리트 0.92 · 잔디 0.5 · 자갈 0.55 (마찰 배율, 구름 저항과 저항력도 다름).

## 자동 테스트 결과 (`npm test`, 20개 통과)

| 항목 | Corsa M8 (MR V8) | Hayate S2 (FR 터보) | Strix RS4 (AWD 터보) |
|---|---|---|---|
| 0→100 km/h (TCS 켬) | 4.3–4.4 s | 6.9 s | 5.6 s |
| 100→0 km/h 제동 (ABS) | 38.4 m (바퀴 잠김 40.0 m) | 45.7 m | 42.7 m |
| 스키드패드 횡가속도 | 1.06 g | 0.89 g | 0.91 g |
| 최고 속도 | 약 316 km/h | — | — |

그 밖에 공회전·주차 안정성, 하중 이동, RWD/AWD 휠스핀 차이, ESC 끄면 파워 오버스티어(β 39–51°)·켜면 6° 이내,
같은 입력이면 같은 결과(결정성), 120Hz와 240Hz 결과 차이 8% 이내, 젖은 노면 그립 < 마른 노면 0.8배,
윙 각도를 올리면 다운포스 증가·최고 속도 감소, 짧은 최종 감속비가 가속에 유리한지까지 확인해요.

## 차 모델 넣기 (GLB)

지금 차 모양은 옆모습 단면을 늘린 임시 모델이에요. `models/<차 id>.glb` 파일을 넣으면 그 모델이 자동으로 쓰여요.
물리는 모델을 읽지 않으니 모델을 바꿔도 주행 특성은 그대로예요.

- 차 id: `gt-mid-v8`, `street-fr-90s`, `drag-awd-sedan` (`src/vehicles/data/`)
- 방향: 앞 +Z, 위 +Y, 원점은 휠베이스 가운데의 지면, 단위 m
- 선택 노드: `wheel_FL`, `wheel_FR`, `wheel_RL`, `wheel_RR` (기본 바퀴 대신 돌아가요), `wing` (윙 각도 세팅으로 회전)
- 콕핏 시점에서는 모델을 그대로 보여 주니 실내가 있는 모델이 좋아요.

## 저장 · 로그인

- 로그인 전에는 브라우저(localStorage `apex:guest`)에 저장해요. 처음 구글 로그인하면 게스트 기록을 계정으로 옮기고 게스트 칸은 비워요.
  로그아웃하면 게스트 상태로 돌아가요.
- Firebase는 사이트 프로젝트(chiikawa-tobatsu)를 같이 써요. 설정 `js/firebase-config.js`, 규칙 `firestore.rules`
  (저장소 맨 위 `firestore.rules`의 사이트 규칙 안에도 같은 블록이 있어요). 문서: `apex_users/{uid}` `{ save, updatedAt }`, 본인만 읽고 써요.
- 규칙을 게시하기 전이면 계정 저장이 실패해도 브라우저 저장은 계속 돼요.
- 인스타그램·카카오톡 같은 앱 안 브라우저에서는 "다른 브라우저로 열기" 안내가 떠요.
- 관리자는 이메일 SHA-256 해시로만 판별해요 (이메일 주소는 파일에 쓰지 않아요).

## 개발 계획

| Phase | 내용 | 상태 |
|---|---|---|
| 1 | 차량 물리 코어 (타이어, 서스펜션, 엔진·터보, 기어박스, 디퍼렌셜, 공기역학, ABS/TCS/ESC), 자동 테스트 | 완료 |
| 2 | 테스트 트랙(서킷 + 스키드패드·슬라럼·제동 구역·젖은 구간), 렌더링, 카메라 4종, HUD·텔레메트리, 엔진 사운드, 키보드·터치, 저장·로그인, 차 3대 | 완료 |
| 3 | 튜닝 화면 (세팅이 물리에 바로 반영, 저장), 파츠·업그레이드, 다이노 그래프 | 예정 |
| 4 | 나머지 차 12대, H패턴 수동 변속, 드래그 레이스 모드 | 예정 |
| 5 | GT 트랙 5개, 트랙 리밋 페널티, 같은 물리를 쓰는 AI | 예정 |
| 6 | 시티 스프린트, 주차장 드리프트, 커리어·상금, 랭킹 | 예정 |
| 7 | 공간 음향, 최적화, 실제 차 모델(GLB) 교체 | 예정 |
