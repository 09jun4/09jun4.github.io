// Minimal vector helpers for the physics (no Three.js dependency here).
export interface V3 { x: number; y: number; z: number }
export interface Q4 { x: number; y: number; z: number; w: number }

export const v3 = (x = 0, y = 0, z = 0): V3 => ({ x, y, z });
export const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;

export function set(o: V3, x: number, y: number, z: number): V3 {
  o.x = x; o.y = y; o.z = z;
  return o;
}

export function cross(a: V3, b: V3, o: V3): V3 {
  return set(o, a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
}

export function normalize(a: V3): V3 {
  const l = Math.hypot(a.x, a.y, a.z) || 1;
  a.x /= l; a.y /= l; a.z /= l;
  return a;
}

/** o = q · v · q⁻¹ */
export function rotate(q: Q4, v: V3, o: V3): V3 {
  const { x, y, z } = v;
  const ix = q.w * x + q.y * z - q.z * y;
  const iy = q.w * y + q.z * x - q.x * z;
  const iz = q.w * z + q.x * y - q.y * x;
  const iw = -q.x * x - q.y * y - q.z * z;
  return set(o,
    ix * q.w + iw * -q.x + iy * -q.z - iz * -q.y,
    iy * q.w + iw * -q.y + iz * -q.x - ix * -q.z,
    iz * q.w + iw * -q.z + ix * -q.y - iy * -q.x);
}

export const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);
export const DEG = Math.PI / 180;
