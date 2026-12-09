"""Car body shell: a quad control cage lofted from the side profile (roof line, beltline under
the windows) and a plan-view width, smoothed with Catmull-Clark subdivision, then real wheel
arches (boolean) and inset window frames. Original generic designs per style.

Car frame used here: x right, y up, z forward; ground y = 0; wheelbase centre z = 0.
Blender: (x, y, z)car → (x, -z, y)  so the glTF export ends up +Z forward, +Y up."""
import math
import bmesh
import bpy

# side profiles: [z (0 = rear … 1 = front), y] normalised by length / height (same silhouettes as
# the in-game fallback in src/render/VehicleView.ts)
PROFILES = {
    'gt-mid': {'body': [[0, 0.3], [0.02, 0.62], [0.12, 0.68], [0.3, 0.72], [0.36, 0.86], [0.6, 1.0], [0.74, 0.72], [0.88, 0.58], [0.98, 0.42], [1, 0.26]],
               'glass': [[0.36, 0.86], [0.44, 0.97], [0.6, 1.0], [0.74, 0.72], [0.6, 0.8], [0.44, 0.86]]},
    'gt-front': {'body': [[0, 0.32], [0.02, 0.64], [0.1, 0.7], [0.22, 0.86], [0.42, 1.0], [0.55, 0.96], [0.63, 0.72], [0.9, 0.62], [1, 0.42]],
                 'glass': [[0.22, 0.86], [0.42, 1.0], [0.55, 0.96], [0.63, 0.72], [0.45, 0.82]]},
    'coupe': {'body': [[0, 0.3], [0.01, 0.6], [0.12, 0.66], [0.24, 0.8], [0.4, 1.0], [0.6, 0.98], [0.72, 0.66], [0.96, 0.56], [1, 0.36]],
              'glass': [[0.24, 0.8], [0.4, 1.0], [0.6, 0.98], [0.72, 0.66], [0.5, 0.7]]},
    'sedan': {'body': [[0, 0.32], [0.01, 0.62], [0.15, 0.66], [0.26, 0.92], [0.36, 1.0], [0.62, 1.0], [0.74, 0.66], [0.96, 0.58], [1, 0.38]],
              'glass': [[0.26, 0.92], [0.36, 1.0], [0.62, 1.0], [0.74, 0.66], [0.5, 0.68]]},
    'hatch': {'body': [[0, 0.3], [0.02, 0.9], [0.12, 1.0], [0.6, 0.98], [0.74, 0.66], [0.96, 0.56], [1, 0.36]],
              'glass': [[0.03, 0.88], [0.12, 1.0], [0.6, 0.98], [0.74, 0.66], [0.3, 0.7]]},
    'dragster': {'body': [[0, 0.3], [0.02, 0.6], [0.2, 0.7], [0.35, 0.95], [0.55, 0.95], [0.68, 0.64], [0.98, 0.5], [1, 0.3]],
                 'glass': [[0.35, 0.95], [0.55, 0.95], [0.68, 0.64], [0.5, 0.7]]},
}
FLOOR = 0.14  # sill height / body height
MAT = {'Paint': 0, 'Glass': 1, 'Trim': 2}


def to_bl(x, y, z):
    return (x, -z, y)


def pl(pts, x):
    if x <= pts[0][0]:
        return pts[0][1]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        if x <= x1:
            return y0 + (y1 - y0) * (x - x0) / ((x1 - x0) or 1)
    return pts[-1][1]


def smooth(a, passes):
    for _ in range(passes):
        a[1:-1] = [(a[i - 1] + 2 * a[i] + a[i + 1]) / 4 for i in range(1, len(a) - 1)]


class Shape:
    """Profile lines sampled along the car: half width, roof and belt heights at u."""

    def __init__(s, spec, n=40):
        s.spec, s.n = spec, n
        prof = PROFILES[spec['style']]
        L, H, W = spec['length'], spec['height'], spec['width']
        s.L, s.H, s.W = L, H, W
        s.g0 = min(p[0] for p in prof['glass'])
        s.g1 = max(p[0] for p in prof['glass'])
        top = prof['body']
        lower = sorted([p for p in prof['glass'] if abs(pl(top, p[0]) - p[1]) > 0.02 or p[0] in (s.g0, s.g1)])
        s.wheels = [(spec['wheelbase'] / 2, spec['tireF']['r']), (-spec['wheelbase'] / 2, spec['tireR']['r'])]
        s.u, s.hw, s.top, s.belt = [], [], [], []
        for i in range(n + 1):
            u = 0.5 - 0.5 * math.cos(math.pi * i / n)
            z, e = (u - 0.5) * L, abs(2 * u - 1) * 0.985
            w = W / 2 * (1 - e ** 4) ** 0.25
            for wz, r in s.wheels:  # fender flares over the wheels
                w += 0.03 * math.exp(-((z - wz) / (r * 1.3)) ** 2)
            t = pl(top, u) * H
            s.u.append(u); s.hw.append(w); s.top.append(t)
            s.belt.append(min(t, pl(lower, u) * H) if s.g0 < u < s.g1 else t)
        smooth(s.top, 1); smooth(s.belt, 1)

    def at(s, u):
        i = max(0, min(s.n - 1, next((k for k in range(s.n) if s.u[k + 1] >= u), s.n - 1)))
        t = max(0.0, min(1.0, (u - s.u[i]) / ((s.u[i + 1] - s.u[i]) or 1)))
        lerp = lambda a: a[i] + (a[i + 1] - a[i]) * t
        return {'hw': lerp(s.hw), 'top': lerp(s.top), 'belt': lerp(s.belt), 'z': (u - 0.5) * s.L}


def section(sh, i):
    """One side of station i, bottom centre → roof centre, and how much cabin there is (0…1)."""
    H, w = sh.H, sh.hw[i]
    yb, yt = FLOOR * H, sh.top[i]
    yl = min(sh.belt[i], yt)
    c = max(0.0, min(1.0, (yt - yl) / (0.12 * H)))
    lerp = lambda a, b, t: a + (b - a) * t
    deck = [(w * 0.8, yl + 0.01 * H), (w * 0.6, yl + 0.022 * H), (w * 0.45, yl + 0.027 * H), (w * 0.25, yl + 0.031 * H), (0, yl + 0.033 * H)]
    cab = [(w * 0.82, yl + 0.006 * H), (w * 0.74, lerp(yl, yt, 0.5)), (w * 0.64, yt - 0.03 * H), (w * 0.34, yt), (0, yt + 0.008 * H)]
    pts = [(0, yb), (w * 0.9, yb), (w * 0.99, yb + 0.05 * H), (w, lerp(yb, yl, 0.45)), (w * 0.985, yl - 0.045 * H), (w * 0.93, yl)]
    pts += [(lerp(d[0], k[0], c), lerp(d[1], k[1], c)) for d, k in zip(deck, cab)]
    out = [list(pts[0])]
    for p in pts[1:]:
        out.append([p[0], max(p[1], out[-1][1] + 0.003)])
    return out, c


def cage(spec, name='Body'):
    """The control cage mesh (quads + n-gon caps) with per-face materials and a creased shoulder."""
    sh = Shape(spec)
    side_n = len(section(sh, 0)[0])  # 10 points: centre-bottom … centre-roof
    ring_n = side_n * 2 - 2
    bm = bmesh.new()
    rings, cabin = [], []
    for i in range(sh.n + 1):
        pts, c = section(sh, i)
        z = (sh.u[i] - 0.5) * sh.L
        ring = pts + [(-x, y) for x, y in reversed(pts[1:-1])]
        rings.append([bm.verts.new(to_bl(x, y, z)) for x, y in ring])
        cabin.append(c)
    seg = lambda k: k if k < side_n - 1 else ring_n - 1 - k
    slope = lambda i: abs(sh.top[min(sh.n, i + 1)] - sh.top[max(0, i - 1)]) / (sh.u[min(sh.n, i + 1)] - sh.u[max(0, i - 1)])
    b_pillar = (sh.g0 + sh.g1) / 2 if spec['style'] in ('sedan', 'hatch') else -1
    for i in range(sh.n):
        um = (sh.u[i] + sh.u[i + 1]) / 2
        cab = min(cabin[i], cabin[i + 1]) > 0.5
        pillar = um < sh.g0 + 0.04 or um > sh.g1 - 0.035 or abs(um - b_pillar) < 0.018
        for k in range(ring_n):
            a, b = rings[i][k], rings[i][(k + 1) % ring_n]
            c2, d = rings[i + 1][(k + 1) % ring_n], rings[i + 1][k]
            f = bm.faces.new((a, b, c2, d))
            j = seg(k)
            glass = cab and ((j in (6, 7) and not pillar) or (j in (8, 9) and slope(i) > 0.45 * sh.H and sh.g0 + 0.03 < um < sh.g1 - 0.015))
            f.material_index = MAT['Glass'] if glass else MAT['Paint']
    bm.faces.new(list(reversed(rings[0])))  # tail cap
    bm.faces.new(rings[-1])  # nose cap
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    # shoulder character line: crease the longitudinal edges at the shoulder point (index 5)
    # character lines: crease the longitudinal edges at sill, shoulder, glass base and roof edge,
    # and the cap outlines so nose and tail keep a face instead of turning into a soap bar
    crease = bm.edges.layers.float.new('crease_edge')
    for i in range(sh.n):
        for k, v in ((2, 0.5), (5, 0.75), (6, 0.7 if min(cabin[i], cabin[i + 1]) > 0.5 else 0.3), (8, 0.55)):
            for kk in (k, ring_n - k):
                e = bm.edges.get((rings[i][kk], rings[i + 1][kk]))
                if e:
                    e[crease] = v
    for ring in (rings[0], rings[-1]):
        for k in range(ring_n):
            e = bm.edges.get((ring[k], ring[(k + 1) % ring_n]))
            if e:
                e[crease] = 0.7
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob, sh


def apply_all(ob):
    """Bake the modifier stack into the mesh (no operator context needed)."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    bpy.data.meshes.remove(old)


def wheel_arches(ob, sh, spec):
    """Cut round arches into the fenders and line them (the wheels come from the game)."""
    cutters = []
    for (wz, r), track, tw in ((sh.wheels[0], spec['trackFront'], spec['tireF']['w']), (sh.wheels[1], spec['trackRear'], spec['tireR']['w'])):
        R = r * 1.13
        inner = track / 2 - tw / 2 - 0.06
        for side in (-1, 1):
            depth = sh.W / 2 + 0.3 - inner
            bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=R, depth=depth, location=to_bl(side * (inner + depth / 2), r, wz), rotation=(0, math.pi / 2, 0))
            cutters.append(bpy.context.object)
    for c in cutters:
        m = ob.modifiers.new('arch', 'BOOLEAN')
        m.operation, m.solver, m.object = 'DIFFERENCE', 'EXACT', c
        apply_all(ob)
    for c in cutters:
        bpy.data.objects.remove(c)


def window_frames(ob):
    """Inset the glass faces: the rim becomes black trim and the glass sits 6 mm in."""
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    glass = [f for f in bm.faces if f.material_index == MAT['Glass']]
    res = bmesh.ops.inset_region(bm, faces=glass, thickness=0.018, depth=-0.006, use_even_offset=True)
    for f in res['faces']:
        f.material_index = MAT['Trim']
    bm.to_mesh(ob.data)
    bm.free()


def build(spec, mats):
    ob, sh = cage(spec)
    for name in ('Paint', 'Glass', 'Trim'):
        ob.data.materials.append(mats[name])
    sub = ob.modifiers.new('subd', 'SUBSURF')
    sub.levels = sub.render_levels = 2
    apply_all(ob)
    wheel_arches(ob, sh, spec)
    window_frames(ob)
    # game budget: half the triangles (collapse keeps the silhouette; 8 cars share a phone GPU)
    dec = ob.modifiers.new('budget', 'DECIMATE')
    dec.ratio = 0.5
    apply_all(ob)
    for p in ob.data.polygons:
        p.use_smooth = True
    wn = ob.modifiers.new('wn', 'WEIGHTED_NORMAL')
    wn.keep_sharp = True
    return ob, sh
