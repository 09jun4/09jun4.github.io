"""02 — grand-touring hypercar (design study after the quad-turbo French-built hypercars: big rounded
body, horseshoe grille, a sweeping C-shaped side line with two-tone paint, roof spine, quad exhausts).
Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c02', 'name': 'Aurelion Vesper 16',
    'paint': (0.02, 0.05, 0.16),  # deep blue, carbon front half
    'mats': {'rim': (0.6, 0.61, 0.63), 'caliper': (0.05, 0.12, 0.45), 'accent': (0.55, 0.38, 0.2), 'leather': (0.35, 0.2, 0.1), 'alcantara': (0.05, 0.045, 0.04), 'carbon_scale': 10},
    'body': {
        'wb': 2.711, 'oh_f': 0.98, 'oh_r': 0.853,
        'tire_f': (0.340, 0.285), 'tire_r': (0.356, 0.355), 'track_f': 1.74, 'track_r': 1.67,
        'top':      [(0, 0.86), (0.05, 0.95), (0.16, 0.99), (0.30, 1.05), (0.42, 1.16), (0.52, 1.212), (0.60, 1.18), (0.68, 1.0), (0.74, 0.86), (0.86, 0.78), (0.94, 0.70), (0.985, 0.58), (1, 0.48)],
        'belt':     [(0, 0.84), (0.05, 0.92), (0.16, 0.95), (0.32, 0.95), (0.48, 0.91), (0.62, 0.86), (0.74, 0.83), (0.86, 0.80), (0.94, 0.72), (0.985, 0.58), (1, 0.47)],
        'shoulder': [(0, 0.66), (0.14, 0.78), (0.32, 0.74), (0.50, 0.66), (0.70, 0.68), (0.84, 0.70), (0.95, 0.58), (1, 0.40)],
        'sill':     [(0, 0.24), (0.15, 0.19), (0.5, 0.16), (0.85, 0.16), (1, 0.15)],
        'hw':       [(0, 0.84), (0.04, 0.95), (0.14, 1.0), (0.24, 1.01), (0.38, 0.98), (0.52, 0.93), (0.66, 0.95), (0.80, 0.99), (0.92, 0.95), (0.98, 0.86), (1, 0.70)],
        'deckw':    [(0, 0.96), (0.3, 0.9), (0.5, 0.84), (0.7, 0.9), (1, 0.95)],
        'roofw':    [(0, 0.55), (0.5, 0.57), (1, 0.6)],
        'cabin':    [(0, 0), (0.34, 0), (0.40, 1), (0.64, 1), (0.70, 0), (1, 0)],
        'side_glass': (0.415, 0.655), 'pillars': [], 'screen': (0.60, 0.705), 'backlight': (0.345, 0.405),
        'flare_f': 0.03, 'flare_r': 0.05, 'flare_len': 1.6, 'arch': 1.09,
        'roof_crown': 0.05,
        'crease': {'shoulder': 0.45, 'belt': 0.4, 'rocker': 0.7, 'roof': 0.35, 'glass': 0.55, 'nose': 0.55, 'tail': 0.8},
    },
}


def details(c):
    # two-tone: carbon over everything ahead of the C line (side), the C line itself in brushed metal
    C = [(0.30, 0.90), (0.06, 0.86), (-0.12, 0.72), (-0.16, 0.50), (-0.08, 0.30), (0.10, 0.22)]
    c.panel('TwoToneSide', poly_smooth(C + [(1.62, 0.22), (1.62, 0.92)], 2), 'x+', 'Carbon', 0.0015, mirror=True)
    c.line('CLine', C, 'x+', width=0.045, mat='Metal', mirror=True, lift=0.004)
    c.panel('TwoToneTop', poly_smooth([(-0.62, 0.95), (0.62, 0.95), (0.62, 2.0), (0.0, 2.32), (-0.62, 2.0)], 2), 'y-', 'Carbon', 0.0015)
    # intake inside the curve of the C (feeds the intercoolers)
    c.cut('SideIntake', poly_smooth([(-0.06, 0.36), (-0.36, 0.34), (-0.40, 0.66), (-0.08, 0.70)], 3), 'x', 1.4, 0.82, mirror=True, back=0.86)
    # horseshoe grille with a fine vertical mesh, flanked by two lower intakes
    shoe = poly_smooth([(-0.17, 0.20), (0.17, 0.20), (0.24, 0.32), (0.22, 0.50), (0.12, 0.58), (-0.12, 0.58), (-0.22, 0.50), (-0.24, 0.32)], 2)
    c.cut('Grille', shoe, 'z', 2.8, 2.05, back=2.18, fins=(9, 'v', 0.006))
    c.line('GrilleSurround', shoe + [shoe[0]], 'z+', width=0.02, mat='Chrome', lift=0.003)
    c.cut('IntakeF', poly_smooth([(0.36, 0.17), (0.78, 0.18), (0.82, 0.34), (0.42, 0.36)], 2), 'z', 2.8, 2.0, mirror=True, back=2.12, fins=(2, 'h', 0.01))
    # quad headlamps in a slim housing
    els = [rounded_rect(0.055, 0.05, 0.012, 2, 0.47 + 0.075 * i, 0.555 + 0.01 * i) for i in range(4)]
    c.lamp('Head', poly_smooth([(0.42, 0.51), (0.76, 0.54), (0.78, 0.63), (0.44, 0.60)], 1), 'z+', 'head', elements=els)
    # full-width rear light bar, mesh rear panel, quad exhausts
    c.lamp('TailBar', [(-0.85, 0.80), (0.85, 0.80), (0.86, 0.835), (-0.86, 0.835)], 'z-', 'tail', mirror=False,
           elements=[[(-0.83, 0.808), (0.83, 0.808), (0.84, 0.826), (-0.84, 0.826)]])
    c.cut('RearMesh', poly_smooth([(-0.80, 0.34), (0.80, 0.34), (0.80, 0.70), (-0.80, 0.70)], 1), 'z', -2.7, -2.1, back=-2.16, fins=(8, 'h', 0.005))
    c.exhaust([(-0.24, 0.47), (-0.08, 0.47), (0.08, 0.47), (0.24, 0.47)], r=0.05, length=0.25, mat='Chrome')
    c.diffuser(fins=4, depth=0.5, rise=0.13)
    # roof spine from the windscreen header to the engine cover
    pts = []
    for i in range(14):
        z = 0.42 - 1.9 * i / 13
        y = c.top_at(0.0, z)
        if y:
            pts.append((z, y))
    spine = pts + [(z, y + 0.035 * (1 if 0 < k < len(pts) - 1 else 0.3)) for k, (z, y) in reversed(list(enumerate(pts)))]
    from core import prism
    sp = prism('RoofSpine', spine, 'x', -0.012, 0.012, c.root)
    sp.data.materials.append(c.M['Metal'])
    # flush active wing over the engine cover
    c.wing(span=1.46, chord=0.36, y=c.top_at(0.0, -1.95) + 0.07, z=-1.80, aoa=3, mount='pylon', plate=(0.20, 0.06), mat='Carbon')
    c.line('DoorF', [(0.82, 0.25), (0.80, 0.66), (0.66, 0.88)], 'x+', mirror=True)
    c.handle(0.52, 0.78)
    c.splitter(ext=0.04, mat='Carbon')
    c.skirt(mat='Carbon', drop=0.02)
    c.mirrors(0.67, y_off=0.06, cap_mat='Carbon')
    c.plate('rear', 0.24)
    c.wheels({'style': 'split', 'n': 5, 'gap': 0.10, 'w_hub': 0.16, 'w_rim': 0.06, 'dish': 0.04, 'lugs': 5, 'cal_a': 120, 'spoke_mat': 'Rim'})
    c.interior(u_dash=0.63, u_seat=0.48, style='gt', seat_mat='Leather', dash_mat='Leather', accent=True)
