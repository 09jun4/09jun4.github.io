"""08 — American mid-engine V8 sports car (design study after the first mid-engined American sports
cars: cab-forward, sharp creases, big side intakes on the rear fenders, glass engine cover, tall
squared tail with quad exhausts, dark removable roof panel). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c08', 'name': 'Liberty Stinger V8',
    'paint': (0.04, 0.22, 0.70),  # rapid blue
    'mats': {'rim': (0.08, 0.08, 0.085), 'caliper': (0.85, 0.65, 0.05), 'accent': (0.75, 0.25, 0.04), 'leather': (0.05, 0.04, 0.035), 'alcantara': (0.04, 0.04, 0.045)},
    'body': {
        'wb': 2.723, 'oh_f': 1.04, 'oh_r': 0.867,
        'tire_f': (0.327, 0.245), 'tire_r': (0.346, 0.305), 'track_f': 1.64, 'track_r': 1.57,
        'top':      [(0, 0.98), (0.05, 1.04), (0.14, 1.06), (0.26, 1.08), (0.36, 1.14), (0.46, 1.22), (0.54, 1.234), (0.61, 1.18), (0.67, 1.0), (0.72, 0.86), (0.82, 0.76), (0.92, 0.64), (0.98, 0.52), (1, 0.46)],
        'belt':     [(0, 0.96), (0.05, 1.0), (0.14, 1.02), (0.30, 0.98), (0.45, 0.88), (0.60, 0.84), (0.72, 0.82), (0.84, 0.75), (0.93, 0.64), (0.98, 0.53), (1, 0.47)],
        'shoulder': [(0, 0.74), (0.15, 0.84), (0.32, 0.76), (0.50, 0.62), (0.66, 0.64), (0.80, 0.68), (0.92, 0.58), (1, 0.40)],
        'sill':     [(0, 0.30), (0.12, 0.22), (0.5, 0.17), (0.85, 0.17), (1, 0.17)],
        'hw':       [(0, 0.90), (0.05, 0.95), (0.16, 0.97), (0.30, 0.95), (0.46, 0.88), (0.60, 0.90), (0.78, 0.96), (0.92, 0.92), (0.98, 0.84), (1, 0.70)],
        'deckw':    [(0, 0.96), (0.3, 0.90), (0.5, 0.84), (0.7, 0.88), (1, 0.95)],
        'roofw':    [(0, 0.58), (1, 0.60)],
        'cabin':    [(0, 0), (0.32, 0), (0.42, 1), (0.62, 1), (0.69, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.43, 0.5), (0.68, 0.5), (0.68, 0.84), (0.60, 1.4), (0.50, 1.4), (0.43, 1.0)],
        'pillars': [], 'screen': (0.605, 0.71), 'backlight': (0.36, 0.425), 'black_roof': [(0.47, 0.585)],
        'flare_f': 0.03, 'flare_r': 0.05, 'flare_len': 1.5, 'arch': 1.1, 'roof_crown': 0.03,
        'crease': {'shoulder': 0.85, 'belt': 0.85, 'rocker': 0.85, 'roof': 0.7, 'glass': 0.7, 'nose': 0.85, 'tail': 0.95},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # swept angular headlamps, wide lower intake with corner ducts, vent over the front radiators
    c.lamp('Head', [(0.42, 1.98), (0.84, 1.80), (0.88, 1.92), (0.50, 2.12)], 'y-', 'head',
           elements=[[(0.48, 2.02), (0.84, 1.85), (0.85, 1.88), (0.49, 2.05)]])
    c.cut('IntakeC', [(-0.52, 0.18), (0.52, 0.18), (0.46, 0.32), (-0.46, 0.32)], 'z', zf + 0.5, zf - 0.32, back=zf - 0.24, fins=(3, 'h', 0.01))
    c.cut('IntakeS', [(0.58, 0.18), (0.84, 0.20), (0.82, 0.40), (0.62, 0.32)], 'z', zf + 0.5, zf - 0.42, mirror=True, back=zf - 0.34)
    c.cut('HoodVent', [(-0.36, 1.98), (0.36, 1.98), (0.32, 2.14), (-0.32, 2.14)], 'y', 1.3, 0.48, back=0.52, fins=(3, 'h', 0.012))
    # big side intake on the rear fender, starting just behind the door; blade below it
    c.cut('SideIntake', [(-0.14, 0.50), (-0.70, 0.62), (-0.74, 0.90), (-0.22, 0.86)], 'x', 1.4, 0.80, mirror=True, back=0.84, fins=(2, 'h', 0.012))
    c.panel('SideBlade', [(0.10, 0.36), (-0.70, 0.46), (-0.70, 0.50), (0.10, 0.42)], 'x+', 'Carbon', 0.004, mirror=True)
    # tall squared tail: slim lamps, dark centre panel, quad squared exhausts, ducktail lip
    c.lamp('Tail', [(0.46, 0.84), (0.90, 0.80), (0.90, 0.88), (0.52, 0.93)], 'z-', 'tail',
           elements=[[(0.52, 0.875), (0.88, 0.83), (0.88, 0.85), (0.53, 0.895)], [(0.80, 0.70), (0.88, 0.70), (0.88, 0.82), (0.80, 0.84)]])
    c.cut('RearPanel', [(-0.40, 0.56), (0.40, 0.56), (0.40, 0.84), (-0.40, 0.84)], 'z', zr - 0.5, zr + 0.06, back=zr + 0.05, fins=(4, 'h', 0.006))
    c.exhaust([(-0.40, 0.42), (-0.24, 0.42), (0.24, 0.42), (0.40, 0.42)], shape='rect', w=0.12, h=0.08, length=0.2)
    c.cut('EngineCover', [(-0.42, -1.75), (0.42, -1.75), (0.36, -0.68), (-0.36, -0.68)], 'y', 1.5, 0.9, back=0.94, fins=(10, 'h', 0.014))
    c.ducktail(u=0.01, h=0.05, out=0.04)
    c.diffuser(fins=4, depth=0.4, rise=0.1, width=0.7)
    c.line('DoorF', [(0.72, 0.22), (0.72, 0.62), (0.58, 0.84)], 'x+', mirror=True)
    c.line('DoorR', [(-0.12, 0.22), (-0.10, 0.84)], 'x+', mirror=True)
    c.line('Frunk', [(-0.55, 1.25), (-0.6, 1.95), (0.6, 1.95), (0.55, 1.25)], 'y-')
    c.splitter(ext=0.04)
    c.skirt(drop=0.02)
    c.mirrors(0.68, y_off=0.05)
    c.plate('rear', 0.62, w=0.36, h=0.16)
    c.wheels({'style': 'split', 'n': 5, 'gap': 0.08, 'w_hub': 0.14, 'w_rim': 0.05, 'dish': 0.035, 'lugs': 5, 'cal_a': 115})
    c.interior(u_dash=0.68, u_seat=0.53, style='sport', seat_mat='Leather', accent=True)
