"""Separate meshes around the shell: wheels / tyres / brakes, lamps, intakes, grilles, aero,
mirrors, exhausts, panel lines and the cabin interior. Each car's module calls these with its own
outlines and parameters (cars/*.py)."""
import math
import bmesh
import bpy
from mathutils import Vector
from core import (bl, mesh_obj, apply_all, boolean, mirror_x, solidify, subsurf, bevel, Surface, decal, prism, lathe,
                  rounded_rect, poly_smooth, lerp, catmull, link, flip, set_mat)


class Ctx:
    def __init__(self, D, body, M, root):
        self.D, self.body, self.M, self.root = D, body, M, root
        self.b = D['body']
        self.shell = body.shell
        self.surf = Surface(self.shell)
        self.eye = (0.38, 0.95, 0.3)

    def refresh(self):
        self.surf = Surface(self.shell)

    def z(self, u):
        return self.body.z(u)

    def k(self, name, u):
        return catmull(self.b[name], u)

    # ------------------------------------------------------------ shell surface helpers
    def top_at(self, x, z):
        h = self.surf.hit((x, 4, z), (0, -1, 0), 8)
        return h[0][1] if h else None

    def side_at(self, y, z, side=1):
        h = self.surf.hit((side * 3, y, z), (-side, 0, 0), 6)
        return h[0][0] if h else None

    def front_at(self, x, y):
        h = self.surf.hit((x, y, 6), (0, 0, -1), 12)
        return h[0][2] if h else None

    def rear_at(self, x, y):
        h = self.surf.hit((x, y, -6), (0, 0, 1), 12)
        return h[0][2] if h else None

    # ------------------------------------------------------------ cut-outs
    def cut(self, name, outline, axis, near, far, mirror=False, back=None, back_mat='Grille', fins=None):
        """Recess an opening into the shell (boolean) and close it with a dark back plate at `back`
        (a coordinate along the axis). fins = (count, 'h'|'v', thickness) adds slats in the opening.
        axis 'z' / 'y': outline in (x, y) / (x, z), mirrored by negating x; axis 'x': outline in (z, y),
        mirrored by negating near / far / back."""
        objs = []
        for s in ((1, -1) if mirror else (1,)):
            ol = outline if (axis == 'x' or s > 0) else [(-a, b) for a, b in outline]
            sx = s if axis == 'x' else 1
            c = prism(name + '_cut', ol, axis, sx * near, sx * far)
            c.data.materials.append(self.M['Trim'])
            solid = None
            if fins:  # fins fill the opening up to where the surface was: clip them by the uncut shell
                solid = self.shell.copy()
                solid.data = self.shell.data.copy()
                link(solid)
            boolean(self.shell, c)
            stop = back if back is not None else far
            if back is not None:
                pl = prism(name + '_back', ol, axis, sx * back, sx * (back + 0.006 * (1 if far > near else -1)), self.root)
                pl.data.materials.append(self.M[back_mat])
                objs.append(pl)
            if fins:
                cnt, dirn, th = fins
                xs, ys = [p[0] for p in ol], [p[1] for p in ol]
                e = 0.006  # keep fin ends just inside the opening (avoids slivers on its rim)
                xs, ys = [min(xs) + e, max(xs) - e], [min(ys) + e, max(ys) - e]
                for i in range(1, cnt + 1):
                    t = i / (cnt + 1)
                    if dirn == 'h':
                        v = lerp(min(ys), max(ys), t)
                        fo = [(min(xs), v - th / 2), (max(xs), v - th / 2), (max(xs), v + th / 2), (min(xs), v + th / 2)]
                    else:
                        v = lerp(min(xs), max(xs), t)
                        fo = [(v - th / 2, min(ys)), (v + th / 2, min(ys)), (v + th / 2, max(ys)), (v - th / 2, max(ys))]
                    f = prism(name + '_fin', fo, axis, sx * near, sx * stop, self.root)
                    boolean(f, prism('clip', ol, axis, sx * near, sx * stop), 'INTERSECT')
                    boolean(f, solid, 'INTERSECT', remove=False)
                    set_mat(f, self.M['Trim'])
                    objs.append(f)
            if solid:
                bpy.data.objects.remove(solid)
        self.refresh()
        return objs

    # ------------------------------------------------------------ panels on the surface
    def panel(self, name, outline, axis, mat, lift=0.003, depth=0.0, mirror=False, res=0.012, bulge=0.0):
        ob = decal(name, self.surf, outline, axis, self.M[mat] if isinstance(mat, str) else mat, lift, depth, self.root, mirror, res, bulge)
        return ob

    def line(self, name, pts, axis, width=0.0035, mat='Trim', mirror=False, lift=0.0008):
        """a shut line / panel gap: a thin ribbon along an open polyline (in the projection plane)"""
        out = []
        n = len(pts)
        left, right = [], []
        for i in range(n):
            a = pts[max(0, i - 1)]
            b = pts[min(n - 1, i + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            l = math.hypot(dx, dy) or 1
            nx, ny = -dy / l * width / 2, dx / l * width / 2
            left.append((pts[i][0] + nx, pts[i][1] + ny))
            right.append((pts[i][0] - nx, pts[i][1] - ny))
        outline = left + list(reversed(right))
        return self.panel(name, outline, axis, mat, lift, 0.0, mirror, res=0.02)

    # ------------------------------------------------------------ lamps
    def lamp(self, name, outline, axis, kind='head', inner=None, mirror=True, elements=None, lens=True):
        """housing (dark, chrome or body) + lit elements + clear lens over the top.
        kind: 'head' (white LEDs) / 'tail' (red, lit by the brake pedal) / 'amber'.
        elements: list of outlines for the lit parts (default: the outline shrunk)."""
        objs = [self.panel(name + '_housing', outline, axis, 'LampHousing', 0.0025, 0.0, mirror)]
        lit = {'head': 'Lamp', 'tail': 'Brake', 'amber': 'Amber', 'drl': 'Lamp'}[kind]
        if elements is None:
            cx = sum(a for a, _ in outline) / len(outline)
            cy = sum(b for _, b in outline) / len(outline)
            elements = [[(cx + (a - cx) * 0.78, cy + (b - cy) * 0.6) for a, b in outline]]
        for i, el in enumerate(elements):
            objs.append(self.panel(f'{name}_el{i}', el, axis, lit, 0.0045, 0.0, mirror))
        if lens:
            objs.append(self.panel(name + '_lens', outline, axis, 'Lens', 0.0065, 0.0, mirror, bulge=0.004))
        return objs

    # ------------------------------------------------------------ wheels
    def wheels(self, style):
        b = self.b
        for (wz, r, track, tw), ax in zip(self.body.wheels, ('F', 'R')):
            for side, nm in ((1, 'L'), (-1, 'R')):
                k = ax + nm
                grp = bpy.data.objects.new('wheel_' + k, None)
                link(grp, self.root)
                spin = bpy.data.objects.new(f'Wheel_{k}_Spin', None)
                link(spin, grp)
                cx = side * (track / 2)
                parts = self._wheel(style, r, tw, ax)
                for ob, spins in parts:
                    # built for the left wheel (outer face toward +x); mirror for the right
                    for v in ob.data.vertices:
                        x, y, z = v.co.x, v.co.y, v.co.z
                        # car frame of the template: (x, y, z) car == (x, -z, y) blender; template centred at 0
                        v.co.x = side * x + cx
                        v.co.y = y - wz  # blender y = -car z
                        v.co.z = z + r
                    if side < 0:
                        flip(ob)
                    ob.parent = spin if spins else grp
                    ob.name = f'{ob.name}_{k}'

    def _wheel(self, st, r, tw, ax):
        """one wheel template at the origin (left side, outer face +x): list of (object, spins)"""
        M = self.M
        rim_r = st.get('rim_r', r * 0.72)
        out = []
        # tyre: lathe of a rounded section with shoulder grooves
        side_h = r - rim_r
        hw = tw / 2
        sec = [(-hw * 0.94, rim_r), (-hw * 1.02, rim_r + side_h * 0.35), (-hw * 1.0, rim_r + side_h * 0.75), (-hw * 0.9, r - 0.008), (-hw * 0.78, r),
               (-hw * 0.4, r), (-hw * 0.36, r - 0.006), (-hw * 0.3, r), (hw * 0.3, r), (hw * 0.36, r - 0.006), (hw * 0.4, r), (hw * 0.78, r), (hw * 0.9, r - 0.008),
               (hw * 1.0, rim_r + side_h * 0.75), (hw * 1.02, rim_r + side_h * 0.35), (hw * 0.94, rim_r)]
        tire = lathe('Tire', [(rr, x) for x, rr in sec], 64, M['Tire'])
        out.append((tire, True))
        # rim barrel + outer lip
        lip = st.get('lip', 0.012)
        barrel = lathe('RimBarrel', [(rim_r - 0.004, -hw * 0.92), (rim_r + 0.006, -hw * 0.92), (rim_r - 0.006, -hw * 0.85), (rim_r - 0.012, -hw * 0.6), (rim_r - 0.012, hw * 0.55),
                                     (rim_r - 0.005, hw * 0.8 - lip), (rim_r + 0.008, hw * 0.88), (rim_r + 0.004, hw * 0.93), (rim_r - 0.01, hw * 0.9)], 64, M[st.get('lip_mat', 'Rim')])
        out.append((barrel, True))
        face_x = hw * 0.86
        dish = st.get('dish', 0.03)
        spokes = self._spokes(st, rim_r - 0.012, face_x, dish)
        out.append((spokes, True))
        # hub + nuts
        hub_r = st.get('hub', 0.075)
        hub = lathe('Hub', [(0.0, face_x - dish - 0.01), (hub_r, face_x - dish - 0.01), (hub_r * 1.02, face_x - dish + 0.004), (hub_r * 0.8, face_x - dish + 0.012), (0.0, face_x - dish + 0.016)], 32, M[st.get('hub_mat', 'Rim')])
        out.append((hub, True))
        if st.get('centerlock'):
            nut = lathe('Nut', [(0.0, face_x - dish + 0.03), (0.032, face_x - dish + 0.03), (0.036, face_x - dish + 0.012), (0.03, face_x - dish), (0, face_x - dish)], 6, M['Chrome' if st.get('nut') == 'chrome' else 'Accent'])
            out.append((nut, True))
        else:
            for i in range(st.get('lugs', 5)):
                a = 2 * math.pi * i / st.get('lugs', 5)
                n = lathe('Lug', [(0.0, face_x - dish + 0.018), (0.009, face_x - dish + 0.018), (0.011, face_x - dish), (0, face_x - dish)], 6, M['Chrome'])
                for v in n.data.vertices:
                    v.co.y += -math.sin(a) * hub_r * 0.62  # blender y = -car z
                    v.co.z += math.cos(a) * hub_r * 0.62
                out.append((n, True))
        # brake disc + hat
        dr = rim_r - st.get('disc_gap', 0.045)
        disc = lathe('Disc', [(dr * 0.55, -0.016), (dr, -0.016), (dr, 0.016), (dr * 0.55, 0.016)], 48, M['Disc'])
        for v in disc.data.vertices:
            v.co.x += face_x - dish - 0.075
        out.append((disc, True))
        hat = lathe('DiscHat', [(dr * 0.56, face_x - dish - 0.06), (dr * 0.56, face_x - dish - 0.015), (hub_r * 1.05, face_x - dish - 0.012), (hub_r * 1.05, face_x - dish - 0.02)], 32, M['Metal'])
        out.append((hat, True))
        # caliper: an arc block over the disc edge, toward the rear and up (doesn't spin)
        cal = []
        segs = 8
        a0, a1 = math.radians(st.get('cal_a', 115) - 28), math.radians(st.get('cal_a', 115) + 28)
        ri, ro = dr * 0.74, dr + 0.018
        x0, x1 = face_x - dish - 0.075 - 0.04, face_x - dish - 0.075 + 0.032
        vs, fs = [], []
        for i in range(segs + 1):
            a = lerp(a0, a1, i / segs)
            for rr in (ri, ro):
                for x in (x0, x1):
                    vs.append((x, rr * math.sin(a), rr * math.cos(a)))  # car (x, y, z) about the hub
        for i in range(segs):
            o = i * 4
            n = o + 4
            fs += [[o + 0, n + 0, n + 1, o + 1], [o + 2, o + 3, n + 3, n + 2], [o + 0, o + 2, n + 2, n + 0], [o + 1, n + 1, n + 3, o + 3]]
        fs += [[0, 1, 3, 2], [segs * 4 + 0, segs * 4 + 2, segs * 4 + 3, segs * 4 + 1]]
        cobj = mesh_obj('Caliper', vs, fs, M['Caliper'])
        bevel(cobj, 0.006, 2, 40)
        # mesh_obj converts car->blender; undo the hub translation convention (template uses blender coords directly)
        out.append((cobj, False))
        return out

    def _spokes(self, st, R, face_x, dish):
        """spoke face as one mesh: each spoke a strip from the hub ring to the rim, extruded with dish"""
        style = st.get('style', 'five')
        n = st.get('n', 5)
        bm = bmesh.new()
        r0 = st.get('hub', 0.075) * 0.95
        depth = st.get('spoke_depth', 0.022)

        def strip(rs, a_l, a_r, twist=0.0):
            """rs: radii; a_l/a_r: angle functions of t (0 hub .. 1 rim)"""
            rows = []
            for i, rr in enumerate(rs):
                t = i / (len(rs) - 1)
                dx = face_x - dish * (1 - t) ** 1.4
                row = []
                for a in (a_l(t) + twist * t, a_r(t) + twist * t):
                    for xo in (0, -depth):
                        row.append(bm.verts.new((dx + xo, -rr * math.sin(a), rr * math.cos(a))))
                rows.append(row)
            for i in range(len(rows) - 1):
                A, B = rows[i], rows[i + 1]
                bm.faces.new((A[0], A[2], B[2], B[0]))  # front
                bm.faces.new((A[1], B[1], B[3], A[3]))  # back
                bm.faces.new((A[0], B[0], B[1], A[1]))  # side l
                bm.faces.new((A[2], A[3], B[3], B[2]))  # side r
            A, B = rows[0], rows[-1]
            bm.faces.new((A[0], A[1], A[3], A[2]))
            bm.faces.new((B[0], B[2], B[3], B[1]))

        rs = [lerp(r0, R, (i / 8)) for i in range(9)]
        w_h, w_r = st.get('w_hub', 0.16), st.get('w_rim', 0.1)  # angular half widths (rad)
        tw = st.get('twist', 0.0)
        for i in range(n):
            c = 2 * math.pi * i / n
            if style in ('five', 'multi'):
                strip(rs, lambda t, c=c: c - lerp(w_h, w_r, t), lambda t, c=c: c + lerp(w_h, w_r, t), tw)
            elif style == 'split':  # each spoke forks into two toward the rim
                g = st.get('gap', 0.09)
                strip(rs, lambda t, c=c: c - lerp(w_h, g + w_r, t), lambda t, c=c: c - lerp(0.0, g, t) - 0.004, tw)
                strip(rs, lambda t, c=c: c + lerp(0.0, g, t) + 0.004, lambda t, c=c: c + lerp(w_h, g + w_r, t), tw)
            elif style == 'y':
                g = st.get('gap', 0.12)
                rs_in = rs[:5]
                rs_out = rs[4:]
                strip(rs_in, lambda t, c=c: c - w_h, lambda t, c=c: c + w_h, tw * 0.5)
                for sg in (-1, 1):
                    strip(rs_out, lambda t, c=c, sg=sg: c + tw * 0.5 + sg * lerp(0.0, g, t) - w_r * 0.6, lambda t, c=c, sg=sg: c + tw * 0.5 + sg * lerp(0.0, g, t) + w_r * 0.6, tw * 0.5)
            elif style == 'turbine':  # many thin curved blades
                strip(rs, lambda t, c=c: c - w_r, lambda t, c=c: c + w_r, tw)
            elif style == 'mesh':  # crossing lattice (two counter-twisted sets)
                strip(rs, lambda t, c=c: c - w_r, lambda t, c=c: c + w_r, tw)
                strip(rs, lambda t, c=c: c - w_r, lambda t, c=c: c + w_r, -tw)
        if style == 'disc':  # flat aero disc with round windows
            rows = 24
            for i in range(rows):
                a0, a1 = 2 * math.pi * i / rows, 2 * math.pi * (i + 1) / rows
                strip([r0, R], lambda t, a0=a0: a0, lambda t, a1=a1: a1)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        me = bpy.data.meshes.new('Spokes')
        bm.to_mesh(me)
        bm.free()
        me.materials.append(self.M[st.get('spoke_mat', 'Rim')])
        ob = link(bpy.data.objects.new('Spokes', me))
        for p in me.polygons:
            p.use_smooth = False
        return ob

    # ------------------------------------------------------------ aero
    def splitter(self, ext=0.05, th=0.014, mat='Carbon', u0=0.9, lip_up=0.0):
        """front lip following the nose plan outline at the sill"""
        b = self.body
        pts = []
        us = [u0 + (1 - u0) * i / 12 for i in range(13)]
        for u in us:
            sec, _ = b.section(u)
            w = max(p[0] for p in sec[:5])
            pts.append((w + ext * (0.3 + 0.7 * (u - u0) / (1 - u0)), b.z(u)))
        y = self.k('sill', 0.99) - 0.012
        zf = b.z(1) + ext
        outline = [(x, z) for x, z in pts] + [(pts[-1][0] * 0.7, zf), (0, zf + 0.005), (-pts[-1][0] * 0.7, zf)] + [(-x, z) for x, z in reversed(pts)]
        outline = poly_smooth(outline, 1)
        ob = prism('Splitter', outline, 'y', y - th, y)
        ob.data.materials.append(self.M[mat])
        ob.parent = self.root
        bevel(ob, 0.003, 1, 30)
        return ob

    def diffuser(self, fins=5, depth=0.42, rise=0.12, mat='Carbon', width=0.8):
        """rear under-tray kicking up to the tail, with vertical strakes"""
        b = self.body
        zr = b.z(0)
        y0 = self.k('sill', 0.02) - 0.02
        hw = width * max(p[0] for p in b.section(0.03)[0][:5])
        vs = [(-hw, y0 - rise, zr + depth), (hw, y0 - rise, zr + depth), (hw, y0, zr - 0.01), (-hw, y0, zr - 0.01)]
        plate = mesh_obj('Diffuser', vs, [[0, 1, 2, 3]], self.M[mat], self.root, smooth=False)
        solidify(plate, 0.012, 1)
        objs = [plate]
        for i in range(fins):
            x = lerp(-hw * 0.85, hw * 0.85, i / max(1, fins - 1))
            h = 0.09 + 0.04 * (1 - abs(lerp(-1, 1, i / max(1, fins - 1))))
            f = mesh_obj('DiffuserFin', [(x, y0 - rise, zr + depth), (x, y0, zr - 0.01), (x, y0 - h, zr - 0.02), (x, y0 - rise - 0.04, zr + depth * 0.5)], [[0, 1, 2, 3]], self.M[mat], self.root, smooth=False)
            solidify(f, 0.008, 0)
            objs.append(f)
        return objs

    def skirt(self, mat='Carbon', drop=0.03, out=0.015):
        """side blade along the rocker between the arches"""
        b = self.body
        zf = b.wheels[0][0] - b.wheels[0][1] * 1.15
        zr = b.wheels[1][0] + b.wheels[1][1] * 1.15
        objs = []
        for s in (1, -1):
            vs, fs = [], []
            n = 10
            for i in range(n + 1):
                z = lerp(zr, zf, i / n)
                u = b.u_of(z)
                sec, _ = b.section(u)
                x = sec[2][0] + out
                y = sec[1][1]
                vs += [(s * (x - 0.03), y - drop, z), (s * (x + 0.01), y - drop, z), (s * (x + 0.01), y + 0.05, z)]
            for i in range(n):
                o = i * 3
                fs += [[o, o + 1, o + 4, o + 3], [o + 1, o + 2, o + 5, o + 4]]
            ob = mesh_obj('Skirt', vs, fs if s > 0 else [list(reversed(f)) for f in fs], self.M[mat], self.root, smooth=False)
            solidify(ob, 0.006, 0)
            objs.append(ob)
        return objs

    def wing(self, span, chord, y, z, aoa=8, mount='swan', mat='Carbon', plate=(0.32, 0.2), gurney=0.012, curve=0.0, pylon_x=0.3, pylon_w=0.014):
        """rear wing: cambered airfoil, end plates, mounts. Named 'wing' for the game (moved by setup)."""
        grp = bpy.data.objects.new('wing', None)
        link(grp, self.root)
        # airfoil section (chord along -z from the leading edge), thickness 9%, camber 4%
        foil = []
        for i in range(13):
            t = i / 12
            yt = 0.09 * chord * 5 * (0.2969 * math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4)
            yc = 0.04 * chord * (1 - (2 * t - 1) ** 2)
            foil.append((t * chord, yc + yt))
        lower = []
        for i in range(12, -1, -1):
            t = i / 12
            yt = 0.09 * chord * 5 * (0.2969 * math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4)
            yc = 0.04 * chord * (1 - (2 * t - 1) ** 2)
            lower.append((t * chord, yc - yt))
        sec = foil + lower[1:-1]
        a = math.radians(aoa)
        nsp = 16
        vs, fs = [], []
        for j in range(nsp + 1):
            x = lerp(-span / 2, span / 2, j / nsp)
            yy = y + curve * (1 - (2 * j / nsp - 1) ** 2)
            for cc, hh in sec:
                # rotate: leading edge forward (z), trailing edge down by aoa (inverted wing = downforce)
                zz = z - cc * math.cos(a)
                y2 = yy + cc * math.sin(a) + hh
                vs.append((x, y2, zz))
        m = len(sec)
        for j in range(nsp):
            for i in range(m):
                a0, a1 = j * m + i, j * m + (i + 1) % m
                fs.append([a0, a1, a1 + m, a0 + m])
        fs.append(list(range(m - 1, -1, -1)))
        fs.append([nsp * m + i for i in range(m)])
        foil_ob = mesh_obj('WingFoil', vs, fs, self.M[mat], grp)
        # gurney flap
        te_z = z - chord * math.cos(a)
        te_y = y + chord * math.sin(a)
        g = prism('Gurney', [(-span / 2, te_y), (span / 2, te_y), (span / 2, te_y + gurney), (-span / 2, te_y + gurney)], 'z', te_z - 0.004, te_z + 0.002)
        g.data.materials.append(self.M[mat]); g.parent = grp
        # end plates
        pl, ph = plate
        for s in (-1, 1):
            out = rounded_rect(pl, ph, 0.03, 3, z - chord * 0.45, y + 0.02)
            p = prism('EndPlate', [(zz, yy) for zz, yy in out], 'x', s * span / 2, s * (span / 2 + 0.008))
            p.data.materials.append(self.M[mat]); p.parent = grp
        # mounts
        if mount == 'swan':  # from the deck up and over the wing, holding it from above
            for s in (-1, 1):
                xm = s * span * 0.28
                zm = z - chord * 0.5
                base = self.top_at(xm, zm - 0.1) or (y - 0.3)
                pts = [(zm - 0.12, base - 0.01), (zm - 0.05, base + (y - base) * 0.6), (zm - 0.02, y + 0.1), (zm + 0.03, y + 0.09), (zm + 0.02, y + 0.02)]
                vs, fs = [], []
                for i, (zz, yy) in enumerate(pts):
                    for dx, dz in ((-0.008, -0.03), (0.008, -0.03), (0.008, 0.03), (-0.008, 0.03)):
                        vs.append((xm + dx, yy, zz + dz))
                for i in range(len(pts) - 1):
                    for q in range(4):
                        a0, a1 = i * 4 + q, i * 4 + (q + 1) % 4
                        fs.append([a0, a1, a1 + 4, a0 + 4])
                mesh_obj('WingMount', vs, fs, self.M['Gloss'], grp, smooth=False)
        else:  # pylons under the wing
            for s in (-1, 1):
                xm = s * span * pylon_x
                zm = z - chord * 0.4
                base = self.top_at(xm, zm) or (y - 0.3)
                p = prism('WingPylon', [(zm - 0.06, base - 0.02), (zm + 0.04, base - 0.02), (zm + 0.01, y + 0.02), (zm - 0.05, y + 0.02)], 'x', xm - pylon_w / 2, xm + pylon_w / 2)
                p.data.materials.append(self.M[mat if mount != 'body' else 'Paint']); p.parent = grp
                if pylon_w > 0.03:
                    bevel(p, 0.012, 2, 30)
        return grp

    def ducktail(self, u=0.02, h=0.05, out=0.04, mat='Paint', width=0.9):
        """a lip along the tail edge of the deck"""
        b = self.body
        z = b.z(u)
        hw = max(p[0] for p in b.section(u)[0]) * width
        vs, fs = [], []
        n = 14
        for i in range(n + 1):
            x = lerp(-hw, hw, i / n)
            yb = self.top_at(x, z + 0.06)
            if yb is None:
                yb = self.k('belt', u)
            k = 1 - abs(lerp(-1, 1, i / n)) ** 4 * 0.4
            vs += [(x, yb - 0.005, z + 0.1), (x, yb + h * k, z - out * 0.3), (x, yb + h * k * 0.8, z - out)]
        for i in range(n):
            o = i * 3
            fs += [[o, o + 3, o + 4, o + 1], [o + 1, o + 4, o + 5, o + 2]]
        ob = mesh_obj('Ducktail', vs, fs, self.M[mat], self.root)
        solidify(ob, 0.012, -1)
        return ob

    # ------------------------------------------------------------ small parts
    def mirrors(self, u, y_off=0.04, size=(0.17, 0.09, 0.11), stalk=0.12, mat='Paint', cap_mat=None):
        b = self.body
        z = b.z(u)
        belt = self.k('belt', u)
        x0 = self.side_at(belt + 0.02, z) or 0.9
        sx, sy, sz = size
        objs = []
        for s in (1, -1):
            # pod: a squashed rounded box, glass face to the rear
            bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1)
            pod = bpy.context.object
            pod.scale = (sx / 2, sz / 2, sy / 2)  # blender: x, y(= -car z), z(= car y)
            pod.location = bl(s * (x0 + stalk), belt + y_off + 0.05, z - 0.02)
            apply_all_t(pod)
            pod.data.materials.append(self.M[cap_mat or mat])
            pod.parent = self.root
            for p in pod.data.polygons:
                p.use_smooth = True
            st = prism('MirrorStalk', [(z - 0.03, belt + 0.0), (z + 0.03, belt + 0.0), (z + 0.01, belt + y_off + 0.05), (z - 0.04, belt + y_off + 0.05)], 'x', s * (x0 - 0.02), s * (x0 + stalk - sx * 0.3))
            st.data.materials.append(self.M['Trim' if mat == 'Paint' else mat])
            st.parent = self.root
            gl = mesh_obj('MirrorGlass', [(s * (x0 + stalk - sx * 0.4), belt + y_off + 0.02, z - 0.02 - sz * 0.32), (s * (x0 + stalk + sx * 0.42), belt + y_off + 0.02, z - 0.02 - sz * 0.32),
                                          (s * (x0 + stalk + sx * 0.42), belt + y_off + 0.08, z - 0.02 - sz * 0.32), (s * (x0 + stalk - sx * 0.4), belt + y_off + 0.08, z - 0.02 - sz * 0.32)],
                          [[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]], self.M['Chrome'], self.root)
            objs += [pod, st, gl]
        return objs

    def exhaust(self, positions, r=0.045, length=0.15, mat='Metal', shape='round', w=0.12, h=0.06):
        """tail pipes: positions = [(x, y)] at the tail; round tubes or oval/rect outlets"""
        objs = []
        for x, y in positions:
            z = self.rear_at(x, y)
            if z is None:
                z = self.body.z(0)
            if shape == 'round':
                t = lathe('Exhaust', [(r * 0.8, -length), (r * 0.82, 0.0), (r, 0.004), (r * 1.06, 0.01), (r * 0.82, 0.012), (r * 0.78, -0.03)], 32, self.M[mat])
                # lathe is about car x: rotate to point along -z
                t.rotation_euler = (0, 0, math.pi / 2)
                apply_all_t(t)
                t.location = bl(x, y, z + 0.005)
                apply_all_t(t)
                t.parent = self.root
                inner = lathe('ExhaustSoot', [(0.0, -0.02), (r * 0.79, -0.02)], 24, self.M['Trim'])
                inner.rotation_euler = (0, 0, math.pi / 2)
                apply_all_t(inner)
                inner.location = bl(x, y, z)
                apply_all_t(inner)
                inner.parent = self.root
                objs += [t, inner]
            else:
                ol = rounded_rect(w, h, h * (0.5 if shape == 'oval' else 0.15), 4, x, y)
                t = prism('Exhaust', ol, 'z', z - 0.025, z + length)
                t.data.materials.append(self.M[mat]); t.parent = self.root
                ol2 = rounded_rect(w - 0.012, h - 0.012, h * (0.5 if shape == 'oval' else 0.15) - 0.006, 4, x, y)
                i2 = prism('ExhaustSoot', ol2, 'z', z - 0.0255, z + length)
                i2.data.materials.append(self.M['Trim']); i2.parent = self.root
                objs += [t, i2]
        return objs

    def handle(self, u, y, w=0.11, h=0.022, flush=True):
        z = self.body.z(u)
        return self.panel('DoorHandle', [(z + w / 2, y - h / 2), (z + w / 2, y + h / 2), (z - w / 2, y + h / 2), (z - w / 2, y - h / 2)], 'x+', 'Trim' if flush else 'Chrome', 0.002, 0.004, mirror=True)

    def plate(self, where='rear', y=0.4, w=0.52, h=0.12):
        if where == 'rear':
            return self.panel('Plate', rounded_rect(w, h, 0.01, 2, 0, y), 'z-', 'Trim', 0.003)
        return self.panel('Plate', rounded_rect(w, h, 0.01, 2, 0, y), 'z+', 'Trim', 0.003)

    # ------------------------------------------------------------ interior
    def interior(self, u_dash, u_seat, floor=None, style='sport', seat_w=0.5, console=True, dash_mat='Alcantara', seat_mat='Leather', accent=True,
                 wheel='round', screen=True):
        """seats, dash, wheel, cluster, console, selector, door cards, floor — sized to the cabin"""
        b, M = self.body, self.M
        sill = self.k('sill', u_seat)
        fl = floor if floor is not None else sill + 0.06
        zs = b.z(u_seat)
        zd = b.z(u_dash)
        belt = self.k('belt', u_seat)
        roof = self.k('top', u_seat)
        hwc = (self.side_at(belt - 0.05, zs) or 0.85) - 0.06
        dx = min(0.4, hwc * 0.5)
        objs = []
        # floor / tub
        tub = prism('Floor', [(-hwc, fl - 0.02), (hwc, fl - 0.02), (hwc, fl), (-hwc, fl)], 'z', zs - 0.55, zd + 0.15)
        tub.data.materials.append(M['Alcantara']); tub.parent = self.root
        objs.append(tub)
        # rear bulkhead
        bh = prism('Bulkhead', [(-hwc, fl), (hwc, fl), (hwc * 0.9, belt + 0.05), (-hwc * 0.9, belt + 0.05)], 'z', zs - 0.58, zs - 0.55)
        bh.data.materials.append(M['Trim']); bh.parent = self.root
        objs.append(bh)
        # seats (bucket: cushion + back with bolsters), one per side
        seat_h = 0.12 if style == 'sport' else 0.2
        for s in (1, -1):
            x = s * dx
            cush = []
            sw = seat_w / 2
            prof = [(-sw, 0.07), (-sw * 0.85, 0.02), (sw * 0.85, 0.02), (sw, 0.07)] if style == 'sport' else [(-sw, 0.05), (-sw, 0.0), (sw, 0.0), (sw, 0.05)]
            c = prism('SeatCushion', [(x + a, fl + seat_h * 0.4 + bb) for a, bb in prof] + [(x + sw * 0.9, fl + seat_h * 0.4 + 0.1), (x - sw * 0.9, fl + seat_h * 0.4 + 0.1)], 'z', zs - 0.05, zs + 0.42)
            c.data.materials.append(M[seat_mat]); c.parent = self.root
            bevel(c, 0.03, 3, 30)
            back_h = min(0.68, roof - fl - seat_h - 0.14)
            bk_out = [(x - sw, 0.0), (x - sw * 0.92, back_h * 0.75), (x - sw * 0.6, back_h), (x + sw * 0.6, back_h), (x + sw * 0.92, back_h * 0.75), (x + sw, 0.0)]
            bk = prism('SeatBack', [(a, fl + seat_h * 0.4 + bb) for a, bb in bk_out], 'z', zs - 0.12, zs - 0.03)
            bk.data.materials.append(M[seat_mat]); bk.parent = self.root
            apply_rot_about(bk, bl(x, fl + seat_h * 0.4, zs - 0.07), math.radians(-14))
            bevel(bk, 0.025, 3, 30)
            if style == 'sport':
                for sg in (-1, 1):
                    bo = prism('Bolster', [(zs - 0.13, fl + seat_h * 0.4 + 0.05), (zs - 0.02, fl + seat_h * 0.4 + 0.05), (zs - 0.06, fl + seat_h * 0.4 + back_h * 0.7), (zs - 0.15, fl + seat_h * 0.4 + back_h * 0.7)],
                               'x', x + sg * sw * 0.86, x + sg * (sw * 0.86 + 0.06))
                    bo.data.materials.append(M['Accent' if accent else seat_mat]); bo.parent = self.root
                    apply_rot_about(bo, bl(x, fl + seat_h * 0.4, zs - 0.07), math.radians(-14))
                    bevel(bo, 0.02, 2, 30)
                    objs.append(bo)
            objs += [c, bk]
        # dashboard: a wide shelf under the screen base with a cowl over the cluster
        dash_y = self.k('belt', u_dash) - 0.02
        dz = zd - 0.05
        dash = prism('Dash', [(dz - 0.32, dash_y - 0.28), (dz - 0.1, dash_y - 0.3), (dz + 0.1, dash_y + 0.02), (dz - 0.18, dash_y + 0.04), (dz - 0.36, dash_y - 0.05)], 'x', -hwc, hwc)
        dash.data.materials.append(M[dash_mat]); dash.parent = self.root
        bevel(dash, 0.02, 2, 35)
        objs.append(dash)
        x = dx  # driver on the left (+x)
        hood = prism('ClusterHood', [(dz - 0.3, dash_y + 0.02), (dz - 0.14, dash_y + 0.03), (dz - 0.18, dash_y + 0.1), (dz - 0.3, dash_y + 0.08)], 'x', x - 0.15, x + 0.15)
        hood.data.materials.append(M[dash_mat]); hood.parent = self.root
        bevel(hood, 0.015, 2, 35)
        cl = mesh_obj('Cluster', [(x - 0.13, dash_y + 0.025, dz - 0.295), (x + 0.13, dash_y + 0.025, dz - 0.295), (x + 0.13, dash_y + 0.085, dz - 0.285), (x - 0.13, dash_y + 0.085, dz - 0.285)], [[0, 1, 2, 3]], M['Screen'], self.root)
        objs += [hood, cl]
        if screen:
            sc = mesh_obj('CentreScreen', [(-0.11, dash_y - 0.1, dz - 0.33), (0.11, dash_y - 0.1, dz - 0.33), (0.11, dash_y + 0.02, dz - 0.3), (-0.11, dash_y + 0.02, dz - 0.3)], [[0, 1, 2, 3]], M['Screen'], self.root)
            objs.append(sc)
        # steering wheel on a column toward the driver
        wz = dz - 0.52
        wy = dash_y - 0.06
        wr = 0.18
        ring = []
        segs = 32
        tube = 0.017
        vs, fs = [], []
        for i in range(segs):
            a = 2 * math.pi * i / segs
            cx, cy = x + wr * math.sin(a), wy + wr * math.cos(a) * (0.85 if wheel == 'flat' and math.cos(a) < -0.6 else 1)
            for j in range(8):
                bb = 2 * math.pi * j / 8
                vs.append((cx + tube * math.sin(a) * math.cos(bb), cy + tube * math.cos(a) * math.cos(bb), wz + tube * math.sin(bb)))
        for i in range(segs):
            for j in range(8):
                a0 = i * 8 + j
                a1 = i * 8 + (j + 1) % 8
                b0 = ((i + 1) % segs) * 8 + j
                b1 = ((i + 1) % segs) * 8 + (j + 1) % 8
                fs.append([a0, b0, b1, a1])
        sw = mesh_obj('SteeringWheel', vs, fs, M['Alcantara'], self.root)
        # tilt the wheel to face the driver (~20 deg)
        apply_rot_about(sw, bl(x, wy, wz), math.radians(20))
        objs.append(sw)
        hub = prism('WheelHub', rounded_rect(0.13, 0.09, 0.03, 3, x, wy - 0.01), 'z', wz - 0.02, wz + 0.04)
        hub.data.materials.append(M['Gloss']); hub.parent = self.root
        apply_rot_about(hub, bl(x, wy, wz), math.radians(20))
        for a in (math.pi / 2, -math.pi / 2, math.pi):
            sp = prism('WheelSpoke', [(x + 0.06 * math.sin(a) - 0.012 * math.cos(a), wy + 0.06 * math.cos(a) + 0.012 * math.sin(a)), (x + 0.06 * math.sin(a) + 0.012 * math.cos(a), wy + 0.06 * math.cos(a) - 0.012 * math.sin(a)),
                                      (x + wr * math.sin(a) + 0.012 * math.cos(a), wy + wr * math.cos(a) - 0.012 * math.sin(a)), (x + wr * math.sin(a) - 0.012 * math.cos(a), wy + wr * math.cos(a) + 0.012 * math.sin(a))], 'z', wz - 0.008, wz + 0.008)
            sp.data.materials.append(M['Metal']); sp.parent = self.root
            apply_rot_about(sp, bl(x, wy, wz), math.radians(20))
        col = prism('Column', rounded_rect(0.06, 0.06, 0.02, 2, x, wy - 0.03), 'z', wz + 0.03, dz - 0.25)
        col.data.materials.append(M['Trim']); col.parent = self.root
        objs.append(col)
        if console:
            cons = prism('Console', [(-0.1, fl), (0.1, fl), (0.09, dash_y - 0.22), (-0.09, dash_y - 0.22)], 'z', zs - 0.1, dz - 0.25)
            cons.data.materials.append(M['Gloss']); cons.parent = self.root
            bevel(cons, 0.012, 2, 35)
            sel = lathe('Selector', [(0.0, 0.07), (0.02, 0.065), (0.025, 0.03), (0.012, 0.0)], 16, M['Metal'])
            sel.rotation_euler = (0, math.pi / 2, 0)
            apply_all_t(sel)
            sel.location = bl(0, dash_y - 0.22, zs + 0.25)
            apply_all_t(sel)
            sel.parent = self.root
            objs += [cons, sel]
        # door cards
        for s in (1, -1):
            dcz0, dcz1 = zs - 0.3, zd - 0.25
            card = prism('DoorCard', [(dcz0, fl + 0.05), (dcz1, fl + 0.05), (dcz1, belt - 0.02), (dcz0, belt - 0.02)], 'x', s * (hwc - 0.0), s * (hwc + 0.04))
            card.data.materials.append(M['Alcantara']); card.parent = self.root
            arm = prism('ArmRest', [(dcz0 + 0.05, belt - 0.2), (dcz1 - 0.1, belt - 0.2), (dcz1 - 0.1, belt - 0.16), (dcz0 + 0.05, belt - 0.16)], 'x', s * (hwc - 0.06), s * hwc)
            arm.data.materials.append(M['Leather']); arm.parent = self.root
            objs += [card, arm]
        self.eye = (dx, fl + seat_h * 0.4 + 0.62, zs + 0.05)
        return objs


def apply_all_t(ob):
    ob.data.transform(ob.matrix_basis)
    ob.matrix_basis.identity()


def apply_rot_about(ob, pivot, ang):
    """rotate the mesh about a car-x axis through pivot (blender coords)"""
    from mathutils import Matrix
    ob.matrix_basis.identity()
    T = Matrix.Translation(pivot) @ Matrix.Rotation(ang, 4, 'X') @ Matrix.Translation(-pivot)
    ob.data.transform(T)
