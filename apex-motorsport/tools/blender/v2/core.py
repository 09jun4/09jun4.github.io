"""Shared helpers for the v2 car builds.

Car frame: x right... (x = left/right, y up, z forward), ground y = 0, wheelbase centre z = 0.
Blender: car (x, y, z) -> (x, -z, y); the glTF export (+Y up) turns that back into car axes."""
import math
import bmesh
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def bl(x, y, z):
    return Vector((x, -z, y))


def car(v):
    return (v.x, v.z, -v.y)


def link(ob, parent=None):
    bpy.context.collection.objects.link(ob)
    if parent:
        ob.parent = parent
    return ob


def mesh_obj(name, verts, faces, mat=None, parent=None, smooth=True):
    """verts in car frame"""
    me = bpy.data.meshes.new(name)
    me.from_pydata([bl(*v) for v in verts], [], faces)
    me.validate()
    if mat:
        me.materials.append(mat)
    ob = link(bpy.data.objects.new(name, me), parent)
    for p in me.polygons:
        p.use_smooth = smooth
    return ob


def apply_all(ob):
    """Bake the modifier stack into the mesh."""
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    bpy.data.meshes.remove(old)


def subsurf(ob, levels=2, apply=True):
    m = ob.modifiers.new('subd', 'SUBSURF')
    m.levels = m.render_levels = levels
    if apply:
        apply_all(ob)


def bevel(ob, width=0.004, segments=2, angle=30, apply=True):
    m = ob.modifiers.new('bevel', 'BEVEL')
    m.width, m.segments, m.limit_method = width, segments, 'ANGLE'
    m.angle_limit = math.radians(angle)
    m.harden_normals = False
    if apply:
        apply_all(ob)


def solidify(ob, t, offset=-1, apply=True):
    m = ob.modifiers.new('solid', 'SOLIDIFY')
    m.thickness, m.offset = t, offset
    m.use_even_offset = True
    if apply:
        apply_all(ob)


def boolean(ob, cutter, op='DIFFERENCE', remove=True):
    m = ob.modifiers.new('bool', 'BOOLEAN')
    m.operation, m.solver, m.object = op, 'EXACT', cutter
    m.material_mode = 'TRANSFER'  # cutter faces keep the cutter's material (dark intake walls)
    apply_all(ob)
    if remove:
        bpy.data.objects.remove(cutter)


def mirror_x(ob, apply=True):
    m = ob.modifiers.new('mir', 'MIRROR')
    m.use_axis = (True, False, False)
    m.use_clip = False
    if apply:
        apply_all(ob)


def shade(ob, smooth=True, auto=None):
    for p in ob.data.polygons:
        p.use_smooth = smooth
    if auto is not None:
        # weighted normals keep flat panels flat next to rounded edges
        m = ob.modifiers.new('wn', 'WEIGHTED_NORMAL')
        m.keep_sharp = True
        apply_all(ob)


def set_mat(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat)
    for p in ob.data.polygons:
        p.material_index = 0


def join(obs, name):
    """join meshes (all must exist); returns the merged object"""
    obs = [o for o in obs if o]
    if len(obs) == 1:
        obs[0].name = name
        return obs[0]
    ctx = {'active_object': obs[0], 'selected_editable_objects': obs, 'selected_objects': obs}
    with bpy.context.temp_override(**ctx):
        bpy.ops.object.join()
    obs[0].name = name
    return obs[0]


def flip(ob):
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()


def transform(ob):
    """bake object transform into the mesh"""
    ob.data.transform(ob.matrix_basis)
    ob.matrix_basis.identity()


# ---------------------------------------------------------------- curves and profiles

def catmull(pts, t):
    """Catmull-Rom through pts [(u, value)...] at u = t (clamped, monotone-ish)"""
    if t <= pts[0][0]:
        return pts[0][1]
    if t >= pts[-1][0]:
        return pts[-1][1]
    for i in range(len(pts) - 1):
        if pts[i + 1][0] >= t:
            break
    p0 = pts[max(0, i - 1)]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[min(len(pts) - 1, i + 2)]
    s = (t - p1[0]) / ((p2[0] - p1[0]) or 1)
    # tangents scaled to the segment length (non-uniform knots)
    h = p2[0] - p1[0]
    m1 = (p2[1] - p0[1]) / ((p2[0] - p0[0]) or 1) * h
    m2 = (p3[1] - p1[1]) / ((p3[0] - p1[0]) or 1) * h
    # limit overshoot
    lo, hi = min(p1[1], p2[1]), max(p1[1], p2[1])
    s2, s3 = s * s, s * s * s
    v = (2 * s3 - 3 * s2 + 1) * p1[1] + (s3 - 2 * s2 + s) * m1 + (-2 * s3 + 3 * s2) * p2[1] + (s3 - s2) * m2
    span = hi - lo
    return max(lo - 0.15 * span, min(hi + 0.15 * span, v))


def lerp(a, b, t):
    return a + (b - a) * t


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / ((e1 - e0) or 1e-9)))
    return t * t * (3 - 2 * t)


def bump(x, c, w):
    return math.exp(-((x - c) / w) ** 2)


# ---------------------------------------------------------------- surface projection

class Surface:
    """Ray casts onto an (evaluated) object's surface, in the car frame."""

    def __init__(self, ob):
        dg = bpy.context.evaluated_depsgraph_get()
        self.tree = BVHTree.FromObject(ob, dg)

    def hit(self, p, d, far=6.0):
        """first hit from car-frame point p along car-frame direction d -> (point, normal) in car frame"""
        o = bl(*p)
        dv = bl(*d) - bl(0, 0, 0)
        loc, nrm, _, dist = self.tree.ray_cast(o, dv.normalized(), far)
        if loc is None:
            return None
        return car(loc), car(nrm)


def fill_outline(outline, res=0.012):
    """Triangulated planar fill of a 2D outline (list of (a, b)), with interior points so it can
    bend onto a curved surface. Returns (verts2d, faces)."""
    bm = bmesh.new()
    vs = [bm.verts.new((a, b, 0)) for a, b in outline]
    bm.faces.new(vs)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    # refine: subdivide long edges until all are short
    for _ in range(6):
        long = [e for e in bm.edges if e.calc_length() > res * 2.2]
        if not long:
            break
        bmesh.ops.subdivide_edges(bm, edges=long, cuts=1, use_grid_fill=False)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
    bmesh.ops.beautify_fill(bm, faces=bm.faces[:], edges=bm.edges[:])
    v2 = [(v.co.x, v.co.y) for v in bm.verts]
    idx = {v: i for i, v in enumerate(bm.verts)}
    faces = [[idx[v] for v in f.verts] for f in bm.faces]
    boundary = [idx[v] for v in bm.verts if any(e.is_boundary for e in v.link_edges)]
    bm.free()
    return v2, faces, boundary


def decal(name, surf, outline, axis, mat, lift=0.003, depth=0.0, parent=None, mirror=False, res=0.012, bulge=0.0):
    """A panel shaped by a 2D outline, projected onto the body along `axis`:
    axis 'z+' looks from the front (outline in (x, y)), 'z-' from the rear, 'x+' from the right side
    (outline in (z, y)), 'y-' from above (outline in (x, z)). lift = offset off the surface,
    depth = thickness pushed outward (a raised lens/panel), bulge = extra dome in the middle."""
    v2, faces, boundary = fill_outline(outline, res)
    verts = []
    bset = set(boundary)
    # distance to the rim for the dome
    import math as _m
    for i, (a, b) in enumerate(v2):
        if axis[0] == 'z':
            s = 1 if axis[1] == '+' else -1
            p, d = (a, b, s * 6), (0, 0, -s)
        elif axis[0] == 'x':
            s = 1 if axis[1] == '+' else -1
            p, d = (s * 4, b, a), (-s, 0, 0)
        else:
            p, d = (a, 4, b), (0, -1, 0)
        h = surf.hit(p, d, 12)
        if h is None:
            verts.append(None)
            continue
        (hx, hy, hz), (nx, ny, nz) = h
        dome = 0.0
        if bulge and i not in bset:
            md = min(_m.hypot(a - v2[j][0], b - v2[j][1]) for j in boundary)
            dome = bulge * min(1.0, md / 0.03)
        off = lift + dome
        verts.append((hx + nx * off, hy + ny * off, hz + nz * off))
    if axis[0] == 'x':
        # side panels: rays through an arch or intake hit something deep inside -> treat as a miss
        xs = sorted(abs(v[0]) for v in verts if v is not None)
        if xs:
            lim = xs[int(len(xs) * 0.95)] - 0.16
            verts = [v if v is not None and abs(v[0]) > lim else None for v in verts]
    faces = [f for f in faces if all(verts[i] is not None for i in f)]
    if not faces:
        return None
    used = sorted({i for f in faces for i in f})
    remap = {o: n for n, o in enumerate(used)}
    verts = [verts[i] for i in used]
    faces = [[remap[i] for i in f] for f in faces]
    ob = mesh_obj(name, verts, faces, mat, parent)
    # face the decal the same way as the body under it (the outline's winding is arbitrary)
    p0 = ob.data.polygons[0]
    sn = surf.hit(car(p0.center + p0.normal * 0.05), car(-p0.normal + Vector((0, 0, 0))), 0.2) or surf.hit(car(p0.center - p0.normal * 0.05), car(p0.normal), 0.2)
    if sn and Vector(bl(*sn[1])).dot(p0.normal) < 0:
        flip(ob)
    if depth:
        solidify(ob, depth, offset=1)
    if mirror:
        mirror_x(ob)
    return ob


def prism(name, outline, axis, near, far, parent=None):
    """An extruded outline (a cutter for intakes / vents): outline in the plane across `axis`,
    from coordinate `near` to `far` along it."""
    n = len(outline)
    vs = []
    for c in (near, far):
        for a, b in outline:
            if axis == 'z':
                vs.append((a, b, c))
            elif axis == 'x':
                vs.append((c, b, a))
            else:
                vs.append((a, c, b))
    faces = [list(range(n)), list(range(2 * n - 1, n - 1, -1))]
    faces += [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    ob = mesh_obj(name, vs, faces, None, parent, smooth=False)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()
    return ob


def rounded_rect(w, h, r, n=4, cx=0.0, cy=0.0):
    pts = []
    r = min(r, w / 2, h / 2)
    for k, (ox, oy) in enumerate(((w / 2 - r, h / 2 - r), (-w / 2 + r, h / 2 - r), (-w / 2 + r, -h / 2 + r), (w / 2 - r, -h / 2 + r))):
        for j in range(n + 1):
            a = math.pi / 2 * (k + j / n)
            pts.append((cx + ox + r * math.cos(a), cy + oy + r * math.sin(a)))
    return pts


def poly_smooth(pts, iters=2):
    """Chaikin corner cutting of a closed outline"""
    for _ in range(iters):
        out = []
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            out += [(a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25), (a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75)]
        pts = out
    return pts


def lathe(name, profile, segs=48, mat=None, parent=None, axis_x=True):
    """Revolve profile [(r, x)] around the car x axis (wheels) -> mesh centred at origin."""
    verts, faces = [], []
    n = len(profile)
    for s in range(segs):
        a = 2 * math.pi * s / segs
        for r, x in profile:
            verts.append((x, r * math.cos(a), r * math.sin(a)))
    for s in range(segs):
        for i in range(n - 1):
            a, b = s * n + i, ((s + 1) % segs) * n + i
            faces.append([a, a + 1, b + 1, b])
    return mesh_obj(name, verts, faces, mat, parent)
