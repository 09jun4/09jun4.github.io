"""11 — mid-80s Japanese RWD hatchback (design study after the light rear-drive 1.6 hatchbacks of
1983-87: small boxy three-door, upright glass, pop-up lamp lids, two-tone body with a black lower
half, black bumpers, full-width tail lamp band). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect, prism, bevel

DESIGN = {
    'id': 'c11', 'name': 'Hachi Sprint 16V',
    'paint': (0.84, 0.85, 0.86),  # white over black
    'mats': {'rim': (0.62, 0.63, 0.65), 'caliper': (0.15, 0.15, 0.15), 'accent': (0.12, 0.12, 0.13), 'leather': (0.06, 0.06, 0.065), 'alcantara': (0.08, 0.08, 0.085),
             'paint_metal': 0.0, 'paint_rough': 0.3},
    'body': {
        'wb': 2.40, 'oh_f': 0.93, 'oh_r': 0.875,
        'tire_f': (0.289, 0.185), 'tire_r': (0.289, 0.185), 'track_f': 1.355, 'track_r': 1.345,
        'top':      [(0, 0.98), (0.03, 1.06), (0.08, 1.16), (0.16, 1.26), (0.24, 1.32), (0.40, 1.335), (0.50, 1.32), (0.56, 1.16), (0.61, 0.98), (0.66, 0.92), (0.80, 0.88), (0.94, 0.82), (0.99, 0.72), (1, 0.66)],
        'belt':     [(0, 0.94), (0.04, 0.95), (0.20, 0.93), (0.40, 0.90), (0.60, 0.87), (0.80, 0.84), (0.95, 0.78), (1, 0.68)],
        'shoulder': [(0, 0.76), (0.20, 0.78), (0.50, 0.74), (0.80, 0.74), (0.97, 0.68), (1, 0.58)],
        'sill':     [(0, 0.30), (0.12, 0.26), (0.5, 0.22), (0.90, 0.24), (1, 0.28)],
        'hw':       [(0, 0.78), (0.04, 0.80), (0.20, 0.81), (0.50, 0.80), (0.80, 0.81), (0.96, 0.79), (1, 0.75)],
        'deckw':    [(0, 0.96), (1, 0.96)],
        'roofw':    [(0, 0.78), (1, 0.79)],
        'cabin':    [(0, 0), (0.03, 0.6), (0.10, 1), (0.54, 1), (0.61, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.12, 0.5), (0.59, 0.5), (0.59, 0.92), (0.525, 1.45), (0.20, 1.45), (0.12, 1.0)],
        'pillars': [(0.375, 0.39)], 'screen': (0.52, 0.61), 'backlight': (0.025, 0.17),
        'lower_tone': (0.56, 'Gloss'), 'flare_f': 0.0, 'flare_r': 0.0, 'arch': 1.14, 'roof_crown': 0.02, 'sill_in': 0.02,
        'crease': {'shoulder': 0.8, 'belt': 0.85, 'rocker': 0.8, 'roof': 0.75, 'glass': 0.75, 'nose': 0.9, 'tail': 0.92},
    },
}


def details(c):
    zf, zr = c.z(1), c.z(0)
    # two-tone: black lower half with a moulding line
    c.line('Moulding', [(2.1, 0.57), (-2.05, 0.57)], 'x+', width=0.03, mat='Trim', mirror=True, lift=0.004)
    # black wrap-around bumpers with indicators and a slot grille
    for name, z0, z1 in (('BumperF', zf - 0.10, zf + 0.06), ('BumperR', zr - 0.06, zr + 0.10)):
        b = prism(name, [(-0.80, 0.30), (0.80, 0.30), (0.80, 0.46), (-0.80, 0.46)], 'z', z0, z1, c.root)
        b.data.materials.append(c.M['Trim'])
        bevel(b, 0.02, 3, 30)
    c.cut('Grille', [(-0.30, 0.50), (0.30, 0.50), (0.30, 0.58), (-0.30, 0.58)], 'z', zf + 0.5, zf - 0.12, back=zf - 0.08, fins=(2, 'h', 0.008))
    c.lamp('IndF', [(0.40, 0.48), (0.68, 0.48), (0.68, 0.56), (0.40, 0.56)], 'z+', 'amber', elements=[[(0.42, 0.49), (0.54, 0.49), (0.54, 0.55), (0.42, 0.55)], [(0.56, 0.49), (0.66, 0.49), (0.66, 0.55), (0.56, 0.55)]])
    # pop-up lamp lids (closed) on the bonnet corners
    for s in (1, -1):
        c.line(f'PopUp{s}', [(s * 0.36, 1.78), (s * 0.70, 1.76), (s * 0.70, 2.06), (s * 0.36, 2.08), (s * 0.36, 1.78)], 'y-', width=0.006)
    c.line('Hood', [(-0.64, 0.98), (-0.66, 1.72), (0.66, 1.72), (0.64, 0.98)], 'y-')
    # full-width tail lamp band across the hatch, single exhaust, small roof spoiler
    c.lamp('Tail', [(-0.76, 0.66), (0.76, 0.66), (0.76, 0.82), (-0.76, 0.82)], 'z-', 'tail', mirror=False,
           elements=[[(x0, 0.68), (x1, 0.68), (x1, 0.80), (x0, 0.80)] for x0, x1 in ((-0.74, -0.46), (0.46, 0.74), (-0.30, 0.30))])
    for s in (1, -1):
        c.panel(f'TailAmber{s}', [(s * 0.44, 0.68), (s * 0.32, 0.68), (s * 0.32, 0.80), (s * 0.44, 0.80)], 'z-', 'Amber', 0.006)
    c.exhaust([(0.48, 0.27)], r=0.035, length=0.15)
    c.line('DoorF', [(0.72, 0.26), (0.72, 0.92)], 'x+', mirror=True)
    c.line('DoorR', [(-0.40, 0.26), (-0.36, 0.92)], 'x+', mirror=True)
    c.handle(0.38, 0.80, flush=False)
    c.mirrors(0.585, y_off=0.03, size=(0.12, 0.08, 0.09), stalk=0.07, mat='Trim')
    c.plate('rear', 0.52, w=0.36, h=0.14)
    c.wheels({'style': 'mesh', 'n': 8, 'w_rim': 0.03, 'twist': 0.45, 'dish': 0.03, 'lugs': 4, 'rim_r': 0.18, 'hub': 0.06, 'cal_a': 110})
    c.interior(u_dash=0.58, u_seat=0.43, style='gt', seat_mat='Alcantara', dash_mat='Gloss', accent=False, screen=False, seat_w=0.46)
