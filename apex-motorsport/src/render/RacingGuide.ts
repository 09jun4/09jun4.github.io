// Driving line on the road (like the braking lines in racing games): a chevron ribbon along
// the racing line, drawn from just behind the car to ~300 m ahead. Each point is coloured by
// the player's speed against what this car can carry there (the AI's speed profile, which
// already includes the braking before each corner): at or under it green, 10% over yellow,
// 20% over red, blended smoothly in between — so a braking zone turns red where you must
// brake, and back to green once you have slowed enough.
import * as THREE from 'three';
import type { RacingLine } from '../ai/RacingLine';
import type { Sample } from '../tracks/TrackBuilder';

const W = 1.5, LIFT = 0.04, BEHIND = 3, AHEAD = 150; // m wide, m above the road, samples (~2 m each)
const GREEN = [0.18, 0.9, 0.42], YELLOW = [1, 0.82, 0.2], RED = [1, 0.2, 0.16];

function chevrons() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const x = c.getContext('2d')!;
  x.fillStyle = 'rgba(255,255,255,0.22)';
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#fff';
  x.beginPath(); // ^ pointing up the texture (= forward along the line)
  x.moveTo(6, 52); x.lineTo(32, 14); x.lineTo(58, 52); x.lineTo(44, 52); x.lineTo(32, 34); x.lineTo(20, 52);
  x.fill();
  const t = new THREE.CanvasTexture(c);
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export class RacingGuide {
  readonly mesh: THREE.Mesh;
  private col: THREE.BufferAttribute;
  private lit: number[] = []; // samples coloured last frame (cleared next frame)

  constructor(private line: RacingLine, path: Sample[], private vmax: Float64Array) {
    const { pts } = line, n = pts.length;
    const pos = new Float32Array(n * 6), uv = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const p = pts[i], h = (W / 2) * Math.tan(path[i].bank);
      pos.set([p.x + p.nx * W / 2, p.y + LIFT + h, p.z + p.nz * W / 2, p.x - p.nx * W / 2, p.y + LIFT - h, p.z - p.nz * W / 2], i * 6);
      uv.set([0, p.s / 2.5, 1, p.s / 2.5], i * 4); // one chevron per 2.5 m
    }
    const idx: number[] = [];
    // ponytail: a loop leaves the 2 m seam open (uv jumps there); a duplicated seam vertex would close it
    for (let a = 0; a < (n - 1) * 2; a += 2) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.col = new THREE.BufferAttribute(new Float32Array(n * 8), 4); // rgba, alpha 0 = hidden
    this.col.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('color', this.col);
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
      map: chevrons(), vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, toneMapped: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }

  /** i: the car's nearest line sample, v: its speed (m/s) */
  update(i: number, v: number) {
    const n = this.line.pts.length, a = this.col.array as Float32Array;
    for (const j of this.lit) a[j * 8 + 3] = a[j * 8 + 7] = 0;
    this.lit.length = 0;
    for (let k = -BEHIND; k <= AHEAD; k++) {
      const j = this.line.closed ? (i + k + n) % n : i + k;
      if (j < 0 || j >= n) continue;
      const t = Math.max(0, Math.min(1, (v / Math.max(1, this.vmax[j]) - 1) / 0.2)); // 0 = fine, 1 = 20% too fast
      const [p, q, f] = t < 0.5 ? [GREEN, YELLOW, t * 2] : [YELLOW, RED, t * 2 - 1];
      const alpha = 0.85 * Math.min(1, (k + BEHIND) / 4, (AHEAD - k) / 30); // fade in under the car, out far ahead
      for (let e = 0; e < 2; e++) a.set([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f, alpha], j * 8 + e * 4);
      this.lit.push(j);
    }
    this.col.needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    const m = this.mesh.material as THREE.MeshBasicMaterial;
    m.map?.dispose();
    m.dispose();
  }
}
