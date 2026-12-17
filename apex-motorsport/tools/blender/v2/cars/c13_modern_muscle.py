"""13 — 2010s American pony coupe (design study after the modern retro muscle coupes of 2016-24: tall slab
sides with a high beltline, slit-like low greenhouse, wide dark upper grille with slim headlamps at its
ends, power bulge with a vent, square tail with split rectangular lamps, quad exhausts). Original shapes;
fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c13', 'name': 'Brennan Striker SC',
    'paint': (0.07, 0.075, 0.085),  # dark gunmetal
    'mats': {'rim': (0.55, 0.56, 0.58), 'rim_metal': 1.0, 'rim_rough': 0.2, 'caliper': (0.6, 0.06, 0.04), 'accent': (0.6, 0.06, 0.04),
             'leather': (0.03, 0.03, 0.035), 'alcantara': (0.05, 0.05, 0.055), 'paint_metal': 0.5, 'paint_rough': 0.22},
    'body': {
        'wb': 2.811, 'oh_f': 1.00, 'oh_r': 0.973,
        'tire_f': (0.345, 0.255), 'tire_r': (0.345, 0.285), 'track_f': 1.60, 'track_r': 1.60,
        'top':      [(0, 0.98), (0.04, 1.02), (0.12, 1.04), (0.22, 1.06), (0.30, 1.22), (0.38, 1.33), (0.48, 1.345), (0.54, 1.30), (0.59, 1.12), (0.64, 1.02), (0.76, 1.00), (0.88, 0.97), (0.97, 0.90), (1, 0.82)],
        'belt':     [(0, 0.96), (0.05, 1.0), (0.18, 1.04), (0.30, 1.03), (0.42, 1.01), (0.56, 1.00), (0.66, 1.00), (0.80, 0.99), (0.94, 0.95), (1, 0.84)],
        'shoulder': [(0, 0.86), (0.18, 0.94), (0.30, 0.90), (0.50, 0.84), (0.70, 0.86), (0.85, 0.90), (1, 0.78)],
        'sill':     [(0, 0.30), (0.12, 0.25), (0.5, 0.21), (0.9, 0.23), (1, 0.26)],
        'hw':       [(0, 0.90), (0.05, 0.94), (0.18, 0.95), (0.36, 0.92), (0.50, 0.91), (0.70, 0.925), (0.86, 0.935), (0.97, 0.92), (1, 0.88)],
        'deckw':    [(0, 0.96), (1, 0.96)],
        'roofw':    [(0, 0.62), (1, 0.64)],
        'cabin':    [(0, 0), (0.22, 0), (0.33, 1), (0.53, 1), (0.60, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.32, 0.5), (0.585, 0.5), (0.585, 0.8), (0.535, 1.45), (0.41, 1.45), (0.33, 1.0)],
        'pillars': [], 'screen': (0.535, 0.60), 'backlight': (0.23, 0.335),
        'flare_f': 0.02, 'flare_r': 0.04, 'flare_len': 1.9, 'arch': 1.08, 'roof_crown': 0.02, 'sill_in': 0.03,
        'crease': {'shoulder': 0.8, 'belt': 0.8, 'rocker': 0.7, 'roof': 0.6, 'glass': 0.7, 'nose': 0.9, 'tail': 0.95},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # wide dark upper grille with slim headlamps at its ends, big lower intake with a splitter
    c.cut('Grille', [(-0.50, 0.62), (0.50, 0.62), (0.56, 0.76), (-0.56, 0.76)], 'z', zf + 0.5, zf - 0.12, back=zf - 0.10, fins=(3, 'h', 0.01))
    c.lamp('Head', [(0.56, 0.66), (0.86, 0.68), (0.86, 0.75), (0.58, 0.77)], 'z+', 'head', elements=[[(0.60, 0.72), (0.84, 0.725), (0.84, 0.735), (0.60, 0.74)], rounded_rect(0.05, 0.05, 0.025, 6, 0.66, 0.70)])
    c.cut('Lower', poly_smooth([(-0.60, 0.30), (0.60, 0.30), (0.66, 0.46), (-0.66, 0.46)], 1), 'z', zf + 0.5, zf - 0.16, back=zf - 0.14, fins=(1, 'h', 0.012))
    c.lamp('Ind', [(0.70, 0.36), (0.82, 0.36), (0.82, 0.40), (0.70, 0.40)], 'z+', 'amber')
    c.splitter(ext=0.04, th=0.014, mat='Trim', u0=0.97)
    # power bulge with a vent, bonnet shut line
    c.cut('HoodVent', poly_smooth([(-0.24, 1.70), (0.24, 1.70), (0.20, 1.92), (-0.20, 1.92)], 1), 'y', 1.3, 0.88, back=0.90, fins=(5, 'h', 0.008))
    c.line('Bulge', [(-0.30, 1.0), (-0.28, 2.0)], 'y-', mirror=True)
    c.line('Hood', [(-0.84, 0.98), (-0.86, 2.22), (0.86, 2.22), (0.84, 0.98)], 'y-')
    # square tail: black panel, split rectangular lamps, quad exhausts in a diffuser, ducktail lip
    c.panel('TailPanel', [(-0.88, 0.66), (0.88, 0.66), (0.88, 0.86), (-0.88, 0.86)], 'z-', 'Gloss', 0.002)
    for x in (0.38, 0.66):
        c.lamp(f'Tail{x}', rounded_rect(0.22, 0.13, 0.02, 2, x, 0.76), 'z-', 'tail', elements=[rounded_rect(0.18, 0.025, 0.01, 2, x, y) for y in (0.73, 0.79)])
    c.exhaust([(-0.66, 0.30), (-0.52, 0.30), (0.52, 0.30), (0.66, 0.30)], r=0.045, length=0.16)
    c.ducktail(u=0.02, h=0.035, out=0.03, mat='Paint', width=0.92)
    c.line('Trunk', [(-0.80, -1.50), (-0.82, -1.95), (0.82, -1.95), (0.80, -1.50)], 'y-')
    # side: sharp feature line kicking up over the rear wheel, fender vent, doors
    c.line('Feature', [(1.6, 0.82), (0.0, 0.80), (-1.0, 0.84), (-1.5, 0.90)], 'x+', width=0.006, mirror=True)
    c.cut('FenderVent', poly_smooth([(1.05, 0.62), (0.92, 0.62), (0.92, 0.70), (1.02, 0.72)], 1), 'x', 1.3, 0.82, mirror=True, back=0.86, fins=(2, 'h', 0.006))
    c.line('DoorF', [(0.95, 0.28), (0.95, 1.0)], 'x+', mirror=True)
    c.line('DoorR', [(-0.40, 0.28), (-0.38, 1.0)], 'x+', mirror=True)
    c.handle(0.47, 0.92)
    c.mirrors(0.58, y_off=0.02)
    c.plate('rear', 0.52, w=0.36, h=0.16)
    c.wheels({'style': 'split', 'n': 5, 'w_hub': 0.09, 'w_rim': 0.03, 'twist': 0.1, 'dish': 0.025, 'lugs': 5, 'rim_r': 0.255, 'cal_a': 100})
    c.interior(u_dash=0.59, u_seat=0.44, style='sport', seat_mat='Leather', dash_mat='Gloss', accent=True, screen=True)
