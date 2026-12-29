# Shoot me if you can

나무벽 뒤에 숨은 상대를 한 발로 맞히는 1:1 턴제 저격 게임. PC와 휴대폰(가로·세로)에서 돼요.
주소: https://09jun4.github.io/shoot-me-if-you-can/

## 규칙
- 한 턴 10초. 숨는 쪽은 좌우로 움직이고 앉고, 쏘는 쪽은 한 발만 쏴요. 0초가 되면 저절로 나가요.
- 숨는 쪽에는 0.5초 전 조준점이 레이저로 보여요. 벽의 구멍은 끝까지 남고, 구멍 너머로 상대가 보일 수 있어요.
- 체력 100, 부위와 맞은 뼈·장기에 따라 피해가 달라요(`js/rules.js`). 다리를 다치면 느려지고 팔을 다치면 조준이 흔들려요. 급소는 고환 한 쪽에 30, 음경에 20의 피해를 더하고, 고환 두 쪽이 한 발에 터지면 즉사예요(정중앙 정면이나 옆모습을 노리면 돼요). 뼈 정중앙을 맞거나 같은 뼈를 두 번 맞으면 잘려요.

## 조작
| | PC | 휴대폰 |
|---|---|---|
| 숨기 | A / D 이동, S 누르는 동안 앉기, C 앉은 채로 있기 | ◀ ▶, 앉기 |
| 쏘기 | 마우스 조준, A / D 감도, 우클릭(또는 Q) 조준경, 클릭(또는 Space) 발사 | 끌어서 조준, 맨 위 막대로 감도, 조준경, 발사 |
| 킬캠 | F 빨리 감기 | 아래 가운데 "빨리 감기" 버튼 |

## 파일
| 파일 | 하는 일 |
|---|---|
| `js/main.js` | 화면, 턴 진행, 입력 |
| `js/rules.js` | 피해·부상 계산 (`node tests/rules.test.mjs`) |
| `js/body.js`, `js/anatomy.js` | 마네킹, 뼈·장기, 상처, 절단, 래그돌 |
| `js/cine.js`, `js/blast.js`, `js/fx.js` | 발사 연출, 킬캠, 뼈 파편, 터지는 장기, 피 |
| `js/range.js` | 사격장과 구멍 나는 벽 |
| `js/sfx.js`, `audio/` | 녹음된 효과음과 배경음악. 같은 이름의 mp3로 바꿔 넣으면 그대로 바뀌어요 |
| `js/ai.js` | AI 상대 |
| `js/net.js` | 친구 대전 (WebRTC, 막히면 데이터베이스로 우회) |
| `js/save.js` | 브라우저 저장 + 구글 계정 저장 |

## 서버
- 로그인·기록: 사이트 프로젝트(chiikawa-tobatsu)의 `smiyc_users/{uid}`. `firestore.rules` 를 콘솔에 게시해야 계정에 저장돼요. 게시 전에는 브라우저에 저장돼요.
- 친구 대전: Ragdoll Fighting Championship 의 Realtime Database(`codes`, `rooms`)를 같이 써요. 그 규칙을 바꾸면 이 게임도 영향을 받아요.
- 피해는 맞은 쪽 기기가 판정해요. 친구끼리 하는 게임이라 부정행위 방지는 없어요.

## 에셋 (따로 적은 것 빼고 모두 CC0)
- 마네킹: Quaternius, Universal Animation Library (OpenGameArt)
- 소총: Quaternius, Low Poly Guns Pack (OpenGameArt)
- 선인장·바위·통·울타리: Quaternius, Kenney
- Three.js r170 (MIT, `vendor/LICENSE-three`)

### 소리 (OpenGameArt 에서 받아 자르고 섞음)
| 파일 | 원본 |
|---|---|
| `shot`, `bolt` | 모신나강 소총 녹음: Vincent Sevedge, [Gunshot Sounds](https://opengameart.org/content/gunshot-sounds), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) (편집함). `shot` 의 저음: NenadSimic, Muffled Distant Explosion |
| `bone1~4` | Zane Little Music, Fleshy Bone Break SFX · Deep Bone Crack SFX |
| `flesh1~3`, `burst1~2` | Eldritch Grim, Ripping Into Meat · EZduzziteh, Squish Sounds · Independent.nu, Wooden Squish Splatter |
| `wood1~3` | Independent.nu, 35 Wooden Cracks/Hits/Destructions |
| `step1~6` | Fantozzi, Footsteps (Sand) |
| `fall`, `dirt` | rubberduck, 75 CC0 breaking/falling/hit SFX · Fantozzi |
| `heart` · `fly` · `scope`, `tick` | Independent.nu · artisticdude, Swishes · LFA, Equipment Clicks III |
| `wind` · `sting` | Bashar3A, Mild wind background noise · Juhani Junkala, Post Apocalyptic Wastelands |
| `music` | isaiah658, Unsolved Investigation |
| `bell` | 녹음이 아니라 직접 합성한 종소리 |
