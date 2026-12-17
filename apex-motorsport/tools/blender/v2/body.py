"""Body shell: lofted cross sections driven by per-car keyframes, Catmull-Clark smoothed, with
creased character lines, boolean wheel arches, inset window frames and a separate glass mesh.

Keyframes are lists of (u, value) with u = 0 at the tail and 1 at the nose; values in metres.
  top      centre-line height (roof over the cabin, bonnet / deck elsewhere)
  belt     height of the top of the body side (window base / deck edge)
  shoulder height of the widest point (the shoulder character line)
  sill     height of the lower body edge
  hw       half width at the shoulder (before the wheel flares)
  deckw    half width at the belt as a fraction of hw (tumblehome of the body side)
  roofw    half width at the roof edge as a fraction of hw (greenhouse tumblehome)
  cabin    0 = bonnet / deck section, 1 = greenhouse section
Ranges (u0, u1): 'side_glass' (daylight opening; or ((lower u0, u1), (upper u0, u1)) for raked pillars), 'pillars' (painted gaps in it), 'screen'
(windscreen), 'backlight' (rear window)."""
import math
import bmesh
import bpy
from core import bl, catmull, lerp, bump, apply_all, link, boolean, mesh_obj

N_SIDE = 11  # points from the bottom centre to the roof centre


def keys(d, name, u):
    return catmull(d[name], u)


class Body:
    def __init__(self, d, n=64):
        self.d = d
        b = d['body']
        self.wb, self.ohf, self.ohr = b['wb'], b['oh_f'], b['oh_r']
        self.L = self.ohr + self.wb + self.ohf
        self.z0 = -self.wb / 2 - self.ohr
        self.n = n
        self.us = [0.5 - 0.5 * math.cos(math.pi * i / n) for i in range(n + 1)]
        self.wheels = [(self.wb / 2, b['tire_f'][0], b['track_f'], b['tire_f'][1]), (-self.wb / 2, b['tire_r'][0], b['track_r'], b['tire_r'][1])]

    def z(self, u):
        return self.z0 + u * self.L

    def u_of(self, z):
        return (z - self.z0) / self.L

    def section(self, u):
        """half profile (x, y) bottom centre -> roof centre, and the cabin factor"""
        b = self.d['body']
        k = lambda name: catmull(b[name], u)
        top, belt, sh, sill, hw = k('top'), k('belt'), k('shoulder'), k('sill'), k('hw')
        deckw, roofw, c = k('deckw'), k('roofw'), max(0.0, min(1.0, k('cabin')))
        z = self.z(u)
        fl = 0.0
        for (wz, r, _, _), amp in zip(self.wheels, (b.get('flare_f', 0.0), b.get('flare_r', 0.0))):
            fl += amp * bump(z, wz, r * b.get('flare_len', 1.5))
        hws = hw + fl
        hs = b.get('sill_in', 0.03)  # rocker tucked in under the side
        belt = min(belt, top - 0.01) if c > 0.5 else belt
        sh = min(sh, belt - 0.01)
        pts = [
            (0.0, sill - 0.01),
            (hws - hs - 0.06, sill),
            (hws - hs, sill + 0.035),
            (lerp(hws - hs, hws, 0.85), lerp(sill, sh, 0.55)),
            (hws, sh),
            (hw * deckw + fl * 0.3, belt),
        ]
        # deck: crowned surface from the belt edge to the centre line
        dx = hw * deckw + fl * 0.3
        deck = []
        for t in (0.22, 0.45, 0.68, 0.86):
            deck.append((dx * (1 - t), belt + (top - belt) * (1 - (1 - t) ** 2.2)))
        # greenhouse: glass base just in from the belt, rising with tumblehome to the roof edge
        rx = hw * roofw
        gb = (dx - 0.02, belt + 0.012)
        redge = (rx, top - b.get('roof_crown', 0.035))
        cab = [gb, (lerp(gb[0], redge[0], 0.55), lerp(gb[1], redge[1], 0.55)), redge, (rx * 0.5, top - b.get('roof_crown', 0.035) * 0.25)]
        for dp, cp in zip(deck, cab):
            pts.append((lerp(dp[0], cp[0], c), lerp(dp[1], cp[1], c)))
        pts.append((0.0, top))
        # keep the profile monotone in height so the loft never folds
        # the body side never folds (monotone up to the belt); the deck may dip below the fender tops
        out = [pts[0]]
        for i, p in enumerate(pts[1:], 1):
            out.append((p[0], max(p[1], out[-1][1] + 0.002) if i <= 5 else p[1]))
        return out, c

    def cage(self, mats):
        b = self.d['body']
        ring_n = N_SIDE * 2 - 2
        bm = bmesh.new()
        rings, cabin = [], []
        for u in self.us:
            pts, c = self.section(u)
            z = self.z(u)
            ring = pts + [(-x, y) for x, y in reversed(pts[1:-1])]
            rings.append([bm.verts.new(bl(x, y, z)) for x, y in ring])
            cabin.append(c)
        seg = lambda k: k if k < N_SIDE - 1 else ring_n - 1 - k
        inr = lambda u, rr: any(a <= u <= bb for a, bb in rr)
        for i in range(self.n):
            um = (self.us[i] + self.us[i + 1]) / 2
            for k in range(ring_n):
                a, bb = rings[i][k], rings[i][(k + 1) % ring_n]
                c2, dd = rings[i + 1][(k + 1) % ring_n], rings[i + 1][k]
                f = bm.faces.new((a, bb, c2, dd))
                j = seg(k)
                mat = 'Paint'
                sg = b['side_glass'] if 'dlo' not in b else (min(u for u, _ in b['dlo']), max(u for u, _ in b['dlo']))
                sg = sg if isinstance(sg[0], (tuple, list)) else (sg, sg)  # (lower band, upper band): slanted pillars
                if j in (6, 7) and inr(um, [sg[j - 6]]) and not inr(um, b.get('pillars', [])):
                    mat = 'Side'  # side glass: shaped later by trim_dlo
                if j in (8, 9) and inr(um, [b['screen']]):
                    mat = 'Glass'
                if j in (8, 9) and inr(um, [b['backlight']]):
                    mat = 'Glass'
                if j in (8, 9) and inr(um, b.get('black_roof', [])):
                    mat = 'Trim'  # dark removable roof panel
                f.material_index = ['Paint', 'Glass', 'Trim', 'Side'].index(mat)
        # end caps: two inset quad rings around a small centre n-gon (a single big n-gon shades badly)
        for ring, rev in ((rings[0], True), (rings[-1], False)):
            cx = sum(v.co.x for v in ring) / ring_n
            cz = sum(v.co.z for v in ring) / ring_n
            prev = ring
            for k in (0.72, 0.4):
                inner = [bm.verts.new((cx + (v.co.x - cx) * k, v.co.y, cz + (v.co.z - cz) * k)) for v in ring]
                for q in range(ring_n):
                    f = (prev[q], prev[(q + 1) % ring_n], inner[(q + 1) % ring_n], inner[q])
                    bm.faces.new(f if rev else f[::-1])
                prev = inner
            bm.faces.new(prev[::-1] if rev else prev)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        crease = bm.edges.layers.float.new('crease_edge')
        cw = b.get('crease', {})
        for i in range(self.n):
            for k, v in ((2, cw.get('rocker', 0.6)), (4, cw.get('shoulder', 0.6)), (5, cw.get('belt', 0.5)), (6, cw.get('glass', 0.5)), (8, cw.get('roof', 0.5))):
                for kk in (k, ring_n - k):
                    e = bm.edges.get((rings[i][kk], rings[i + 1][kk]))
                    if e:
                        e[crease] = v
        for ring, v in ((rings[0], cw.get('tail', 0.85)), (rings[-1], cw.get('nose', 0.7))):
            for k in range(ring_n):
                e = bm.edges.get((ring[k], ring[(k + 1) % ring_n]))
                if e:
                    e[crease] = v
        me = bpy.data.meshes.new('Body')
        bm.to_mesh(me)
        bm.free()
        for name in ('Paint', 'Glass', 'Trim', 'Glass'):
            me.materials.append(mats[name])
        ob = link(bpy.data.objects.new('Body', me))
        return ob

    def build(self, mats, parent):
        """closed shell with arches; call split_glass after the detail booleans (they need a closed mesh)"""
        ob = self.cage(mats)
        ob.parent = parent
        m = ob.modifiers.new('subd', 'SUBSURF')
        m.levels = m.render_levels = 2
        apply_all(ob)
        self.trim_dlo(ob)
        self.lower_tone(ob, mats)
        self.arches(ob, mats)
        self.shell = ob
        return ob

    def lower_tone(self, ob, mats):
        """'lower_tone': (height, material) paints the body below a clean horizontal split (two-tone)"""
        lt = self.d['body'].get('lower_tone')
        if not lt:
            return
        y, name = lt
        ob.data.materials.append(mats[name])
        idx = len(ob.data.materials) - 1
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=bl(0, y, 0), plane_no=(0, 0, 1))
        for f in bm.faces:
            if f.material_index == 0 and f.calc_center_median().z < y:
                f.material_index = idx
        bm.to_mesh(ob.data)
        bm.free()

    def trim_dlo(self, ob):
        """'dlo': side window outline [(u, y)] (raked pillars, sloping rear edge): side-glass faces outside it
        go back to paint. The cage marks the whole band range; this shapes it after subdivision."""
        dlo = self.d['body'].get('dlo')
        if not dlo:
            for p in ob.data.polygons:
                if p.material_index == 3:
                    p.material_index = 1
            return
        poly = [(self.z(u), y) for u, y in dlo]

        def inside(z, y):
            c = False
            for i in range(len(poly)):
                (z1, y1), (z2, y2) = poly[i], poly[i - 1]
                if (y1 > y) != (y2 > y) and z < (z2 - z1) * (y - y1) / (y2 - y1) + z1:
                    c = not c
            return c
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        side = lambda f: f.material_index == 3
        for i in range(len(poly)):  # slice the side-glass faces along every outline edge -> clean straight edges
            (z1, y1), (z2, y2) = poly[i - 1], poly[i]
            fs = [f for f in bm.faces if side(f)]
            geom = list({e for f in fs for e in f.edges}) + fs + list({v for f in fs for v in f.verts})
            bmesh.ops.bisect_plane(bm, geom=geom, plane_co=bl(0, y1, z1), plane_no=bl(0, z2 - z1, -(y2 - y1)) - bl(0, 0, 0))
        for f in bm.faces:
            if side(f):
                c = f.calc_center_median()
                f.material_index = 1 if inside(-c.y, c.z) else 0
        bm.to_mesh(ob.data)
        bm.free()

    def arches(self, ob, mats):
        b = self.d['body']
        for wz, r, track, tw in self.wheels:
            R = r * b.get('arch', 1.1)
            inner = track / 2 - tw / 2 - 0.05
            for side in (-1, 1):
                depth = 1.4
                bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=R, depth=depth, location=bl(side * (inner + depth / 2), r + b.get('arch_lift', 0.02), wz), rotation=(0, math.pi / 2, 0))
                boolean(ob, bpy.context.object)
            # liner: a black half drum inside the arch so you never see into the body
            prof = []
            segs = 32
            vs, fs = [], []
            for s in range(segs + 1):
                a = math.pi * (0.04 + 0.92 * s / segs)
                for x in (inner, self.half_width_at(wz) - 0.025):
                    vs.append((x, r + 0.02 + R * 0.985 * math.sin(a), wz + R * 0.985 * math.cos(a)))
            for s in range(segs):
                i = s * 2
                fs.append([i, i + 1, i + 3, i + 2])
            for side in (-1, 1):
                liner = mesh_obj('ArchLiner', [(side * x, y, z) for x, y, z in vs], fs if side > 0 else [list(reversed(f)) for f in fs], mats['Trim'], ob.parent)

    def half_width_at(self, z):
        pts, _ = self.section(self.u_of(z))
        return max(p[0] for p in pts)

    def split_glass(self, ob, mats, parent):
        """window faces: an inset black frame stays on the body, the glass becomes its own mesh"""
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        gi = 1
        glass = [f for f in bm.faces if f.material_index == gi]
        res = bmesh.ops.inset_region(bm, faces=glass, thickness=self.d['body'].get('frame', 0.016), depth=-0.004, use_even_offset=True)
        for f in res['faces']:
            f.material_index = 2
        glass = [f for f in bm.faces if f.material_index == gi]
        gbm = bmesh.new()
        vmap = {}
        for f in glass:
            vs = []
            for v in f.verts:
                if v not in vmap:
                    vmap[v] = gbm.verts.new(v.co)
                vs.append(vmap[v])
            gbm.faces.new(vs)
        # interior black-out behind the glass edges: the glass itself stays clear
        bmesh.ops.delete(bm, geom=glass, context='FACES')
        bm.to_mesh(ob.data)
        bm.free()
        me = bpy.data.meshes.new('Glass')
        gbm.to_mesh(me)
        gbm.free()
        me.materials.append(mats['Glass'])
        g = link(bpy.data.objects.new('Glass', me), parent)
        for p in me.polygons:
            p.use_smooth = True
        for p in ob.data.polygons:
            p.use_smooth = True
        return g
