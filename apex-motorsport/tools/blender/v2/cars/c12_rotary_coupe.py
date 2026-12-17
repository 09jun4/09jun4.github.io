"""12 — early-90s Japanese rotary sports coupe (design study after the twin-turbo rotary coupes of
1992-2002: low flowing body, fenders swelling above a low bonnet, double-bubble roof, pop-up lamp
lids, wide oval mouth, oval smoked tail lamps, integrated hoop spoiler). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect

DESIGN = {
    'id': 'c12', 'name': 'Rotora FX-2R',
    'paint': (0.55, 0.0, 0.03),  # crimson
    'mats': {'rim': (0.6, 0.61, 0.63), 'caliper': (0.12, 0.12, 0.13), 'accent': (0.5, 0.05, 0.04), 'leather': (0.04, 0.04, 0.045), 'alcantara': (0.05, 0.05, 0.055),
             'paint_metal': 0.35, 'paint_rough': 0.25},
    'body': {
        'wb': 2.425, 'oh_f': 1.00, 'oh_r': 0.87,
        'tire_f': (0.316, 0.225), 'tire_r': (0.316, 0.235), 'track_f': 1.46, 'track_r': 1.46,
        'top':      [(0, 0.80), (0.05, 0.87), (0.14, 0.93), (0.22, 1.03), (0.30, 1.17), (0.40, 1.225), (0.50, 1.22), (0.56, 1.12), (0.62, 0.92), (0.70, 0.78), (0.82, 0.70), (0.92, 0.62), (0.98, 0.50), (1, 0.42)],
        'belt':     [(0, 0.78), (0.05, 0.86), (0.14, 0.91), (0.24, 0.90), (0.40, 0.84), (0.55, 0.80), (0.68, 0.81), (0.78, 0.83), (0.88, 0.76), (0.96, 0.62), (1, 0.48)],
        'shoulder': [(0, 0.62), (0.15, 0.76), (0.30, 0.74), (0.50, 0.62), (0.70, 0.64), (0.80, 0.70), (0.92, 0.60), (1, 0.42)],
        'sill':     [(0, 0.28), (0.12, 0.22), (0.5, 0.18), (0.88, 0.19), (1, 0.22)],
        'hw':       [(0, 0.76), (0.06, 0.86), (0.18, 0.90), (0.34, 0.86), (0.50, 0.82), (0.66, 0.84), (0.78, 0.88), (0.92, 0.84), (0.98, 0.76), (1, 0.62)],
        'deckw':    [(0, 0.94), (0.5, 0.84), (1, 0.92)],
        'roofw':    [(0, 0.56), (1, 0.58)],
        'cabin':    [(0, 0), (0.14, 0), (0.28, 1), (0.55, 1), (0.62, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.27, 0.5), (0.60, 0.5), (0.60, 0.84), (0.53, 1.4), (0.38, 1.4), (0.27, 1.0)],
        'pillars': [], 'screen': (0.53, 0.63), 'backlight': (0.15, 0.29),
        'flare_f': 0.05, 'flare_r': 0.06, 'flare_len': 1.6, 'arch': 1.1, 'roof_crown': -0.025,
        'crease': {'shoulder': 0.3, 'belt': 0.3, 'rocker': 0.6, 'roof': 0.3, 'glass': 0.5, 'nose': 0.4, 'tail': 0.45},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # wide oval mouth, pop-up lamp lids, small parking lamps in the corners
    c.cut('Mouth', poly_smooth([(-0.46, 0.22), (0.46, 0.22), (0.56, 0.30), (0.40, 0.38), (-0.40, 0.38), (-0.56, 0.30)], 2), 'z', zf + 0.5, zf - 0.3, back=zf - 0.22, fins=(1, 'h', 0.012))
    for s in (1, -1):
        c.line(f'PopUp{s}', [(s * 0.40, 1.62), (s * 0.72, 1.58), (s * 0.74, 1.86), (s * 0.44, 1.90), (s * 0.40, 1.62)], 'y-', width=0.006)
    c.lamp('Park', poly_smooth([(0.52, 0.36), (0.72, 0.34), (0.74, 0.40), (0.56, 0.42)], 1), 'z+', 'amber')
    c.cut('BrakeDuct', poly_smooth([(0.56, 0.20), (0.70, 0.20), (0.70, 0.27), (0.58, 0.27)], 1), 'z', zf + 0.5, zf - 0.34, mirror=True, back=zf - 0.28)
    # oval smoked tail lens with three round lamps a side, body-colour hoop spoiler, twin exhausts
    c.panel('TailLens', poly_smooth([(-0.76, 0.62), (0.76, 0.62), (0.80, 0.67), (0.76, 0.72), (-0.76, 0.72), (-0.80, 0.67)], 2), 'z-', 'LampHousing', 0.002)
    for x in (0.38, 0.54, 0.70):
        c.lamp(f'Tail{x}', rounded_rect(0.10, 0.08, 0.04, 6, x, 0.67), 'z-', 'tail' if x != 0.38 else 'amber', elements=[rounded_rect(0.07, 0.05, 0.025, 6, x, 0.67)])
    c.wing(span=1.40, chord=0.20, y=c.top_at(0.0, -1.84) + 0.11, z=-1.84, aoa=1, mount='pylon', mat='Paint', plate=(0.02, 0.01), gurney=0.0, pylon_x=0.54, pylon_w=0.05)
    c.exhaust([(0.42, 0.27), (0.56, 0.27)], r=0.04, length=0.18)
    c.line('DoorF', [(0.68, 0.24), (0.68, 0.78)], 'x+', mirror=True)
    c.line('DoorR', [(-0.42, 0.24), (-0.38, 0.84)], 'x+', mirror=True)
    c.line('Hood', [(-0.36, 0.94), (-0.38, 1.98), (0.38, 1.98), (0.36, 0.94)], 'y-')
    c.handle(0.38, 0.74)
    c.mirrors(0.59, y_off=0.04)
    c.plate('rear', 0.46, w=0.36, h=0.14)
    c.wheels({'style': 'five', 'n': 5, 'w_hub': 0.10, 'w_rim': 0.04, 'twist': 0.12, 'dish': 0.035, 'lugs': 5, 'rim_r': 0.215, 'cal_a': 110})
    c.interior(u_dash=0.60, u_seat=0.44, style='sport', seat_mat='Leather', dash_mat='Gloss', accent=False, screen=False)
