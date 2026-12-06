// Procedural canvas textures (no image assets to license or download).
import * as THREE from 'three';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!] as const;
}

function noise(ctx: CanvasRenderingContext2D, w: number, h: number, base: [number, number, number], amp: number, n: number, size = 1) {
  ctx.fillStyle = `rgb(${base.join(',')})`;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const v = (Math.random() - 0.5) * amp;
    ctx.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v) / 255})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, size, size);
  }
}

function tex(c: HTMLCanvasElement, repeat = true, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Asphalt with white edge lines; u across the road (0..1), v along (10 m per repeat). */
export function asphaltTexture(wet = false) {
  const [c, ctx] = canvas(512, 512);
  noise(ctx, 512, 512, wet ? [30, 32, 36] : [52, 53, 56], 70, 26000, 2);
  // darker racing line in the middle third
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  ctx.fillRect(170, 0, 172, 512);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.03 + Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 30 + Math.random() * 80, 4 + Math.random() * 30);
  }
  ctx.fillStyle = wet ? '#d9dde2' : '#eeeeea';
  ctx.fillRect(8, 0, 10, 512);
  ctx.fillRect(494, 0, 10, 512);
  return tex(c);
}

export function asphaltRough() {
  const [c, ctx] = canvas(256, 256);
  noise(ctx, 256, 256, [200, 200, 200], 120, 9000, 2);
  return tex(c, true, false);
}

export function kerbTexture() {
  const [c, ctx] = canvas(64, 256);
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#f2f2ee' : '#c8232c';
    ctx.fillRect(0, i * 64, 64, 64);
  }
  return tex(c);
}

export function grassTexture(base: [number, number, number] = [58, 92, 34]) {
  const [c, ctx] = canvas(512, 512);
  noise(ctx, 512, 512, base, 55, 40000, 2);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(${base[0] * 0.6 + Math.random() * 40},${base[1] * 0.7 + Math.random() * 40},${base[2] * 0.6},0.12)`;
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, 20 + Math.random() * 60, 0, Math.PI * 2);
    ctx.fill();
  }
  return tex(c);
}

export function gravelTexture() {
  const [c, ctx] = canvas(256, 256);
  noise(ctx, 256, 256, [170, 158, 132], 120, 20000, 2);
  return tex(c);
}

/** Pad markings: skidpad circle, slalom lane, brake box. Covers the whole pad (no repeat). */
export function padTexture(w: number, h: number, mark: (ctx: CanvasRenderingContext2D, sx: number, sz: number) => void) {
  const S = 4; // px per metre
  const [c, ctx] = canvas(Math.round(w * S), Math.round(h * S));
  noise(ctx, c.width, c.height, [88, 89, 92], 50, 120000, 2);
  ctx.strokeStyle = 'rgba(240,240,230,0.85)';
  ctx.fillStyle = 'rgba(240,240,230,0.85)';
  mark(ctx, S, S);
  const t = tex(c, false);
  return t;
}

export function boardTexture(label: string) {
  const [c, ctx] = canvas(256, 256);
  ctx.fillStyle = '#f4f4f0';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = '#111';
  ctx.font = 'bold 120px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 136);
  return tex(c, false);
}

export function stripeTexture() {
  const [c, ctx] = canvas(256, 32);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 ? '#111' : '#f2f2f2';
    ctx.fillRect(i * 16, 0, 16, 16);
    ctx.fillStyle = i % 2 ? '#f2f2f2' : '#111';
    ctx.fillRect(i * 16, 16, 16, 16);
  }
  return tex(c, false);
}

/** Plain concrete (garage decks, city pavements); lines: painted parking bays. */
export function concreteTexture(lines = false) {
  const [c, ctx] = canvas(512, 512);
  noise(ctx, 512, 512, [128, 128, 124], 50, 30000, 2);
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(0,0,0,${0.02 + Math.random() * 0.05})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, 10 + Math.random() * 50, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(0,0,0,.18)';
  ctx.strokeRect(0, 0, 512, 512); // slab joints
  if (lines) {
    ctx.fillStyle = 'rgba(240,240,230,.75)';
    for (let x = 0; x < 512; x += 128) ctx.fillRect(x, 0, 6, 220);
  }
  return tex(c);
}

/** Building facade: rows of windows; the emissive map lights some of them at night. */
export function facadeTexture(emissive = false) {
  const [c, ctx] = canvas(256, 512);
  ctx.fillStyle = emissive ? '#000' : '#6d7178';
  ctx.fillRect(0, 0, 256, 512);
  for (let y = 12; y < 512; y += 32) for (let x = 10; x < 256; x += 31) {
    const lit = Math.random() < 0.42;
    ctx.fillStyle = emissive ? (lit ? `rgba(255,${200 + Math.random() * 40},${130 + Math.random() * 60},1)` : '#000') : '#2a3340';
    ctx.fillRect(x, y, 20, 18);
  }
  return tex(c);
}

/** Start/finish lights tower face or simple sign. */
export function signTexture(label: string, bg = '#16181d', fg = '#f2f2f2') {
  const [c, ctx] = canvas(512, 128);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = fg;
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 256, 68);
  return tex(c, false);
}

/** Red/white chevron barrier panel (helix and hairpin walls); u along the wall, one panel per repeat. */
export function chevronTexture() {
  const [c, ctx] = canvas(256, 128);
  ctx.fillStyle = '#e9e6df';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#c4202a';
  for (const x0 of [20, 140]) {
    ctx.beginPath();
    ctx.moveTo(x0, 12); ctx.lineTo(x0 + 44, 12); ctx.lineTo(x0 + 92, 64); ctx.lineTo(x0 + 44, 116); ctx.lineTo(x0, 116); ctx.lineTo(x0 + 48, 64);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(40,30,20,.12)';
  for (let i = 0; i < 400; i++) ctx.fillRect(Math.random() * 256, Math.random() * 128, 2, 2); // grime
  return tex(c);
}

/** Yellow/black hazard stripes (column guards). */
export function hazardTexture() {
  const [c, ctx] = canvas(128, 128);
  ctx.fillStyle = '#e8b81c';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#17171a';
  for (let k = -128; k < 256; k += 48) { ctx.beginPath(); ctx.moveTo(k, 128); ctx.lineTo(k + 24, 128); ctx.lineTo(k + 152, 0); ctx.lineTo(k + 128, 0); ctx.closePath(); ctx.fill(); }
  return tex(c);
}

/** Chain-link fence (alpha-tested), one 1 m cell grid per 0.5 repeat. */
export function fenceTexture() {
  const [c, ctx] = canvas(128, 128);
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(170,176,182,1)';
  ctx.lineWidth = 3;
  for (let k = -128; k <= 256; k += 16) {
    ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + 128, 128); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(k, 128); ctx.lineTo(k + 128, 0); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(90,94,100,1)';
  ctx.fillRect(0, 0, 128, 6); // top rail
  return tex(c);
}

/** Square parking sign: white P on blue. */
export function parkingSignTexture() {
  const [c, ctx] = canvas(256, 256);
  ctx.fillStyle = '#1f4f9a';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#e8eef8';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 228, 228);
  ctx.fillStyle = '#f4f6fa';
  ctx.font = 'bold 190px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('P', 128, 140);
  return tex(c, false);
}
