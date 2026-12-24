import * as THREE from 'three';
import { Renderer } from '../rendering/Renderer';
import { Input } from './Input';
import { audio } from './Audio';
import * as Save from './Save';
import { HUD } from '../ui/HUD';
import { Preview } from '../ui/Preview';
import { Screens } from '../ui/Screens';
import { Battle, BattleConfig, BattleResult } from '../modes/Battle';
import { HEROES, BOSSES, STAGES, findDef } from '../data/registry';
import { grade, grantExp, LevelResult } from '../progression/Progress';
import { FighterDef } from '../types';

/**
 * 게임 루프 + 화면 전환 + 모드 흐름(캠페인·자유 전투·보스 러시).
 */
export type Mode = 'campaign' | 'free' | 'rush' | 'view';

export class Game {
  renderer: Renderer;
  input: Input;
  save = Save.load();
  hud: HUD;
  preview: Preview;
  screens: Screens;
  battle: Battle | null = null;
  fxLayer: HTMLElement;
  private last = performance.now();
  private idleScene = new THREE.Scene();
  private idleCam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  scene: 'menu' | 'preview' | 'battle' = 'menu';
  // 보스 러시 진행
  rush: { hero: FighterDef; costume: number; i: number; carry: { hpRatio: number; ult: number; res: number }; total: BattleResult[] } | null = null;
  free: { hero: FighterDef; costume: number; opp: string; count: number; diff: number; stage: string } | null = null;

  constructor(canvas: HTMLCanvasElement, public ui: HTMLElement) {
    this.fxLayer = document.createElement('div'); this.fxLayer.className = 'fx-layer'; ui.appendChild(this.fxLayer);
    this.input = new Input(canvas);
    this.renderer = new Renderer(canvas, this.idleScene, this.idleCam);
    this.renderer.setQuality(this.save.settings.quality);
    audio.setVolume(this.save.settings.sfx);
    this.hud = new HUD(ui, this.input);
    this.hud.onPause = () => this.pause();
    this.preview = new Preview(this.fxLayer);
    this.screens = new Screens(this);
    this.idleScene.background = new THREE.Color(0x111111);
    addEventListener('pointerdown', () => audio.unlock(), { once: false });
    addEventListener('keydown', () => audio.unlock());
    addEventListener('keydown', (e) => { if (e.code === 'Escape' && this.battle) { e.preventDefault(); this.pause(); } });
    this.screens.title();
    requestAnimationFrame(this.loop);
  }

  persist() { Save.save(this.save); }

  private loop = (now: number) => {
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    requestAnimationFrame(this.loop); // 먼저 예약: 한 프레임 오류로 게임 전체가 멈추지 않게
    this.input.poll();
    if (this.scene === 'battle' && this.battle) {
      this.battle.update(dt);
    }
    if (this.scene === 'battle' && this.battle) { // update 중 전투가 끝나 battle 이 비었을 수 있어요
      const w = this.battle.world;
      const c = this.renderer.comic.uniforms;
      c.uStop.value += ((w.stop ? 1 : 0) - c.uStop.value) * Math.min(1, dt * 10);
      c.uRipple.value = w.ripple;
      c.uErase.value += ((w.erase ? 1 : 0) - c.uErase.value) * Math.min(1, dt * 6);
    } else {
      if (this.scene === 'preview') this.preview.update(dt);
      this.input.endFrame();
      const c = this.renderer.comic.uniforms;
      c.uStop.value = 0; c.uRipple.value = -1; c.uErase.value = 0;
    }
    this.renderer.render(now / 1000);
  };

  showPreview(def: FighterDef, costume: number) {
    const lv = Save.charProgress(this.save, def.id).lv;
    this.preview.show(def, costume, lv);
    this.renderer.setScene(this.preview.scene, this.preview.camera);
    this.scene = 'preview';
  }
  showIdle() { this.renderer.setScene(this.idleScene, this.idleCam); this.scene = 'menu'; }

  // ── 전투 시작/종료 ──
  startBattle(cfg: BattleConfig, after: (r: BattleResult) => void) {
    this.endBattle();
    this.screens.clear();
    this.input.clear();
    const b = new Battle(cfg, this.input, this.hud, this.fxLayer, (r) => after(r));
    this.battle = b;
    this.renderer.setScene(b.scene, b.camera);
    // 새 장면의 재질이 품질 설정(그림자 등)을 따르도록
    this.renderer.setQuality(this.save.settings.quality);
    b.fx.quality = { low: 0.4, medium: 0.7, high: 1, ultra: 1 }[this.save.settings.quality];
    this.scene = 'battle';
  }
  endBattle() {
    if (!this.battle) return;
    this.battle.dispose();
    this.battle = null;
    this.hud.clear();
    if (document.pointerLockElement) document.exitPointerLock();
  }
  pause() {
    const b = this.battle; if (!b || b.done) return;
    b.paused = !b.paused;
    if (document.pointerLockElement) document.exitPointerLock();
    if (b.paused) this.screens.pause(); else this.screens.clear();
  }
  retire() {
    const b = this.battle; if (!b) return;
    b.paused = false; b.done = true;
    b.onEnd(b.result(true));
  }

  /** 결과 처리: 경험치·레벨·저장 */
  settle(hero: FighterDef, r: BattleResult): { rank: string; lv: LevelResult } {
    const g = grade(r);
    const lv = grantExp(this.save, hero, r.retired ? 0 : g.exp);
    this.save.stats.battles++;
    this.save.stats.maxCombo = Math.max(this.save.stats.maxCombo, r.maxCombo);
    this.persist();
    return { rank: r.retired ? '-' : g.rank, lv };
  }

  // ── 캠페인 ──
  campaign(hero: FighterDef, costume: number, chapter: number) {
    const st = STAGES[chapter];
    const cfg: BattleConfig = {
      mode: 'campaign', stage: st, hero, heroLv: Save.charProgress(this.save, hero.id).lv, costume,
      waves: [...st.waves.map((w) => w.filter(([, n]) => n > 0).map(([id, count]) => ({ id, count }))), [{ id: st.boss, count: 1 }]],
      boss: st.boss, difficulty: 0.85 + chapter * 0.07,
    };
    this.startBattle(cfg, (r) => {
      const s = this.settle(hero, r);
      if (r.won) {
        this.save.campaign.cleared = Math.max(this.save.campaign.cleared, chapter + 1);
        if (!this.save.bossesCleared.includes(st.boss)) this.save.bossesCleared.push(st.boss);
        this.persist();
      }
      const next = r.won && chapter < STAGES.length - 1 ? () => this.campaign(hero, costume, chapter + 1) : null;
      this.endBattle(); this.showIdle();
      this.screens.result(hero, r, s, {
        title: r.won ? `${st.part} CLEAR` : 'RETIRE',
        next, nextLabel: '다음 챕터', autoNext: !!next,
        retry: () => this.campaign(hero, costume, chapter),
        back: () => this.screens.menu(),
        ending: r.won && chapter === STAGES.length - 1,
      });
    });
  }

  // ── 자유 전투 ──
  freeBattle() {
    const f = this.free!;
    const st = STAGES.find((s) => s.id === f.stage) ?? STAGES[0];
    const cfg: BattleConfig = {
      mode: 'free', stage: st, hero: f.hero, heroLv: Save.charProgress(this.save, f.hero.id).lv, costume: f.costume,
      waves: [[{ id: f.opp, count: Math.max(1, Math.min(3, f.count)) }]], difficulty: f.diff, label: `${findDef(f.opp)?.name} ×${f.count}`,
    };
    this.startBattle(cfg, (r) => {
      const s = this.settle(f.hero, r);
      this.endBattle(); this.showIdle();
      this.screens.result(f.hero, r, s, { title: r.won ? 'VICTORY' : 'DEFEAT', retry: () => this.freeBattle(), back: () => this.screens.freeSetup(f.hero, f.costume) });
    });
  }

  // ── 보스 러시 ──
  bossRushStart(hero: FighterDef, costume: number) {
    this.rush = { hero, costume, i: 0, carry: { hpRatio: 1, ult: 0, res: hero.resource.start }, total: [] };
    this.bossRushNext();
  }
  bossRushNext() {
    const R = this.rush!;
    const boss = BOSSES[R.i];
    const st = STAGES.find((s) => s.chapter === boss.chapter)!;
    const cfg: BattleConfig = {
      mode: 'rush', stage: st, hero: R.hero, heroLv: Save.charProgress(this.save, R.hero.id).lv, costume: R.costume,
      waves: [[{ id: boss.id, count: 1 }]], boss: boss.id, difficulty: 0.95 + R.i * 0.05, carry: R.carry, label: `BOSS ${R.i + 1} / ${BOSSES.length}`,
    };
    this.startBattle(cfg, (r) => {
      R.total.push(r);
      R.carry = { hpRatio: r.hpRatio, ult: r.ult, res: r.res };
      this.endBattle(); this.showIdle();
      if (r.won && R.i < BOSSES.length - 1) {
        R.i++;
        this.screens.rushPrep(R.hero, R.i, R.carry, () => { R.carry.hpRatio = Math.min(1, R.carry.hpRatio + 0.25); this.bossRushNext(); }, () => this.bossRushEnd());
      } else this.bossRushEnd();
    });
  }
  bossRushEnd() {
    const R = this.rush!;
    const sum = R.total.reduce((a, r) => ({ ...a, time: a.time + r.time, dealt: a.dealt + r.dealt, taken: a.taken + r.taken, maxCombo: Math.max(a.maxCombo, r.maxCombo), kills: a.kills + r.kills, parries: a.parries + r.parries, dodges: a.dodges + r.dodges, bosses: a.bosses + r.bosses }),
      { time: 0, dealt: 0, taken: 0, maxCombo: 0, kills: 0, parries: 0, dodges: 0, bosses: 0, won: false, hpRatio: 0, ult: 0, res: 0 } as BattleResult);
    sum.won = R.total.length === BOSSES.length && R.total.every((r) => r.won);
    if (sum.won && (!this.save.bossRushBest || sum.time < this.save.bossRushBest)) this.save.bossRushBest = Math.round(sum.time);
    const s = this.settle(R.hero, sum);
    this.screens.result(R.hero, sum, s, { title: sum.won ? 'BOSS RUSH CLEAR' : `BOSS RUSH ${sum.bosses} / ${BOSSES.length}`, retry: () => this.bossRushStart(R.hero, R.costume), back: () => this.screens.menu() });
    this.rush = null;
  }

  heroes() { return HEROES; }
}
