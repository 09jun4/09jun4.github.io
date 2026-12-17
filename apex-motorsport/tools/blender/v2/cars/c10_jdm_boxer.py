"""10 — late-90s Japanese AWD sports coupe (design study after the boxy turbo AWD coupes of 1999-2002:
upright notchback greenhouse, squared flanks with flared arches, big mesh bumper intake, slit
headlamps, fender vents, large round tail lamps, tall trunk wing). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c10', 'name': 'Raijin RS-4X',
    'paint': (0.12, 0.035, 0.20),  # midnight purple
    'mats': {'rim': (0.45, 0.32, 0.12), 'rim_metal': 0.95, 'caliper': (0.12, 0.12, 0.13), 'accent': (0.45, 0.05, 0.04), 'leather': (0.04, 0.04, 0.045), 'alcantara': (0.05, 0.05, 0.055),
             'paint_metal': 0.7, 'paint_rough': 0.3},
    'body': {
        'wb': 2.665, 'oh_f': 1.065, 'oh_r': 0.87,
        'tire_f': (0.327, 0.245), 'tire_r': (0.327, 0.245), 'track_f': 1.48, 'track_r': 1.49,
        'top':      [(0, 0.98), (0.04, 1.0), (0.14, 1.02), (0.20, 1.03), (0.24, 1.10), (0.29, 1.30), (0.34, 1.355), (0.48, 1.36), (0.53, 1.33), (0.59, 1.10), (0.64, 0.96), (0.75, 0.92), (0.88, 0.88), (0.96, 0.82), (1, 0.74)],
        'belt':     [(0, 0.96), (0.06, 0.99), (0.18, 1.0), (0.30, 0.96), (0.45, 0.93), (0.60, 0.91), (0.75, 0.88), (0.90, 0.84), (0.98, 0.76), (1, 0.72)],
        'shoulder': [(0, 0.80), (0.15, 0.84), (0.30, 0.80), (0.50, 0.74), (0.70, 0.76), (0.85, 0.78), (0.97, 0.70), (1, 0.62)],
        'sill':     [(0, 0.30), (0.10, 0.25), (0.5, 0.21), (0.90, 0.22), (1, 0.26)],
        'hw':       [(0, 0.86), (0.04, 0.885), (0.16, 0.89), (0.30, 0.875), (0.50, 0.865), (0.70, 0.875), (0.84, 0.89), (0.96, 0.87), (1, 0.82)],
        'deckw':    [(0, 0.97), (1, 0.97)],
        'roofw':    [(0, 0.74), (1, 0.75)],
        'cabin':    [(0, 0), (0.20, 0), (0.29, 1), (0.54, 1), (0.62, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.27, 0.5), (0.60, 0.5), (0.60, 0.94), (0.53, 1.45), (0.33, 1.45), (0.27, 1.04)],
        'pillars': [(0.415, 0.432)], 'screen': (0.535, 0.625), 'backlight': (0.215, 0.29),
        'flare_f': 0.035, 'flare_r': 0.045, 'flare_len': 1.3, 'arch': 1.08, 'roof_crown': 0.025, 'sill_in': 0.025,
        'crease': {'shoulder': 0.8, 'belt': 0.8, 'rocker': 0.8, 'roof': 0.7, 'glass': 0.7, 'nose': 0.85, 'tail': 0.92},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # big squared bumper intake with mesh, slim upper grille, slit headlamps, carbon lip
    c.cut('Intake', [(-0.58, 0.20), (0.58, 0.20), (0.62, 0.42), (-0.62, 0.42)], 'z', zf + 0.5, zf - 0.22, back=zf - 0.16, fins=(5, 'h', 0.008))
    c.cut('UpperGrille', [(-0.34, 0.60), (0.34, 0.60), (0.32, 0.66), (-0.32, 0.66)], 'z', zf + 0.5, zf - 0.16, back=zf - 0.1, fins=(1, 'h', 0.01))
    c.lamp('Head', [(0.40, 0.62), (0.80, 0.60), (0.84, 0.70), (0.42, 0.72)], 'z+', 'head',
           elements=[rounded_rect(0.09, 0.07, 0.03, 4, 0.50, 0.665), rounded_rect(0.09, 0.07, 0.03, 4, 0.64, 0.66), [(0.72, 0.64), (0.80, 0.63), (0.81, 0.66), (0.72, 0.67)]])
    c.panel('HoodDuct', [(-0.22, 1.30), (0.22, 1.30), (0.26, 1.62), (-0.26, 1.62)], 'y-', 'Carbon', 0.003)
    c.cut('FenderVent', [(0.85, 0.58), (0.97, 0.58), (0.96, 0.72), (0.85, 0.72)], 'x', 1.3, 0.80, mirror=True, back=0.84, fins=(2, 'h', 0.01))
    # rear: large round tail lamps with an inner ring, tall body-colour wing, carbon diffuser, big exhaust
    for x in (0.46, 0.70):
        c.lamp(f'Tail{x}', rounded_rect(0.17, 0.17, 0.085, 6, x, 0.80), 'z-', 'tail',
               elements=[rounded_rect(0.14, 0.14, 0.07, 6, x, 0.80)])
        c.panel(f'TailRing{x}', rounded_rect(0.06, 0.06, 0.03, 6, x, 0.80), 'z-', 'LampHousing', 0.009, mirror=True)
    c.panel('TailGarnish', [(-0.30, 0.74), (0.30, 0.74), (0.30, 0.86), (-0.30, 0.86)], 'z-', 'Trim', 0.002)
    c.wing(span=1.42, chord=0.26, y=c.top_at(0.0, -1.95) + 0.17, z=-1.84, aoa=6, mount='pylon', mat='Paint', plate=(0.10, 0.04), gurney=0.01, pylon_x=0.36, pylon_w=0.035)
    c.diffuser(fins=4, depth=0.35, rise=0.08, width=0.7)
    c.exhaust([(0.52, 0.30)], r=0.065, length=0.2)
    c.splitter(ext=0.03, mat='Carbon')
    c.skirt(drop=0.015)
    c.line('DoorF', [(0.80, 0.26), (0.80, 0.92)], 'x+', mirror=True)
    c.line('DoorR', [(-0.30, 0.26), (-0.26, 0.92)], 'x+', mirror=True)
    c.line('Hood', [(-0.64, 1.02), (-0.68, 2.22), (0.68, 2.22), (0.64, 1.02)], 'y-')
    c.line('Trunk', [(-0.72, -1.40), (-0.74, -2.12), (0.74, -2.12), (0.72, -1.40)], 'y-')
    c.handle(0.40, 0.86, flush=False)
    c.mirrors(0.60, y_off=0.04)
    c.plate('rear', 0.52, w=0.36, h=0.16)
    c.plate('front', 0.32, w=0.5, h=0.1)
    c.wheels({'style': 'five', 'n': 6, 'w_hub': 0.12, 'w_rim': 0.055, 'dish': 0.045, 'lugs': 5, 'rim_r': 0.235, 'cal_a': 110})
    c.interior(u_dash=0.60, u_seat=0.45, style='sport', seat_mat='Alcantara', dash_mat='Gloss', accent=True, screen=False)
