"""04 — late-80s twin-turbo wedge supercar (design study after the Italian anniversary supercars:
flat wedge nose, NACA ducts, louvred engine cover, full-width wing on body-colour fins, round quad
tail lamps). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c04', 'name': 'Strada 88 Turbo',
    'paint': (0.50, 0.015, 0.012),  # racing red
    'mats': {'rim': (0.2, 0.2, 0.21), 'caliper': (0.12, 0.12, 0.12), 'accent': (0.55, 0.03, 0.02), 'leather': (0.05, 0.05, 0.05), 'alcantara': (0.06, 0.06, 0.065),
             'paint_metal': 0.1, 'paint_rough': 0.28},
    'body': {
        'wb': 2.45, 'oh_f': 1.04, 'oh_r': 0.868,
        'tire_f': (0.314, 0.245), 'tire_r': (0.333, 0.335), 'track_f': 1.594, 'track_r': 1.606,
        'top':      [(0, 0.96), (0.04, 1.0), (0.14, 0.995), (0.26, 1.0), (0.36, 1.07), (0.46, 1.115), (0.55, 1.124), (0.62, 1.08), (0.68, 0.92), (0.74, 0.76), (0.84, 0.66), (0.93, 0.56), (0.985, 0.44), (1, 0.38)],
        'belt':     [(0, 0.94), (0.06, 0.97), (0.16, 0.965), (0.30, 0.93), (0.45, 0.88), (0.6, 0.84), (0.72, 0.78), (0.84, 0.70), (0.93, 0.6), (0.985, 0.46), (1, 0.39)],
        'shoulder': [(0, 0.74), (0.2, 0.78), (0.36, 0.70), (0.5, 0.62), (0.66, 0.62), (0.8, 0.62), (0.92, 0.52), (1, 0.36)],
        'sill':     [(0, 0.26), (0.15, 0.2), (0.5, 0.16), (0.85, 0.16), (1, 0.15)],
        'hw':       [(0, 0.92), (0.06, 0.96), (0.2, 0.985), (0.32, 0.96), (0.5, 0.9), (0.66, 0.92), (0.78, 0.95), (0.92, 0.90), (0.98, 0.82), (1, 0.70)],
        'deckw':    [(0, 0.97), (0.3, 0.92), (0.5, 0.86), (0.7, 0.9), (1, 0.96)],
        'roofw':    [(0, 0.6), (1, 0.62)],
        'cabin':    [(0, 0), (0.30, 0), (0.39, 1), (0.62, 1), (0.68, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.43, 0.5), (0.665, 0.5), (0.665, 0.86), (0.615, 1.3), (0.47, 1.3), (0.43, 0.98)],
        'pillars': [], 'screen': (0.61, 0.70), 'backlight': (0.37, 0.405),
        'flare_f': 0.02, 'flare_r': 0.05, 'flare_len': 1.6, 'arch': 1.1, 'roof_crown': 0.03,
        'crease': {'shoulder': 0.6, 'belt': 0.7, 'rocker': 0.8, 'roof': 0.6, 'glass': 0.6, 'nose': 0.8, 'tail': 0.95},
    },
}


def details(c):
    # front: wide low intake with a mesh, brake ducts, flush lamps under clear covers, amber strip
    c.cut('IntakeC', poly_smooth([(-0.52, 0.18), (0.52, 0.18), (0.50, 0.28), (-0.50, 0.28)], 1), 'z', 2.8, 2.05, back=2.15, fins=(2, 'h', 0.01))
    c.cut('BrakeDuct', poly_smooth([(0.62, 0.18), (0.80, 0.19), (0.79, 0.28), (0.63, 0.28)], 1), 'z', 2.8, 2.0, mirror=True, back=2.08)
    c.lamp('Head', [(0.44, 1.78), (0.80, 1.72), (0.82, 1.92), (0.46, 1.98)], 'y-', 'head',
           elements=[rounded_rect(0.14, 0.10, 0.02, 2, 0.55, 1.86), rounded_rect(0.12, 0.10, 0.02, 2, 0.71, 1.83)])
    c.lamp('Indicator', [(0.40, 0.33), (0.78, 0.34), (0.78, 0.37), (0.40, 0.36)], 'z+', 'amber')
    # NACA ducts: bonnet (radiator exhaust) and doors (engine air), side scoop behind the door
    c.panel('NacaHood', [(0.16, 1.30), (0.26, 1.30), (0.31, 1.62), (0.11, 1.62)], 'y-', 'Trim', 0.002, mirror=True)
    c.panel('NacaDoor', [(0.05, 0.60), (0.05, 0.66), (0.36, 0.70), (0.36, 0.56)], 'x+', 'Trim', 0.002, mirror=True)
    c.cut('SideScoop', poly_smooth([(-0.25, 0.56), (-0.62, 0.58), (-0.64, 0.86), (-0.28, 0.84)], 2), 'x', 1.3, 0.82, mirror=True, back=0.85)
    # louvred engine cover
    c.cut('Louvres', poly_smooth([(-0.52, -1.72), (0.52, -1.72), (0.52, -0.42), (-0.52, -0.42)], 1), 'y', 1.4, 0.82, back=0.86, fins=(14, 'h', 0.018))
    # rear: round quad lamps, mesh panel, triple exhaust, wing on body-colour fins
    for x in (0.42, 0.66):
        c.lamp(f'TailR{x}', rounded_rect(0.15, 0.15, 0.075, 6, x, 0.74), 'z-', 'tail', elements=[rounded_rect(0.11, 0.11, 0.055, 6, x, 0.74)])
    c.cut('RearMesh', poly_smooth([(-0.80, 0.34), (0.80, 0.34), (0.80, 0.62), (-0.80, 0.62)], 1), 'z', -2.6, -2.0, back=-2.06, fins=(5, 'h', 0.006))
    c.exhaust([(-0.12, 0.27), (0.0, 0.27), (0.12, 0.27)], r=0.042, length=0.2)
    c.diffuser(fins=4, depth=0.35, rise=0.08, width=0.6)
    c.wing(span=1.86, chord=0.30, y=1.08, z=-1.78, aoa=6, mount='pylon', mat='Paint', plate=(0.42, 0.22), gurney=0.0)
    c.line('DoorF', [(0.66, 0.22), (0.66, 0.62), (0.56, 0.84)], 'x+', mirror=True)
    c.line('DoorR', [(-0.22, 0.22), (-0.20, 0.86)], 'x+', mirror=True)
    c.line('Frunk', [(-0.56, 1.25), (-0.6, 2.1), (0.6, 2.1), (0.56, 1.25)], 'y-')
    c.handle(0.46, 0.78)
    c.splitter(ext=0.03, mat='Trim')
    c.mirrors(0.665, y_off=0.06)
    c.plate('rear', 0.52, w=0.5, h=0.11)
    c.plate('front', 0.24, w=0.5, h=0.1)
    c.wheels({'style': 'five', 'n': 5, 'w_hub': 0.22, 'w_rim': 0.13, 'dish': 0.05, 'centerlock': True, 'cal_a': 110, 'rim_r': 0.215})
    c.interior(u_dash=0.66, u_seat=0.50, style='sport', seat_mat='Accent', dash_mat='Alcantara', accent=False, screen=False)
