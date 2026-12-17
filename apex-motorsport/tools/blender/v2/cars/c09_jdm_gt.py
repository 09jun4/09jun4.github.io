"""09 — 90s Japanese twin-turbo GT coupe (design study after the mid-90s Japanese grand tourers:
smooth rounded body, bubble greenhouse with a big curved rear glass, tall hoop wing rising from the
rear fenders, round tail lamps in a smoked bar, oval mouth). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c09', 'name': 'Kaze GT-Z Twin Turbo',
    'paint': (0.82, 0.83, 0.84),  # white
    'mats': {'rim': (0.62, 0.63, 0.65), 'caliper': (0.12, 0.12, 0.13), 'accent': (0.6, 0.05, 0.04), 'leather': (0.04, 0.04, 0.045), 'alcantara': (0.05, 0.05, 0.055),
             'paint_metal': 0.05, 'paint_rough': 0.25},
    'body': {
        'wb': 2.55, 'oh_f': 1.07, 'oh_r': 0.895,
        'tire_f': (0.322, 0.235), 'tire_r': (0.318, 0.255), 'track_f': 1.52, 'track_r': 1.52,
        'top':      [(0, 0.92), (0.05, 0.96), (0.14, 0.99), (0.20, 1.03), (0.26, 1.11), (0.34, 1.22), (0.42, 1.265), (0.50, 1.25), (0.56, 1.12), (0.62, 0.95), (0.72, 0.86), (0.85, 0.78), (0.94, 0.68), (0.99, 0.56), (1, 0.50)],
        'belt':     [(0, 0.88), (0.05, 0.93), (0.15, 0.96), (0.25, 0.93), (0.40, 0.88), (0.55, 0.84), (0.65, 0.83), (0.78, 0.80), (0.90, 0.72), (0.97, 0.62), (1, 0.52)],
        'shoulder': [(0, 0.70), (0.15, 0.80), (0.30, 0.74), (0.50, 0.66), (0.70, 0.68), (0.85, 0.70), (0.95, 0.58), (1, 0.44)],
        'sill':     [(0, 0.30), (0.12, 0.24), (0.5, 0.19), (0.88, 0.20), (1, 0.24)],
        'hw':       [(0, 0.84), (0.05, 0.88), (0.18, 0.905), (0.35, 0.89), (0.50, 0.87), (0.70, 0.885), (0.85, 0.90), (0.95, 0.86), (1, 0.74)],
        'deckw':    [(0, 0.95), (1, 0.95)],
        'roofw':    [(0, 0.62), (1, 0.64)],
        'cabin':    [(0, 0), (0.16, 0), (0.30, 1), (0.52, 1), (0.59, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.28, 0.5), (0.57, 0.5), (0.57, 0.88), (0.50, 1.4), (0.36, 1.4), (0.28, 1.05)],
        'pillars': [], 'screen': (0.505, 0.60), 'backlight': (0.17, 0.31),
        'flare_f': 0.015, 'flare_r': 0.03, 'flare_len': 1.6, 'arch': 1.1, 'roof_crown': 0.05,
        'crease': {'shoulder': 0.35, 'belt': 0.35, 'rocker': 0.6, 'roof': 0.35, 'glass': 0.5, 'nose': 0.55, 'tail': 0.8},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # oval mouth with a slat, round fog lamps, slim triangular headlamps with three projectors
    c.cut('Mouth', poly_smooth(rounded_rect(0.80, 0.20, 0.10, 6, 0, 0.30), 1), 'z', zf + 0.5, zf - 0.3, back=zf - 0.24, fins=(1, 'h', 0.016))
    for s in (1, -1):
        c.lamp(f'Fog{s}', rounded_rect(0.09, 0.09, 0.045, 6, s * 0.62, 0.30), 'z+', 'head', mirror=False, elements=[rounded_rect(0.06, 0.06, 0.03, 6, s * 0.62, 0.30)])
    c.lamp('Head', [(0.40, 2.12), (0.80, 1.92), (0.84, 2.00), (0.50, 2.22)], 'y-', 'head',
           elements=[rounded_rect(0.07, 0.07, 0.035, 6, x, z) for x, z in ((0.52, 2.13), (0.62, 2.08), (0.72, 2.02))])
    c.lamp('Indicator', [(0.74, 0.44), (0.86, 0.42), (0.86, 0.47), (0.74, 0.49)], 'z+', 'amber')
    # smoked full-width tail bar with round lamps, single big exhaust, hoop wing from the rear fenders
    c.panel('TailBar', [(-0.84, 0.70), (0.84, 0.70), (0.84, 0.84), (-0.84, 0.84)], 'z-', 'LampHousing', 0.002)
    for x in (0.48, 0.70):
        c.lamp(f'Tail{x}', rounded_rect(0.13, 0.13, 0.065, 6, x, 0.77), 'z-', 'tail', elements=[rounded_rect(0.10, 0.10, 0.05, 6, x, 0.77)])
    c.exhaust([(0.55, 0.30)], r=0.06, length=0.2)
    c.wing(span=1.60, chord=0.24, y=c.top_at(0.0, -1.95) + 0.22, z=-1.86, aoa=4, mount='pylon', mat='Paint', plate=(0.05, 0.02), gurney=0.0, pylon_x=0.47, pylon_w=0.06)
    c.line('DoorF', [(0.84, 0.26), (0.84, 0.86)], 'x+', mirror=True)
    c.line('DoorR', [(-0.40, 0.26), (-0.36, 0.86)], 'x+', mirror=True)
    c.line('Hood', [(-0.62, 0.95), (-0.66, 2.20), (0.66, 2.20), (0.62, 0.95)], 'y-')
    c.line('Trunk', [(-0.70, -1.45), (-0.72, -2.10), (0.72, -2.10), (0.70, -1.45)], 'y-')
    c.handle(0.40, 0.78)
    c.mirrors(0.56, y_off=0.04)
    c.plate('rear', 0.50, w=0.36, h=0.16)
    c.plate('front', 0.24, w=0.5, h=0.1)
    c.wheels({'style': 'five', 'n': 5, 'w_hub': 0.17, 'w_rim': 0.10, 'dish': 0.04, 'lugs': 5, 'rim_r': 0.215, 'cal_a': 110})
    c.interior(u_dash=0.57, u_seat=0.42, style='gt', seat_mat='Leather', dash_mat='Gloss', accent=False, screen=False)
