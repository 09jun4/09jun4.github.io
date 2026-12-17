"""05 — V12 flagship wedge (design study after the Italian V12 flagships: long, very low and wide,
sharp creases, Y-shaped lamps, huge side intakes, hexagonal louvres and exhausts).
Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c05', 'name': 'Toro Nero SV12',
    'paint': (0.85, 0.22, 0.01),  # orange
    'mats': {'rim': (0.04, 0.04, 0.045), 'caliper': (0.85, 0.22, 0.01), 'accent': (0.85, 0.22, 0.01), 'leather': (0.03, 0.03, 0.035), 'alcantara': (0.035, 0.035, 0.04)},
    'body': {
        'wb': 2.70, 'oh_f': 1.20, 'oh_r': 1.043,
        'tire_f': (0.330, 0.255), 'tire_r': (0.356, 0.355), 'track_f': 1.72, 'track_r': 1.70,
        'top':      [(0, 0.88), (0.05, 0.94), (0.15, 0.98), (0.28, 1.03), (0.40, 1.11), (0.50, 1.136), (0.58, 1.11), (0.65, 0.96), (0.71, 0.80), (0.80, 0.70), (0.90, 0.58), (0.97, 0.44), (1, 0.36)],
        'belt':     [(0, 0.86), (0.05, 0.90), (0.15, 0.93), (0.30, 0.92), (0.45, 0.86), (0.60, 0.80), (0.72, 0.76), (0.82, 0.72), (0.92, 0.60), (0.97, 0.46), (1, 0.37)],
        'shoulder': [(0, 0.62), (0.14, 0.76), (0.30, 0.72), (0.48, 0.58), (0.66, 0.60), (0.80, 0.64), (0.92, 0.52), (1, 0.34)],
        'sill':     [(0, 0.24), (0.15, 0.18), (0.5, 0.15), (0.85, 0.15), (1, 0.13)],
        'hw':       [(0, 0.92), (0.05, 0.99), (0.14, 1.04), (0.26, 1.03), (0.40, 0.97), (0.52, 0.92), (0.66, 0.95), (0.78, 0.99), (0.90, 0.95), (0.97, 0.86), (1, 0.72)],
        'deckw':    [(0, 0.96), (0.3, 0.9), (0.5, 0.82), (0.7, 0.88), (1, 0.95)],
        'roofw':    [(0, 0.55), (1, 0.56)],
        'cabin':    [(0, 0), (0.30, 0), (0.37, 1), (0.60, 1), (0.67, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.38, 0.5), (0.64, 0.5), (0.64, 0.84), (0.585, 1.3), (0.45, 1.3), (0.38, 0.95)],
        'pillars': [], 'screen': (0.575, 0.68), 'backlight': (0.33, 0.37),
        'flare_f': 0.03, 'flare_r': 0.06, 'flare_len': 1.5, 'arch': 1.12, 'roof_crown': 0.03,
        'crease': {'shoulder': 0.9, 'belt': 0.85, 'rocker': 0.9, 'roof': 0.7, 'glass': 0.7, 'nose': 0.9, 'tail': 0.95},
    },
}


def hexagon(w, h, cx, cy):
    return [(cx - w / 2, cy), (cx - w / 4, cy + h / 2), (cx + w / 4, cy + h / 2), (cx + w / 2, cy), (cx + w / 4, cy - h / 2), (cx - w / 4, cy - h / 2)]


def details(c):
    # front: big angular corner intakes with vertical blades, centre intake, Y-shaped lamps
    c.cut('IntakeF', [(0.34, 0.15), (0.84, 0.16), (0.86, 0.30), (0.62, 0.40), (0.40, 0.30)], 'z', 3.0, 2.2, mirror=True, back=2.32, fins=(3, 'v', 0.012))
    c.cut('IntakeC', [(-0.26, 0.15), (0.26, 0.15), (0.22, 0.24), (-0.22, 0.24)], 'z', 3.0, 2.3, back=2.4, fins=(4, 'v', 0.008))
    c.lamp('Head', [(0.46, 2.18), (0.86, 1.98), (0.90, 2.10), (0.52, 2.30)], 'y-', 'head',
           elements=[[(0.52, 2.21), (0.70, 2.12), (0.71, 2.14), (0.53, 2.23)], [(0.70, 2.12), (0.85, 2.02), (0.86, 2.04), (0.71, 2.14)], [(0.70, 2.12), (0.74, 2.24), (0.72, 2.25), (0.69, 2.14)],
                     rounded_rect(0.06, 0.06, 0.02, 2, 0.80, 2.10)])
    c.cut('HoodVent', [(0.16, 1.70), (0.40, 1.66), (0.42, 1.86), (0.18, 1.92)], 'y', 1.3, 0.55, mirror=True, back=0.6, fins=(3, 'h', 0.012))
    # side: huge intake behind the door, lower scoop ahead of the rear wheel
    c.cut('SideIntake', [(-0.06, 0.50), (-0.66, 0.52), (-0.74, 0.86), (-0.20, 0.84)], 'x', 1.4, 0.84, mirror=True, back=0.88, fins=(2, 'h', 0.012))
    c.cut('SideScoop', [(-0.20, 0.26), (-0.86, 0.30), (-0.88, 0.42), (-0.30, 0.40)], 'x', 1.4, 0.9, mirror=True, back=0.93)
    # engine cover with hexagonal louvre panels
    for x in (-0.32, 0.32):
        c.cut(f'Louvre{x}', hexagon(0.42, 0.9, x, -1.25), 'y', 1.4, 0.8, back=0.84, fins=(9, 'h', 0.016))
    # rear: Y-shaped tail lamps, mesh, twin hex exhausts up high, diffuser, wing on pylons
    c.lamp('Tail', [(0.50, 0.70), (0.92, 0.66), (0.94, 0.76), (0.56, 0.80)], 'z-', 'tail',
           elements=[[(0.56, 0.74), (0.74, 0.72), (0.75, 0.74), (0.57, 0.76)], [(0.74, 0.72), (0.90, 0.68), (0.91, 0.70), (0.75, 0.74)], [(0.74, 0.72), (0.78, 0.77), (0.76, 0.78), (0.73, 0.74)]])
    c.cut('RearMesh', [(-0.88, 0.34), (0.88, 0.34), (0.88, 0.62), (-0.88, 0.62)], 'z', -2.8, -2.25, back=-2.32, fins=(5, 'h', 0.006))
    c.exhaust([(-0.12, 0.70), (0.12, 0.70)], shape='rect', w=0.16, h=0.1, length=0.25)
    c.diffuser(fins=6, depth=0.6, rise=0.16)
    c.wing(span=1.80, chord=0.32, y=1.12, z=-2.05, aoa=8, mount='pylon', plate=(0.36, 0.14))
    c.line('DoorF', [(0.84, 0.22), (0.84, 0.60), (0.70, 0.80)], 'x+', mirror=True)
    c.line('DoorR', [(-0.04, 0.24), (-0.02, 0.86)], 'x+', mirror=True)
    c.line('Frunk', [(-0.58, 1.40), (-0.62, 2.30), (0.62, 2.30), (0.58, 1.40)], 'y-')
    c.splitter(ext=0.06)
    c.skirt(drop=0.02)
    c.mirrors(0.64, y_off=0.05, cap_mat='Carbon')
    c.plate('rear', 0.46, w=0.5, h=0.11)
    c.wheels({'style': 'y', 'n': 5, 'w_hub': 0.15, 'w_rim': 0.06, 'gap': 0.14, 'twist': 0.3, 'dish': 0.035, 'centerlock': True, 'nut': 'chrome', 'cal_a': 110})
    c.interior(u_dash=0.64, u_seat=0.48, style='sport', accent=True)
