// A race running inside a Game session. It is a Steppable (it reads and adjusts car
// inputs before the physics step and judges positions after it) and draws its own HUD.
import type { Steppable } from '../physics/PhysicsWorld';
import type { Game } from '../core/Game';

export interface ResultRow { name: string; cells: string[]; me?: boolean }
export interface RaceResult {
  title: string; // e.g. '우승' / '2위'
  sub: string;
  head: string[]; // column headings of rows
  rows: ResultRow[];
  stats: [string, string][]; // the player's numbers
  notes: string[]; // coaching: what to improve
  record?: { key: string; value: number; high?: boolean }; // best-of entry for this car
  place?: number; // finishing place (circuit, drag); drift scores are placed by the career goals
  score?: number; // drift points
}

export abstract class Race implements Steppable {
  result: RaceResult | null = null;
  readonly panel = document.createElement('div');
  constructor(public g: Game) {
    this.panel.className = 'race-panel';
    g.hud.root.append(this.panel);
    g.hud.race = true;
  }
  prePhysics(_dt: number) {}
  postPhysics(_dt: number) {}
  frame(_dt: number) {}
  showGuide(_on: boolean) {} // driving line (races that have one)
  dispose() {}
}

export const fmtT = (t: number) => {
  if (!(t > 0) || !isFinite(t)) return '—';
  const m = Math.floor(t / 60), s = t - m * 60;
  return m ? `${m}:${s < 10 ? '0' : ''}${s.toFixed(3)}` : s.toFixed(3);
};

/** Five red lights then all out (GT / sprint starts). Returns seconds until green; < 0 after. */
export class StartLights {
  readonly el = document.createElement('div');
  private shown = -1;
  private t0: number;
  constructor(parent: HTMLElement, public t = 4.2) {
    this.t0 = t;
    this.el.className = 'lights';
    this.el.innerHTML = '<i></i><i></i><i></i><i></i><i></i>';
    parent.append(this.el);
  }
  /** returns true on the step the lights go out */
  step(dt: number) {
    if (this.t <= -1) return false;
    const was = this.t;
    this.t -= dt;
    const lit = this.t > 0 ? Math.min(5, Math.floor((this.t0 - this.t) / 0.7) + 1) : 0;
    if (lit !== this.shown) {
      this.shown = lit;
      this.el.querySelectorAll('i').forEach((e, k) => e.classList.toggle('on', k < lit));
      if (!lit) setTimeout(() => this.el.remove(), 1200);
    }
    return was > 0 && this.t <= 0;
  }
}
