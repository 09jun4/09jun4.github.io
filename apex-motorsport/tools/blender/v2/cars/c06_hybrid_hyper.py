"""06 — hybrid hypercar (design study after the British hybrid hypercars: shrink-wrapped body, narrow
teardrop canopy with strong tumblehome, crescent lamps, deep side scoops, open mesh tail with a big
active wing). Original shapes; fictional maker."""
import math
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c06', 'name': 'Halcyon E-1',
    'paint': (0.85, 0.55, 0.02),  # volcano yellow
    'mats': {'rim': (0.12, 0.12, 0.13), 'caliper': (0.08, 0.08, 0.09), 'accent': (0.85, 0.55, 0.02), 'leather': (0.03, 0.03, 0.035), 'alcantara': (0.04, 0.04, 0.045)},
    'body': {
        'wb': 2.67, 'oh_f': 1.07, 'oh_r': 0.848,
        'tire_f': (0.327, 0.245), 'tire_r': (0.349, 0.315), 'track_f': 1.65, 'track_r': 1.56,
        'top':      [(0, 0.76), (0.06, 0.86), (0.16, 0.96), (0.28, 1.06), (0.40, 1.15), (0.50, 1.188), (0.58, 1.16), (0.66, 1.0), (0.72, 0.84), (0.82, 0.70), (0.92, 0.58), (0.98, 0.44), (1, 0.36)],
        'belt':     [(0, 0.74), (0.06, 0.84), (0.16, 0.91), (0.30, 0.90), (0.45, 0.82), (0.60, 0.78), (0.72, 0.76), (0.84, 0.70), (0.93, 0.60), (0.98, 0.46), (1, 0.37)],
        'shoulder': [(0, 0.64), (0.16, 0.78), (0.32, 0.70), (0.50, 0.56), (0.66, 0.58), (0.80, 0.64), (0.92, 0.52), (1, 0.34)],
        'sill':     [(0, 0.24), (0.15, 0.19), (0.5, 0.15), (0.85, 0.15), (1, 0.14)],
        'hw':       [(0, 0.86), (0.06, 0.94), (0.18, 0.97), (0.30, 0.94), (0.46, 0.84), (0.60, 0.86), (0.76, 0.95), (0.90, 0.92), (0.97, 0.84), (1, 0.68)],
        'deckw':    [(0, 0.95), (0.3, 0.88), (0.5, 0.80), (0.7, 0.88), (1, 0.95)],
        'roofw':    [(0, 0.46), (1, 0.50)],
        'cabin':    [(0, 0), (0.28, 0), (0.38, 1), (0.63, 1), (0.70, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.40, 0.5), (0.665, 0.5), (0.665, 0.80), (0.62, 1.1), (0.58, 1.3), (0.48, 1.3), (0.43, 1.1), (0.40, 0.92)],
        'pillars': [], 'screen': (0.60, 0.71), 'backlight': (0.31, 0.39),
        'flare_f': 0.04, 'flare_r': 0.08, 'flare_len': 1.4, 'arch': 1.1, 'roof_crown': 0.06,
        'crease': {'shoulder': 0.4, 'belt': 0.35, 'rocker': 0.7, 'roof': 0.3, 'glass': 0.5, 'nose': 0.6, 'tail': 0.85},
    },
}


def crescent(cx, cz, r0, r1, a0, a1, n=10):
    out = [(cx + r1 * math.cos(math.radians(lerp_a)), cz + r1 * math.sin(math.radians(lerp_a))) for lerp_a in [a0 + (a1 - a0) * i / n for i in range(n + 1)]]
    out += [(cx + r0 * math.cos(math.radians(lerp_a)), cz + r0 * math.sin(math.radians(lerp_a)) + 0.02) for lerp_a in [a1 - (a1 - a0) * i / n for i in range(n + 1)]]
    return out


def details(c):
    # crescent lamps on the nose corners (seen from above), intakes inboard of them
    c.lamp('Head', crescent(0.60, 1.86, 0.12, 0.2, 200, 340), 'y-', 'head', elements=[crescent(0.60, 1.86, 0.15, 0.18, 210, 330)])
    # one wide gaping mouth across the nose, and two big ducts through the nose top beside the lamps
    c.cut('Mouth', poly_smooth([(-0.74, 0.16), (0.74, 0.16), (0.70, 0.28), (0.30, 0.34), (-0.30, 0.34), (-0.70, 0.28)], 2), 'z', 2.9, 2.05, back=2.15, fins=(7, 'v', 0.01))
    c.cut('NoseDuct', poly_smooth([(0.22, 1.96), (0.44, 1.92), (0.46, 2.14), (0.26, 2.18)], 2), 'y', 1.2, 0.3, mirror=True, back=0.36)
    # deep side scoop sculpted into the door / rear fender
    c.cut('SideScoop', poly_smooth([(0.20, 0.34), (-0.64, 0.44), (-0.68, 0.68), (-0.16, 0.64)], 3), 'x', 1.4, 0.78, mirror=True, back=0.8, fins=(2, 'h', 0.012))
    # open mesh tail, thin C lamps, single central exhaust, big active wing
    c.cut('RearMesh', poly_smooth([(-0.78, 0.30), (0.78, 0.30), (0.78, 0.76), (-0.78, 0.76)], 1), 'z', -2.6, -2.05, back=-2.1, fins=(10, 'h', 0.005))
    c.lamp('Tail', [(0.80, 0.30), (0.86, 0.30), (0.86, 0.82), (0.62, 0.82), (0.62, 0.78), (0.80, 0.78)], 'z-', 'tail', elements=[[(0.815, 0.32), (0.845, 0.32), (0.845, 0.805), (0.64, 0.805), (0.64, 0.795), (0.815, 0.795)]])
    c.exhaust([(0.0, 0.86)], r=0.085, length=0.25, mat='Metal')
    c.diffuser(fins=6, depth=0.6, rise=0.18)
    c.wing(span=1.62, chord=0.36, y=1.18, z=-1.80, aoa=12, mount='pylon', plate=(0.32, 0.10))
    # roof snorkel feeding the engine
    from core import prism
    pts = [(z, c.top_at(0.0, z)) for z in [0.10 - 0.11 * i for i in range(9)]]
    sn = prism('RoofScoop', [(0.14, pts[0][1] - 0.02)] + [(z, y + 0.09 * min(1, (0.14 - z) / 0.2)) for z, y in pts] + [(pts[-1][0], pts[-1][1] - 0.02)], 'x', -0.13, 0.13, c.root)
    sn.data.materials.append(c.M['Paint'])
    from core import bevel
    bevel(sn, 0.02, 3, 30)
    face = prism('RoofScoopMouth', [(-0.11, 0.0), (0.11, 0.0), (0.11, 0.07), (-0.11, 0.07)], 'z', 0.141, 0.146, c.root)
    for v in face.data.vertices:
        v.co.z += pts[1][1] + 0.005
    face.data.materials.append(c.M['Grille'])
    c.line('DoorF', [(0.75, 0.24), (0.74, 0.58), (0.60, 0.80)], 'x+', mirror=True)
    c.line('Frunk', [(-0.5, 1.25), (-0.54, 2.15), (0.54, 2.15), (0.5, 1.25)], 'y-')
    c.splitter(ext=0.06)
    c.skirt(drop=0.02)
    c.mirrors(0.665, y_off=0.04, cap_mat='Carbon')
    c.plate('rear', 0.20, w=0.5, h=0.11)
    c.wheels({'style': 'turbine', 'n': 10, 'w_rim': 0.05, 'twist': 0.35, 'dish': 0.03, 'centerlock': True, 'cal_a': 115})
    c.interior(u_dash=0.66, u_seat=0.49, style='sport', accent=True)
