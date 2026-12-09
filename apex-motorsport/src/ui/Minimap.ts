// Minimap: the whole course north-up, the player as an arrow and the other cars as dots.
import type { VehiclePhysics } from '../physics/VehiclePhysics';

const SIZE = 150, PAD = 12;

export class Minimap {
  readonly el = document.createElement('canvas');
  private bg = document.createElement('canvas');
  private dpr = Math.min(2, globalThis.devicePixelRatio || 1);
  private map: (x: number, z: number) => [number, number];

  constructor(parent: HTMLElement, path: { x: number; z: number }[], closed: boolean) {
    const d = this.dpr;
    for (const c of [this.el, this.bg]) c.width = c.height = SIZE * d;
    this.el.className = 'minimap';
    this.el.setAttribute('aria-hidden', 'true');
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const p of path) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    const k = (SIZE - 2 * PAD) / Math.max(x1 - x0, z1 - z0, 1), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    // seen from above, x is to the right and z points down the screen
    this.map = (x, z) => [(SIZE / 2 + (x - cx) * k) * d, (SIZE / 2 + (z - cz) * k) * d];
    const g = this.bg.getContext('2d')!;
    const line = (w: number, c: string) => {
      g.beginPath();
      path.forEach((p, i) => (i ? g.lineTo(...this.map(p.x, p.z)) : g.moveTo(...this.map(p.x, p.z))));
      if (closed) g.closePath();
      g.lineWidth = w * d; g.strokeStyle = c; g.lineJoin = g.lineCap = 'round'; g.stroke();
    };
    line(7, 'rgba(0,0,0,.55)');
    line(3.5, 'rgba(235,238,245,.9)');
    const [sx, sy] = this.map(path[0].x, path[0].z);
    g.fillStyle = '#fff'; g.fillRect(sx - 3 * d, sy - 3 * d, 6 * d, 6 * d);
    parent.append(this.el);
  }

  update(player: VehiclePhysics, others: VehiclePhysics[]) {
    const g = this.el.getContext('2d')!, d = this.dpr;
    g.clearRect(0, 0, this.el.width, this.el.height);
    g.drawImage(this.bg, 0, 0);
    g.fillStyle = '#ff5a5a';
    for (const o of others) { const [x, y] = this.map(o.pos.x, o.pos.z); g.beginPath(); g.arc(x, y, 3.5 * d, 0, 7); g.fill(); }
    const [x, y] = this.map(player.pos.x, player.pos.z), fx = Math.sin(player.yaw), fy = Math.cos(player.yaw), s = 7 * d;
    g.beginPath(); // arrow along the heading
    g.moveTo(x + fx * s, y + fy * s);
    g.lineTo(x - fx * s * 0.7 + fy * s * 0.6, y - fy * s * 0.7 - fx * s * 0.6);
    g.lineTo(x - fx * s * 0.7 - fy * s * 0.6, y - fy * s * 0.7 + fx * s * 0.6);
    g.closePath();
    g.fillStyle = '#c4b5fd'; g.strokeStyle = '#1b1430'; g.lineWidth = 1.5 * d; g.fill(); g.stroke();
  }
}
