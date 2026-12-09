// Visual side of a track: meshes from the shared TrackData plus its decor.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { left, type MeshPart } from '../tracks/TrackBuilder';
import type { TrackData, Theme } from '../tracks/Track';
import { asphaltRough, asphaltTexture, boardTexture, chevronTexture, concreteTexture, facadeTexture, fenceTexture, grassTexture, gravelTexture, hazardTexture, kerbTexture, padTexture, parkingSignTexture, stripeTexture } from './Textures';

function geometry(p: MeshPart) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p.positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(p.uvs, 2));
  g.setIndex(p.indices);
  g.computeVertexNormals();
  return g;
}

const GROUND: Record<Theme, [number, number, number]> = {
  facility: [58, 92, 34], forest: [52, 88, 32], alpine: [70, 96, 52], coast: [76, 104, 44],
  desert: [176, 146, 104], city: [70, 72, 74], garage: [90, 90, 88], strip: [104, 104, 70],
};

export class TrackView {
  readonly group = new THREE.Group();
  readonly cones: THREE.InstancedMesh;

  constructor(track: TrackData, coneCount: number) {
    const dec = track.decor, night = !!dec.night;
    const rough = asphaltRough();
    const ground = grassTexture(GROUND[dec.theme]);
    const conc = new THREE.MeshStandardMaterial({ map: concreteTexture(dec.theme === 'garage'), roughness: dec.theme === 'garage' ? 0.42 : 0.9, envMapIntensity: dec.theme === 'garage' ? 1.3 : 1 }); // garage: wet, reflective slab
    const mats: Record<string, THREE.Material> = {
      asphalt: new THREE.MeshStandardMaterial({ map: asphaltTexture(), roughnessMap: rough, roughness: night ? 0.7 : 0.92, metalness: 0 }),
      wet: new THREE.MeshStandardMaterial({ map: asphaltTexture(true), roughness: 0.18, metalness: 0.1, envMapIntensity: 1.4 }),
      kerb: new THREE.MeshStandardMaterial({ map: kerbTexture(), roughness: 0.6 }),
      grass: new THREE.MeshStandardMaterial({ map: ground, roughness: 1 }),
      sand: new THREE.MeshStandardMaterial({ map: grassTexture([196, 168, 120]), roughness: 1 }),
      gravel: new THREE.MeshStandardMaterial({ map: gravelTexture(), roughness: 1 }),
      concrete: conc,
    };
    mats.prep = new THREE.MeshStandardMaterial({ map: asphaltTexture(), roughnessMap: rough, roughness: 0.8, color: 0x8a8a8a }); // rubbered launch area
    if (track.kind === 'garage' || track.kind === 'street') for (const k of ['asphalt', 'concrete']) (mats[k] as THREE.MeshStandardMaterial).side = THREE.DoubleSide; // ramps are seen from below
    if (dec.pad) {
      const P = dec.pad, W = P.x1 - P.x0, H = P.z1 - P.z0;
      mats.pad = new THREE.MeshStandardMaterial({
        roughness: 0.85,
        map: padTexture(W, H, (ctx, sx) => {
          const X = (x: number) => (x - P.x0) * sx, Z = (z: number) => (z - P.z0) * sx;
          ctx.lineWidth = 0.25 * sx;
          ctx.beginPath(); ctx.arc(X(380), Z(-200), 40 * sx, 0, Math.PI * 2); ctx.stroke(); // skidpad
          ctx.beginPath(); ctx.arc(X(380), Z(-200), 36 * sx, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([3 * sx, 3 * sx]);
          ctx.strokeRect(X(195), Z(-102), 190 * sx, 14 * sx); // slalom lane
          ctx.setLineDash([]);
          ctx.strokeRect(X(185), Z(-265), 35 * sx, 18 * sx); // brake box
          ctx.font = `bold ${8 * sx}px system-ui`;
          ctx.fillText('SKIDPAD R40', X(345), Z(-140));
          ctx.fillText('SLALOM 18m', X(200), Z(-108));
          ctx.fillText('BRAKE', X(186), Z(-268));
        }),
      });
    }
    for (const p of track.parts) {
      const m = new THREE.Mesh(geometry(p), mats[p.surface] ?? mats.asphalt);
      m.receiveShadow = true;
      if (p.surface === 'pad') {
        // pad uvs are 0..1 over the slab; texture has z flipped relative to canvas rows
        m.geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
        (mats.pad as THREE.MeshStandardMaterial).map!.flipY = false;
      }
      this.group.add(m);
    }

    // Lines across the road (start / finish / grid boxes)
    const stripe = new THREE.MeshStandardMaterial({ map: stripeTexture(), roughness: 0.8 });
    const white = new THREE.MeshStandardMaterial({ color: 0xf0f0ea, roughness: 0.8 });
    const n = track.path.length, ds = track.length / (track.closed ? n : n - 1);
    for (const l of dec.lines ?? []) {
      const sp = track.path[Math.min(n - 1, Math.round(l.s / ds) % n)];
      const w = l.kind === 'grid' ? 3 : track.halfWidth * 2;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(w, l.kind === 'grid' ? 0.25 : 1.2).rotateX(-Math.PI / 2), l.kind === 'grid' ? white : stripe);
      const u = l.u ?? 0;
      line.position.set(sp.x + sp.dz * u, sp.y + u * Math.tan(sp.bank) + 0.012, sp.z - sp.dx * u);
      line.rotation.y = Math.atan2(sp.dx, sp.dz) + Math.PI / 2;
      line.receiveShadow = true;
      this.group.add(line);
    }

    // Walls
    const concrete = new THREE.MeshStandardMaterial({ color: night ? 0x8d8d88 : 0xbdbdb6, roughness: 0.9 });
    const tires = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.95 });
    const box = new THREE.BoxGeometry(1, 1, 1);
    // chevron panels: one material per wall length (rounded) so the arrows keep their shape
    const chev = chevronTexture(), chevMats = new Map<number, THREE.Material>();
    const chevron = (len: number) => {
      const k = Math.max(1, Math.round(len / 2.6));
      let m = chevMats.get(k);
      if (!m) { const t = chev.clone(); t.repeat.set(k, 1); t.needsUpdate = true; chevMats.set(k, (m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }))); }
      return m;
    };
    const fenceT = fenceTexture(), fenceMats = new Map<number, THREE.Material>();
    const fence = (len: number, h: number) => {
      const k = Math.max(1, Math.round(len * 2)) * 100 + Math.round(h * 4);
      let m = fenceMats.get(k);
      if (!m) { const t = fenceT.clone(); t.repeat.set(len / 2, h / 2); t.needsUpdate = true; fenceMats.set(k, (m = new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6 }))); }
      return m;
    };
    // edge walls with known ends: one fence material in metres (uv = distance along the path), so it runs on unbroken
    const fenceRun = new THREE.MeshStandardMaterial({ map: fenceT, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6 });
    fenceT.repeat.set(0.5, 0.5);
    const plane = new THREE.PlaneGeometry(1, 1);
    // walls and fences: one merged mesh per material (hundreds of segments → a handful of draw calls)
    const byMat = new Map<THREE.Material, THREE.BufferGeometry[]>();
    const add = (mat: THREE.Material, g: THREE.BufferGeometry) => { const list = byMat.get(mat) ?? []; list.push(g); byMat.set(mat, list); };
    const put = (mat: THREE.Material, g: THREE.BufferGeometry, pos: THREE.Vector3, yaw: number, scale: THREE.Vector3) =>
      add(mat, g.toNonIndexed().applyMatrix4(new THREE.Matrix4().compose(pos, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), scale)));
    // quads → a non-indexed geometry (flat normals); q = 4 corners [x, y, z, u, v] in order around the face
    const quads = (qs: number[][][], ctr?: number[]) => {
      const pos: number[] = [], uv: number[] = [];
      for (const q of qs) for (const k of (ctr && facesIn(q, ctr) ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3])) { pos.push(q[k][0], q[k][1], q[k][2]); uv.push(q[k][3], q[k][4]); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.computeVertexNormals();
      // corners that carry their own normal (wall sides: the path normal at that end) shade smoothly across joints
      const nrm = g.attributes.normal as THREE.BufferAttribute;
      let j = 0;
      for (const q of qs) for (const k of (ctr && facesIn(q, ctr) ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3])) { if (q[k].length > 5) nrm.setXYZ(j, q[k][5], q[k][6], q[k][7]); j++; }
      return g;
    };
    // true when the quad's winding faces the centre (it would be culled from outside)
    const facesIn = (q: number[][], c: number[]) => {
      const u = [0, 1, 2].map((i) => q[1][i] - q[0][i]), v = [0, 1, 2].map((i) => q[2][i] - q[0][i]);
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      return n.reduce((sum, x, i) => sum + x * (q[0][i] + q[2][i] - 2 * c[i]) / 2, 0) < 0;
    };
    // shared wall ends get no cap (a cap inside the joint shows as a hairline); open ends (gaps) do
    const endKey = (e: { x: number; z: number }) => `${Math.round(e.x * 10)},${Math.round(e.z * 10)}`, endUse = new Map<string, number>();
    for (const w of track.walls) for (const e of w.ends ?? []) endUse.set(endKey(e), (endUse.get(endKey(e)) ?? 0) + 1);
    for (const w of track.walls) {
      if (w.ends && w.kind !== 'chevron') {
        // the wall follows the path between its two ends, mitred along the path normal there, so neighbours meet without gaps or steps
        const [a, b] = w.ends, H = w.hy * 2, c = (e: typeof a, side: number, top: boolean) => [e.x + e.nx * w.hx * side, e.y + (top ? H : 0), e.z + e.nz * w.hx * side, e.s, 0];
        const sd = (e: typeof a, side: number, top: boolean) => [...c(e, side, top), e.nx * side, 0, e.nz * side];
        add(w.kind === 'tires' ? tires : concrete, quads([
          [sd(a, 1, false), sd(b, 1, false), sd(b, 1, true), sd(a, 1, true)], [sd(b, -1, false), sd(a, -1, false), sd(a, -1, true), sd(b, -1, true)],
          [c(a, 1, true), c(b, 1, true), c(b, -1, true), c(a, -1, true)],
          ...(endUse.get(endKey(a))! > 1 ? [] : [[c(a, -1, false), c(a, 1, false), c(a, 1, true), c(a, -1, true)]]),
          ...(endUse.get(endKey(b))! > 1 ? [] : [[c(b, 1, false), c(b, -1, false), c(b, -1, true), c(b, 1, true)]]),
        ], [(a.x + b.x) / 2, (a.y + b.y) / 2 + w.hy, (a.z + b.z) / 2]));
        if (w.fence) add(fenceRun, quads([[[a.x, a.y + H, a.z, a.s, 0], [b.x, b.y + H, b.z, b.s, 0], [b.x, b.y + H + w.fence, b.z, b.s, w.fence], [a.x, a.y + H + w.fence, a.z, a.s, w.fence]]]));
        continue;
      }
      put(w.kind === 'tires' ? tires : w.kind === 'chevron' ? chevron(w.hz * 2) : concrete, box, new THREE.Vector3(w.x, w.y, w.z), w.yaw, new THREE.Vector3(w.hx * 2, w.hy * 2, w.hz * 2));
      if (w.fence) put(fence(w.hz * 2, w.fence), plane, new THREE.Vector3(w.x, w.y + w.hy + w.fence / 2, w.z), w.yaw + Math.PI / 2, new THREE.Vector3(w.hz * 2, w.fence, 1));
    }
    for (const [mat, list] of byMat) {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = m.receiveShadow = !('alphaTest' in mat && (mat as THREE.MeshStandardMaterial).alphaTest > 0);
      this.group.add(m);
    }

    // Braking boards
    for (const b of track.boards) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 0.12), concrete);
      const y = track.heightAt(b.x, b.z);
      post.position.set(b.x, y + 1.1, b.z);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ map: boardTexture(b.label), roughness: 0.7 }));
      face.position.set(b.x + Math.sin(b.yaw) * 0.08, y + 2.3, b.z + Math.cos(b.yaw) * 0.08);
      face.rotation.y = b.yaw;
      post.castShadow = face.castShadow = true;
      this.group.add(post, face);
    }

    // Buildings / decks / stands
    const facade = facadeTexture(), glow = night ? facadeTexture(true) : null;
    const hazard = new THREE.MeshStandardMaterial({ map: hazardTexture(), roughness: 0.6 }), pSign = parkingSignTexture();
    // Plain and windowed boxes are merged into one mesh each (vertex colours, per-box UV repeat):
    // the city has hundreds and one draw call apiece was too slow on phones.
    const merged = { win: [] as THREE.BufferGeometry[], plain: [] as THREE.BufferGeometry[] };
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
    for (const b of dec.boxes ?? []) {
      if (b.hazard || b.sign || b.emissive) continue;
      const g = box.clone(), uv = g.attributes.uv, n = uv.count, c = new Float32Array(n * 3);
      if (b.windows) for (let i = 0; i < n; i++) {
        const f = Math.floor(i / 4), su = f < 2 ? b.d : b.w, sv = f === 2 || f === 3 ? b.d : b.h;
        uv.setXY(i, uv.getX(i) * Math.max(1, su / 12), uv.getY(i) * Math.max(1, sv / 24));
      }
      col.setHex(b.color);
      for (let i = 0; i < n; i++) col.toArray(c, i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(c, 3));
      g.applyMatrix4(m4.compose(new THREE.Vector3(b.x, b.y, b.z), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.yaw ?? 0), new THREE.Vector3(b.w, b.h, b.d)));
      (b.windows ? merged.win : merged.plain).push(g);
    }
    if (merged.win.length || merged.plain.length) {
      facade.wrapS = facade.wrapT = THREE.RepeatWrapping;
      if (glow) glow.wrapS = glow.wrapT = THREE.RepeatWrapping;
      const winMat = new THREE.MeshStandardMaterial({ map: facade, vertexColors: true, roughness: 0.8, emissiveMap: glow, emissive: glow ? 0xffffff : 0x000000, emissiveIntensity: glow ? 0.9 : 0 });
      const plainMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 });
      for (const [list, mat] of [[merged.win, winMat], [merged.plain, plainMat]] as const) {
        if (!list.length) continue;
        const m = new THREE.Mesh(mergeGeometries(list), mat);
        m.castShadow = !night;
        m.receiveShadow = true;
        this.group.add(m);
      }
    }
    for (const b of dec.boxes ?? []) {
      if (!(b.hazard || b.sign || b.emissive)) continue;
      const mat = b.windows
        ? new THREE.MeshStandardMaterial({ map: facade, color: b.color, roughness: 0.8, emissiveMap: glow, emissive: glow ? 0xffffff : 0x000000, emissiveIntensity: glow ? 0.9 : 0 })
        : new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.75, emissive: b.emissive ?? 0 });
      if (b.windows) { mat.map = facade.clone(); mat.map.repeat.set(Math.max(1, b.w / 12), Math.max(1, b.h / 24)); mat.map.needsUpdate = true; if (glow) { mat.emissiveMap = glow.clone(); mat.emissiveMap.repeat.copy(mat.map.repeat); mat.emissiveMap.needsUpdate = true; } }
      let faces: THREE.Material | THREE.Material[] = mat;
      if (b.hazard) faces = hazard;
      if (b.sign) { const sm = new THREE.MeshStandardMaterial({ map: pSign, roughness: 0.5, emissive: night ? 0x223355 : 0, emissiveMap: pSign, emissiveIntensity: night ? 1.4 : 0 }); faces = [sm, sm, mat, mat, sm, sm]; }
      const m = new THREE.Mesh(box, faces);
      m.scale.set(b.w, b.h, b.d);
      m.position.set(b.x, b.y, b.z);
      m.rotation.y = b.yaw ?? 0;
      m.castShadow = !night;
      m.receiveShadow = true;
      this.group.add(m);
    }

    // Street lamps: emissive heads (+ a few real lights would cost too much on phones)
    if (dec.lamps?.length) {
      const poleM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.12, 8, 6).translate(0, 4, 0), new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.6 }), dec.lamps.length);
      const headM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.18, 0.35), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd9a0, emissiveIntensity: night ? 3 : 0.3 }), dec.lamps.length);
      const pool = night ? new THREE.InstancedMesh(new THREE.CircleGeometry(7, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }), dec.lamps.length) : null;
      const m4 = new THREE.Matrix4();
      dec.lamps.forEach((l, i) => {
        poleM.setMatrixAt(i, m4.makeTranslation(l.x, l.y, l.z));
        headM.setMatrixAt(i, m4.makeTranslation(l.x, l.y + 8, l.z));
        pool?.setMatrixAt(i, m4.makeTranslation(l.x, l.y + 0.03, l.z));
      });
      this.group.add(poleM, headM);
      if (pool) this.group.add(pool);
    }

    // Trees: instanced, away from the road, the pad and buildings
    if (dec.trees) {
      const rng = mulberry(7);
      const trunks: THREE.Matrix4[] = [], crowns: THREE.Matrix4[] = [];
      const B = track.bounds, P = dec.pad;
      const desert = dec.theme === 'desert';
      for (let i = 0; i < dec.trees * 3 && crowns.length < dec.trees; i++) {
        const x = B.x0 + 60 + rng() * (B.x1 - B.x0 - 120), z = B.z0 + 60 + rng() * (B.z1 - B.z0 - 120);
        if (track.nearest(x, z).d < track.halfWidth + 22) continue;
        if (P && x > P.x0 - 25 && x < P.x1 + 25 && z > P.z0 - 25 && z < P.z1 + 25) continue;
        if ((dec.boxes ?? []).some((b) => Math.abs(x - b.x) < b.w / 2 + 12 && Math.abs(z - b.z) < b.d / 2 + 12)) continue;
        const y = track.heightAt(x, z), s = (desert ? 0.5 : 0.7) + rng() * 0.8;
        trunks.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + 1.5 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s)));
        crowns.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + (3 + 3.5) * s, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6), new THREE.Vector3(s, s * (0.9 + rng() * 0.5), s)));
      }
      const trunkM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.28, 3, 6), new THREE.MeshStandardMaterial({ color: 0x5a4130, roughness: 1 }), trunks.length);
      const crownGeo = desert ? new THREE.DodecahedronGeometry(1.8, 0) : new THREE.ConeGeometry(2.4, 7, 7);
      const crownM = new THREE.InstancedMesh(crownGeo, new THREE.MeshStandardMaterial({ color: desert ? 0x6d7a3a : dec.theme === 'coast' ? 0x3c6a34 : 0x2f5a2c, roughness: 0.95 }), crowns.length);
      trunks.forEach((m, i) => trunkM.setMatrixAt(i, m));
      crowns.forEach((m, i) => crownM.setMatrixAt(i, m));
      crownM.castShadow = trunkM.castShadow = true;
      this.group.add(trunkM, crownM);
    }

    // Cones (positions synced from physics every frame)
    const coneGeo = new THREE.ConeGeometry(0.17, 0.7, 12).translate(0, 0.35, 0);
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6a13, roughness: 0.55 });
    this.cones = new THREE.InstancedMesh(coneGeo, coneMat, coneCount);
    this.cones.castShadow = true;
    this.cones.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.cones);

    // marker posts every 50 m on the circuit edge (sense of speed)
    if (dec.posts) {
      const postGeo = new THREE.BoxGeometry(0.15, 1, 0.15);
      const postMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.6 });
      const step = Math.round(50 / ds), posts: THREE.BufferGeometry[] = [];
      for (let i = 0; i < n; i += step) {
        const p = track.path[i], l = left(p);
        for (const side of [-1, 1]) {
          const u = side * (track.halfWidth + track.kerb + 3);
          posts.push(postGeo.clone().translate(p.x + l.x * u, track.heightAt(p.x + l.x * u, p.z + l.z * u) + 0.5, p.z + l.z * u));
        }
      }
      if (posts.length) this.group.add(new THREE.Mesh(mergeGeometries(posts), postMat));
    }
  }
}

function mulberry(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
