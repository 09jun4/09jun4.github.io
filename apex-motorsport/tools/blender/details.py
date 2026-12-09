"""Detail parts, each its own mesh: lamps / grille / intakes / door handles projected onto the
shell (shrinkwrap, so they follow its curvature), splitter, side skirts, diffuser, mirrors,
exhausts, wing (node 'wing', pivot at its leading edge), and a basic cabin seen through the glass."""
import math
import bmesh
import bpy
from body import to_bl, apply_all


def _obj(name, bm, mat, parent):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    me.materials.append(mat)
    ob.parent = parent
    return ob


def _rounded_rect(w, h, r, n=6):
    """Outline (2D) of a rounded rectangle centred on 0."""
    r = min(r, w / 2, h / 2)
    pts = []
    for cx, cy, a0 in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for k in range(n + 1):
            a = math.radians(a0 + 90 * k / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def decal(name, outline, center, axis, shell, mat, parent, offset=0.003, thick=0.008, slant=0.0, grid=5):
    """A patch with this outline, projected onto the shell along `axis` ('+z' = from the front,
    '-z' from behind, '+x' from the right side…) and given some thickness."""
    bm = bmesh.new()
    cx, cy, cz = center
    # fill the outline with a fan of rings so the shrinkwrap has vertices inside to bend
    rings = []
    for k in range(grid + 1):
        t = k / grid
        rings.append([bm.verts.new((0, 0, 0)) for _ in outline])
        for v, (a, b) in zip(rings[-1], outline):
            a2, b2 = a * t, b * t + slant * a * t
            if axis in ('+z', '-z'):
                v.co = to_bl(cx + a2, cy + b2, cz + (0.6 if axis == '+z' else -0.6))
            else:
                s = 1 if axis == '+x' else -1
                v.co = to_bl(cx + s * 0.6, cy + b2, cz + a2)
    c = rings[0][0]
    for v in rings[0][1:]:
        bm.verts.remove(v)
    rings[0] = [c] * len(outline)
    m = len(outline)
    for k in range(grid):
        for i in range(m):
            q = [rings[k][i], rings[k][(i + 1) % m], rings[k + 1][(i + 1) % m], rings[k + 1][i]]
            if q[0] is q[1]:
                try:
                    bm.faces.new((q[0], q[2], q[3]))
                except ValueError:
                    pass
            else:
                bm.faces.new(q)
    ob = _obj(name, bm, mat, parent)
    sw = ob.modifiers.new('wrap', 'SHRINKWRAP')
    sw.target, sw.wrap_method, sw.offset = shell, 'PROJECT', offset
    sw.use_project_x = axis.endswith('x')
    sw.use_project_z = axis.endswith('z')  # Blender axes: car z (forward) is Blender -Y
    if axis.endswith('z'):
        sw.use_project_z, sw.use_project_y = False, True
    sw.use_negative_direction = sw.use_positive_direction = True
    so = ob.modifiers.new('thick', 'SOLIDIFY')
    so.thickness, so.offset = thick, 1
    apply_all(ob)
    # a patch that missed the body (shape too low / too far round) stays floating: drop it
    if any(not shell.closest_point_on_mesh(v.co)[0] or (shell.closest_point_on_mesh(v.co)[1] - v.co).length > 0.03 for v in list(ob.data.vertices)[::7]):
        bpy.data.objects.remove(ob)
        return None
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


def _box(name, size, loc, mat, parent, bevel=0.01, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=to_bl(*loc), rotation=rot)
    ob = bpy.context.object
    ob.name = name
    ob.scale = (size[0], size[2], size[1])
    bpy.ops.object.transform_apply(scale=True, rotation=True, location=False)
    if bevel:
        bv = ob.modifiers.new('bevel', 'BEVEL')
        bv.width, bv.segments = bevel, 3
        apply_all(ob)
    ob.data.materials.append(mat)
    ob.parent = parent
    return ob


def plate(name, outline_xz, y, thick, mat, parent):
    """Flat plate from an outline in the ground plane (car x, z), extruded down by thick."""
    bm = bmesh.new()
    top = [bm.verts.new(to_bl(x, y, z)) for x, z in outline_xz]
    bot = [bm.verts.new(to_bl(x, y - thick, z)) for x, z in outline_xz]
    bm.faces.new(top)
    bm.faces.new(list(reversed(bot)))
    n = len(top)
    for i in range(n):
        bm.faces.new((top[i], bot[i], bot[(i + 1) % n], top[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _obj(name, bm, mat, parent)


def aerofoil(chord, thick, n=24):
    """NACA-00xx-ish symmetric section with a little camber (2D, x along chord)."""
    up, lo = [], []
    for i in range(n + 1):
        x = (1 - math.cos(math.pi * i / n)) / 2
        t = 5 * thick * (0.2969 * math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
        cam = 0.06 * thick * 4 * x * (1 - x) * 4
        up.append((x * chord, (cam + t) * chord))
        lo.append((x * chord, (cam - t) * chord))
    return up + list(reversed(lo[1:-1]))


def build(spec, sh, shell, M, parent):
    L, W, H = spec['length'], spec['width'], spec['height']
    parts = []
    nose, tail = sh.at(0.985), sh.at(0.015)
    sty = spec['style']

    # head lamps: slanted rounded slots on the nose corners; tail lamps: wide strips
    hl = sh.at(0.93)
    for side in (-1, 1):
        k = "R" if side > 0 else "L"
        hc, tc = (side * W * 0.27, hl['top'] - 0.08, L / 2), (side * W * 0.3, tail['top'] - 0.1, -L / 2)
        parts.append(decal(f'HeadBezel_{k}', _rounded_rect(0.42, 0.13, 0.05), hc, '+z', shell, M['Trim'], parent, offset=0.002, thick=0.004))
        parts.append(decal(f'HeadLamp_{k}', _rounded_rect(0.34, 0.07, 0.03), hc, '+z', shell, M['HeadLight'], parent, offset=0.006, thick=0.004))
        parts.append(decal(f'TailBezel_{k}', _rounded_rect(0.5, 0.12, 0.04), tc, '-z', shell, M['Trim'], parent, offset=0.002, thick=0.004))
        parts.append(decal(f'TailLamp_{k}', _rounded_rect(0.44, 0.08, 0.035), tc, '-z', shell, M['Brake'], parent, offset=0.006, thick=0.004))
    # main grille + lower intakes
    gw = W * (0.36 if sty in ('sedan', 'hatch', 'coupe', 'dragster') else 0.5)
    parts.append(decal('Grille', _rounded_rect(gw, 0.15, 0.04), (0, max(0.27, nose['top'] * 0.5), L / 2), '+z', shell, M['Grille'], parent, thick=0.004))
    for side in (-1, 1):
        parts.append(decal(f'Intake_{side}', _rounded_rect(0.24, 0.09, 0.03), (side * W * 0.33, 0.14 * H + 0.1, L / 2), '+z', shell, M['Grille'], parent, thick=0.004))
    # mid / rear engine: side air intakes behind the doors
    if sty == 'gt-mid':
        u = sh.g0 + 0.02
        s = sh.at(u)
        for side in (-1, 1):
            parts.append(decal(f'SideIntake_{side}', _rounded_rect(0.42, 0.16, 0.06), (side * W / 2, s['belt'] - 0.2, s['z']), '+x' if side > 0 else '-x', shell, M['Grille'], parent, thick=0.004))
    # door handles
    dz = sh.at((sh.g0 + sh.g1) / 2 - 0.02)
    for side in (-1, 1):
        parts.append(decal(f'Handle_{side}', _rounded_rect(0.14, 0.025, 0.012), (side * W / 2, dz['belt'] - 0.07, dz['z']), '+x' if side > 0 else '-x', shell, M['Satin'], parent, offset=0.004, thick=0.006, grid=4))

    # splitter, skirts, diffuser (carbon)
    us = [0.86 + 0.14 * k / 16 for k in range(17)]
    out = [(sh.at(u)['hw'] * 0.96, sh.at(u)['z'] + 0.03) for u in us]
    outline = out + [(-x, z) for x, z in reversed(out)]
    parts.append(plate('Splitter', outline, 0.14 * H - 0.005, 0.014, M['Carbon'], parent))
    wbF, wbR = spec['wheelbase'] / 2 - spec['tireF']['r'] * 1.15, -spec['wheelbase'] / 2 + spec['tireR']['r'] * 1.15
    for side in (-1, 1):
        mid = sh.at(0.5)
        parts.append(_box(f'Skirt_{side}', (0.05, 0.07, wbF - wbR), (side * (mid['hw'] - 0.01), 0.14 * H + 0.01, (wbF + wbR) / 2), M['Carbon'], parent, bevel=0.012))
    us = [0.0 + 0.1 * k / 10 for k in range(11)]
    out = [(sh.at(u)['hw'] * 0.92, sh.at(u)['z'] - 0.02) for u in us]
    parts.append(plate('Diffuser', out + [(-x, z) for x, z in reversed(out)], 0.14 * H - 0.004, 0.012, M['Carbon'], parent))
    for k in range(-2, 3):
        parts.append(_box(f'Fin_{k}', (0.008, 0.09, 0.32), (k * W * 0.14, 0.14 * H - 0.05, -L / 2 + 0.2), M['Carbon'], parent, bevel=0.002))

    # mirrors at the base of the A-pillar
    a = sh.at(sh.g1 - 0.05)
    for side in (-1, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1, location=to_bl(side * (a['hw'] * 0.86 + 0.09), a['belt'] + 0.07, a['z']))
        mob = bpy.context.object
        mob.name = f'Mirror_{side}'
        mob.scale = (0.085, 0.06, 0.05)  # Blender (x, y=back, z=up)
        bpy.ops.object.transform_apply(scale=True)
        mob.data.materials.append(M['Paint'])
        mob.parent = parent
        for p in mob.data.polygons:
            p.use_smooth = True
        parts.append(mob)
        parts.append(_box(f'MirrorArm_{side}', (0.09, 0.022, 0.035), (side * (a['hw'] * 0.86 + 0.03), a['belt'] + 0.045, a['z'] + 0.01), M['Trim'], parent, bevel=0.006))
        parts.append(decal(f'MirrorGlass_{side}', _rounded_rect(0.13, 0.08, 0.03), (side * (a['hw'] * 0.86 + 0.09), a['belt'] + 0.07, a['z'] - 0.3), '-z', mob, M['Chrome'], parent, offset=0.001, thick=0.002, grid=3))

    # exhausts: 2 tips, 4 for V8 / V10 / V12 GT cars
    n = 4 if spec['cylinders'] >= 8 and spec['category'] == 'gt' else 2
    for k in range(n):
        x = (k - (n - 1) / 2) * (0.13 if n == 4 else W * 0.5)
        bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.045, depth=0.16, location=to_bl(x, 0.24, -L / 2 + 0.05), rotation=(math.pi / 2, 0, 0))
        e = bpy.context.object
        e.name = f'Exhaust_{k}'
        so = e.modifiers.new('wall', 'SOLIDIFY')
        so.thickness = 0.004
        bpy.ops.object.mode_set(mode='OBJECT')
        bm = bmesh.new()
        bm.from_mesh(e.data)
        bmesh.ops.delete(bm, geom=[f for f in bm.faces if len(f.verts) > 4], context='FACES')  # open tube
        bm.to_mesh(e.data)
        bm.free()
        apply_all(e)
        e.data.materials.append(M['Chrome'])
        e.parent = parent
        parts.append(e)

    # rear wing: node 'wing' pivots on its leading edge (the game turns it by the wing setting)
    if spec['wing']:
        wy = tail['top'] + 0.26
        wing = bpy.data.objects.new('wing', None)
        bpy.context.collection.objects.link(wing)
        wing.location = to_bl(0, wy, -L / 2 + 0.42)
        wing.parent = parent
        prof = aerofoil(0.3, 0.12)
        bm = bmesh.new()
        span = W * 0.92
        rows = [[bm.verts.new((x, -(-c), y)) for c, y in prof] for x in (-span / 2, span / 2)]
        for r in rows:
            for v in r:
                v.co = (v.co.x, v.co.y, v.co.z)
        n2 = len(prof)
        for i in range(n2):
            bm.faces.new((rows[0][i], rows[0][(i + 1) % n2], rows[1][(i + 1) % n2], rows[1][i]))
        bm.faces.new(list(reversed(rows[0])))
        bm.faces.new(rows[1])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        blade = _obj('WingBlade', bm, M['Carbon'], wing)
        for p in blade.data.polygons:
            p.use_smooth = True
        parts.append(blade)
        for side in (-1, 1):
            ep = _box(f'Endplate_{side}', (0.008, 0.16, 0.36), (0, 0, 0), M['Carbon'], wing, bevel=0.003)
            ep.location = (side * span / 2, 0.15, -0.02)
            parts.append(ep)
            st = _box(f'WingStand_{side}', (0.012, 0.26, 0.12), (side * W * 0.27, tail['top'] + 0.12, -L / 2 + 0.5), M['Satin'], parent, bevel=0.004)
            parts.append(st)

    # cabin: two seats, dash, wheel (seen through the glass)
    c = sh.at((sh.g0 + sh.g1) / 2)
    floor = 0.14 * H + 0.12
    for side in (-1, 1):
        parts.append(_box(f'Seat_{side}', (0.5, 0.12, 0.5), (side * W * 0.2, floor + 0.06, c['z'] - 0.1), M['Leather'], parent, bevel=0.04))
        parts.append(_box(f'SeatBack_{side}', (0.48, 0.62, 0.12), (side * W * 0.2, floor + 0.38, c['z'] - 0.38), M['Leather'], parent, bevel=0.04, rot=(-0.25, 0, 0)))
    d = sh.at(sh.g1 - 0.06)
    parts.append(_box('Dash', (W * 0.8, 0.16, 0.38), (0, d['belt'] - 0.02, d['z']), M['Interior'], parent, bevel=0.03))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.18, minor_radius=0.018, location=to_bl(-W * 0.2, d['belt'] - 0.02, d['z'] - 0.3), rotation=(math.radians(70), 0, 0))
    sw = bpy.context.object
    sw.name = 'SteeringWheel'
    sw.data.materials.append(M['Interior'])
    sw.parent = parent
    parts.append(sw)
    return [p for p in parts if p]
