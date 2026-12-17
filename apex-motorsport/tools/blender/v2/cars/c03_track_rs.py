"""03 — rear-engined track coupe (design study after the German flat-six RS track specials: fastback
roof, upright lamps on raised front fenders, fender louvres, swan-neck wing over a ducktail).
Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c03', 'name': 'Kessler R7 RS',
    'paint': (0.28, 0.55, 0.04),  # acid green
    'mats': {'rim': (0.05, 0.05, 0.055), 'caliper': (0.75, 0.04, 0.03), 'accent': (0.28, 0.55, 0.04), 'leather': (0.03, 0.03, 0.03), 'alcantara': (0.03, 0.03, 0.035)},
    'body': {
        'wb': 2.457, 'oh_f': 1.0, 'oh_r': 1.115,
        'tire_f': (0.350, 0.275), 'tire_r': (0.367, 0.335), 'track_f': 1.63, 'track_r': 1.59,
        'top':      [(0, 0.90), (0.05, 0.96), (0.12, 1.02), (0.20, 1.08), (0.28, 1.15), (0.36, 1.22), (0.44, 1.28), (0.52, 1.315), (0.58, 1.31), (0.63, 1.22), (0.68, 1.04), (0.72, 0.90), (0.77, 0.80), (0.86, 0.74), (0.94, 0.66), (0.985, 0.54), (1, 0.46)],
        'belt':     [(0, 0.88), (0.06, 0.94), (0.16, 0.98), (0.26, 0.97), (0.40, 0.93), (0.56, 0.89), (0.68, 0.87), (0.78, 0.85), (0.88, 0.81), (0.95, 0.71), (0.985, 0.57), (1, 0.46)],
        'shoulder': [(0, 0.66), (0.2, 0.80), (0.36, 0.75), (0.5, 0.67), (0.66, 0.67), (0.8, 0.73), (0.92, 0.63), (1, 0.40)],
        'sill':     [(0, 0.30), (0.12, 0.22), (0.4, 0.19), (0.8, 0.19), (1, 0.18)],
        'hw':       [(0, 0.85), (0.06, 0.92), (0.2, 0.95), (0.32, 0.93), (0.5, 0.86), (0.66, 0.87), (0.80, 0.91), (0.92, 0.88), (0.98, 0.80), (1, 0.66)],
        'deckw':    [(0, 0.95), (0.3, 0.9), (0.5, 0.84), (0.7, 0.86), (1, 0.93)],
        'roofw':    [(0, 0.6), (1, 0.62)],
        'cabin':    [(0, 0), (0.06, 0.15), (0.20, 0.6), (0.34, 1), (0.64, 1), (0.71, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.34, 0.5), (0.70, 0.5), (0.70, 0.86), (0.59, 1.4), (0.50, 1.4), (0.42, 1.25), (0.34, 1.02)], 'pillars': [(0.455, 0.47)], 'screen': (0.605, 0.725), 'backlight': (0.20, 0.375),
        'flare_f': 0.03, 'flare_r': 0.10, 'flare_len': 1.9, 'arch': 1.08, 'roof_crown': 0.05,
        'crease': {'shoulder': 0.45, 'belt': 0.5, 'rocker': 0.7, 'roof': 0.4, 'glass': 0.6, 'nose': 0.6, 'tail': 0.85},
    },
}


def details(c):
    # front: three intakes and the trunk-lid vents
    c.cut('IntakeC', poly_smooth([(-0.34, 0.22), (0.34, 0.22), (0.30, 0.36), (-0.30, 0.36)], 2), 'z', 2.8, 2.05, back=2.15, fins=(3, 'h', 0.008))
    c.cut('IntakeS', poly_smooth([(0.42, 0.22), (0.72, 0.24), (0.70, 0.38), (0.46, 0.36)], 2), 'z', 2.8, 1.95, mirror=True, back=2.08, fins=(2, 'h', 0.008))
    c.cut('HoodVent', poly_smooth([(-0.34, 1.82), (0.34, 1.82), (0.30, 2.0), (-0.30, 2.0)], 2), 'y', 1.3, 0.55, back=0.60, fins=(5, 'h', 0.012))
    # louvres on top of the front fenders, over the wheels
    c.cut('Louvre', poly_smooth([(0.50, 0.98), (0.76, 1.0), (0.74, 1.42), (0.52, 1.40)], 1), 'y', 1.3, 0.62, mirror=True, back=0.68, fins=(9, 'h', 0.01))
    # upright oval headlamps with four LED points
    head = rounded_rect(0.21, 0.21, 0.105, 8, 0.60, 0.70)
    els = [rounded_rect(0.045, 0.045, 0.02, 3, 0.60 + dx, 0.70 + dy) for dx, dy in ((-0.045, 0.045), (0.045, 0.045), (-0.045, -0.045), (0.045, -0.045))]
    c.lamp('Head', head, 'z+', 'head', elements=els)
    # NACA ducts on the bonnet
    c.panel('Naca', [(0.12, 1.45), (0.20, 1.45), (0.24, 1.75), (0.08, 1.75)], 'y-', 'Trim', 0.002, mirror=True)
    # rear: full-width light strip, engine grille, twin centre exhausts, ducktail + swan-neck wing
    c.lamp('TailBar', [(-0.86, 0.86), (0.86, 0.86), (0.86, 0.885), (-0.86, 0.885)], 'z-', 'tail', mirror=False,
           elements=[[(-0.84, 0.865), (0.84, 0.865), (0.84, 0.88), (-0.84, 0.88)]])
    c.lamp('TailEnd', [(0.66, 0.80), (0.86, 0.80), (0.86, 0.88), (0.70, 0.88)], 'z-', 'tail')
    c.cut('RearGrille', poly_smooth([(-0.66, 0.48), (0.66, 0.48), (0.64, 0.72), (-0.64, 0.72)], 1), 'z', -2.8, -2.25, back=-2.27, fins=(5, 'h', 0.006))
    c.exhaust([(-0.09, 0.36), (0.09, 0.36)], r=0.05, length=0.2, mat='Metal')
    c.diffuser(fins=5, depth=0.45, rise=0.12)
    c.ducktail(u=0.015, h=0.05, out=0.05)
    c.wing(span=1.62, chord=0.32, y=1.30, z=-1.98, aoa=9, mount='swan', plate=(0.30, 0.16))
    # side intake ahead of the rear wheel
    # small brake-cooling slot ahead of the rear wheel
    c.cut('SideIntake', poly_smooth([(-0.62, 0.48), (-0.84, 0.50), (-0.86, 0.66), (-0.62, 0.64)], 2), 'x', 1.3, 0.80, mirror=True, back=0.83)
    c.line('DoorF', [(0.70, 0.26), (0.70, 0.60), (0.62, 0.86)], 'x+', mirror=True)
    c.line('DoorR', [(-0.38, 0.26), (-0.34, 0.86)], 'x+', mirror=True)
    c.line('Frunk', [(-0.56, 1.32), (-0.58, 2.22), (0.58, 2.22), (0.56, 1.32)], 'y-')
    c.handle(0.48, 0.76)
    c.splitter(ext=0.05)
    c.skirt(drop=0.02)
    c.mirrors(0.67, y_off=0.05)
    c.plate('rear', 0.62, w=0.5, h=0.11)
    c.wheels({'style': 'multi', 'n': 10, 'w_hub': 0.075, 'w_rim': 0.035, 'twist': 0.05, 'dish': 0.03, 'centerlock': True, 'cal_a': 115})
    c.interior(u_dash=0.67, u_seat=0.50, style='sport', accent=True)
