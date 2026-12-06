// Visual side of a track: meshes from the shared TrackData plus scenery.
import * as THREE from 'three';
import { left, type MeshPart } from '../tracks/TrackBuilder';
import { PAD, ROAD_HALF, type TrackData } from '../tracks/TestTrack';
import { asphaltRough, asphaltTexture, boardTexture, grassTexture, gravelTexture, kerbTexture, padTexture, stripeTexture } from './Textures';

function geometry(p: MeshPart) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p.positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(p.uvs, 2));
  g.setIndex(p.indices);
  g.computeVertexNormals();
  return g;
}

export class TrackView {
  readonly group = new THREE.Group();
  readonly cones: THREE.InstancedMesh;

  constructor(track: TrackData, coneCount: number) {
    const rough = asphaltRough();
    const mats: Record<string, THREE.Material> = {
      asphalt: new THREE.MeshStandardMaterial({ map: asphaltTexture(), roughnessMap: rough, roughness: 0.92, metalness: 0 }),
      wet: new THREE.MeshStandardMaterial({ map: asphaltTexture(true), roughness: 0.18, metalness: 0.1, envMapIntensity: 1.4 }),
      kerb: new THREE.MeshStandardMaterial({ map: kerbTexture(), roughness: 0.6 }),
      grass: new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1 }),
      gravel: new THREE.MeshStandardMaterial({ map: gravelTexture(), roughness: 1 }),
    };
    (mats.grass as THREE.MeshStandardMaterial).map!.repeat.set(1, 1);
    const W = PAD.x1 - PAD.x0, H = PAD.z1 - PAD.z0;
    mats.pad = new THREE.MeshStandardMaterial({
      roughness: 0.85,
      map: padTexture(W, H, (ctx, sx) => {
        const X = (x: number) => (x - PAD.x0) * sx, Z = (z: number) => (z - PAD.z0) * sx;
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
    for (const p of track.parts) {
      const m = new THREE.Mesh(geometry(p), mats[p.surface]);
      m.receiveShadow = true;
      if (p.surface === 'pad') {
        // pad uvs are 0..1 over the slab; texture has z flipped relative to canvas rows
        m.geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1], 2));
        (mats.pad as THREE.MeshStandardMaterial).map!.flipY = false;
      }
      this.group.add(m);
    }

    // Start / finish line
    const sp = track.path[track.nearest(200, 0).i];
    const line = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, 1.2).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: stripeTexture(), roughness: 0.8 }));
    line.position.set(sp.x, sp.y + 0.012, sp.z);
    line.rotation.y = Math.atan2(sp.dx, sp.dz) + Math.PI / 2;
    line.receiveShadow = true;
    this.group.add(line);

    // Walls
    const concrete = new THREE.MeshStandardMaterial({ color: 0xbdbdb6, roughness: 0.9 });
    const tires = new THREE.MeshStandardMaterial({ color: 0x1c1c1e, roughness: 0.95 });
    const box = new THREE.BoxGeometry(1, 1, 1);
    for (const w of track.walls) {
      const m = new THREE.Mesh(box, w.kind === 'tires' ? tires : concrete);
      m.scale.set(w.hx * 2, w.hy * 2, w.hz * 2);
      m.position.set(w.x, w.y, w.z);
      m.rotation.y = w.yaw;
      m.castShadow = m.receiveShadow = true;
      this.group.add(m);
    }

    // Braking boards
    for (const b of track.boards) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 0.12), concrete);
      const y = track.heightAt(b.x, b.z);
      post.position.set(b.x, y + 1.1, b.z);
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ map: boardTexture(b.label), roughness: 0.7 }));
      face.position.set(b.x - 0.08, y + 2.3, b.z);
      face.rotation.y = b.yaw;
      post.castShadow = face.castShadow = true;
      this.group.add(post, face);
    }

    // Pit building beside the straight + a grandstand
    const bld = new THREE.Mesh(new THREE.BoxGeometry(260, 8, 9), new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: 0.7 }));
    bld.position.set(300, 4, 28);
    bld.castShadow = bld.receiveShadow = true;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(258, 2.2, 0.2), new THREE.MeshStandardMaterial({ color: 0x1b2633, roughness: 0.05, metalness: 0.8 }));
    glass.position.set(300, 6, 23.4);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(264, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0x5b2d8c, roughness: 0.6 }));
    roof.position.set(300, 8.2, 27);
    roof.castShadow = true;
    this.group.add(bld, glass, roof);

    // Trees: instanced, away from the road and pad
    const rng = mulberry(7);
    const trunks: THREE.Matrix4[] = [], crowns: THREE.Matrix4[] = [];
    const B = track.bounds;
    for (let i = 0; i < 2600 && crowns.length < 900; i++) {
      const x = B.x0 + 60 + rng() * (B.x1 - B.x0 - 120), z = B.z0 + 60 + rng() * (B.z1 - B.z0 - 120);
      if (track.nearest(x, z).d < 28) continue;
      if (x > PAD.x0 - 25 && x < PAD.x1 + 25 && z > PAD.z0 - 25 && z < PAD.z1 + 25) continue;
      if (x > 120 && x < 520 && z > 10 && z < 40) continue;
      const y = track.heightAt(x, z), s = 0.7 + rng() * 0.8;
      trunks.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + 1.5 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s)));
      crowns.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + (3 + 3.5) * s, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng() * 6), new THREE.Vector3(s, s * (0.9 + rng() * 0.5), s)));
    }
    const trunkM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.28, 3, 6), new THREE.MeshStandardMaterial({ color: 0x5a4130, roughness: 1 }), trunks.length);
    const crownM = new THREE.InstancedMesh(new THREE.ConeGeometry(2.4, 7, 7), new THREE.MeshStandardMaterial({ color: 0x2f5a2c, roughness: 0.95 }), crowns.length);
    trunks.forEach((m, i) => trunkM.setMatrixAt(i, m));
    crowns.forEach((m, i) => crownM.setMatrixAt(i, m));
    crownM.castShadow = trunkM.castShadow = true;
    this.group.add(trunkM, crownM);

    // Cones (positions synced from physics every frame)
    const coneGeo = new THREE.ConeGeometry(0.17, 0.7, 12).translate(0, 0.35, 0);
    const coneMat = new THREE.MeshStandardMaterial({ color: 0xff6a13, roughness: 0.55 });
    this.cones = new THREE.InstancedMesh(coneGeo, coneMat, coneCount);
    this.cones.castShadow = true;
    this.cones.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.group.add(this.cones);

    // marker posts every 100 m on the circuit edge (sense of speed)
    const postGeo = new THREE.BoxGeometry(0.15, 1, 0.15);
    const postMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0, roughness: 0.6 });
    for (let i = 0; i < track.path.length; i += 25) {
      const p = track.path[i], l = left(p);
      for (const side of [-1, 1]) {
        const u = side * (ROAD_HALF + 4);
        const m = new THREE.Mesh(postGeo, postMat);
        m.position.set(p.x + l.x * u, track.heightAt(p.x + l.x * u, p.z + l.z * u) + 0.5, p.z + l.z * u);
        this.group.add(m);
      }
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
