"""07 — late-60s American muscle coupe (design study after the big-block fastback coupes of 1968-70:
long flat bonnet, short deck, full-width recessed grille, chrome bumpers, coke-bottle hips, round
tail lamps). Original shapes; fictional maker."""
from core import poly_smooth, rounded_rect, prism, bevel

DESIGN = {
    'id': 'c07', 'name': 'Marauder 440 Tri-Carb',
    'paint': (0.03, 0.16, 0.07),  # deep green
    'mats': {'rim': (0.75, 0.76, 0.78), 'rim_metal': 1.0, 'rim_rough': 0.12, 'caliper': (0.15, 0.15, 0.15), 'accent': (0.05, 0.05, 0.05),
             'leather': (0.04, 0.035, 0.035), 'alcantara': (0.05, 0.05, 0.05), 'paint_metal': 0.5},
    'body': {
        'wb': 2.972, 'oh_f': 1.00, 'oh_r': 1.311,
        'tire_f': (0.335, 0.235), 'tire_r': (0.340, 0.255), 'track_f': 1.51, 'track_r': 1.51,
        'top':      [(0, 0.98), (0.06, 1.0), (0.16, 1.02), (0.25, 1.05), (0.31, 1.20), (0.37, 1.34), (0.45, 1.37), (0.51, 1.35), (0.56, 1.13), (0.61, 0.98), (0.75, 0.96), (0.90, 0.94), (0.97, 0.91), (1, 0.85)],
        'belt':     [(0, 0.96), (0.08, 0.99), (0.20, 1.0), (0.28, 0.97), (0.36, 0.91), (0.50, 0.90), (0.62, 0.92), (0.80, 0.94), (0.95, 0.92), (1, 0.86)],
        'shoulder': [(0, 0.82), (0.15, 0.87), (0.28, 0.84), (0.40, 0.76), (0.60, 0.77), (0.75, 0.82), (0.88, 0.84), (1, 0.80)],
        'sill':     [(0, 0.32), (0.12, 0.26), (0.5, 0.23), (0.9, 0.25), (1, 0.30)],
        'hw':       [(0, 0.93), (0.04, 0.96), (0.20, 0.975), (0.36, 0.955), (0.50, 0.945), (0.70, 0.955), (0.85, 0.965), (0.97, 0.95), (1, 0.92)],
        'deckw':    [(0, 0.97), (1, 0.97)],
        'roofw':    [(0, 0.66), (1, 0.68)],
        'cabin':    [(0, 0), (0.24, 0), (0.32, 1), (0.53, 1), (0.585, 0), (1, 0)],
        'side_glass': None, 'dlo': [(0.31, 0.5), (0.57, 0.5), (0.57, 1.0), (0.515, 1.5), (0.40, 1.5), (0.33, 1.06)],
        'pillars': [], 'screen': (0.525, 0.59), 'backlight': (0.265, 0.33),
        'flare_f': 0.0, 'flare_r': 0.025, 'flare_len': 2.0, 'arch': 1.12, 'roof_crown': 0.03, 'sill_in': 0.04,
        'crease': {'shoulder': 0.7, 'belt': 0.85, 'rocker': 0.6, 'roof': 0.6, 'glass': 0.7, 'nose': 0.95, 'tail': 0.95},
    },
}


def bumper(c, name, z0, z1, y0, y1, hw):
    """a wrap-around chrome blade"""
    b = prism(name, [(-hw, y0), (hw, y0), (hw, y1), (-hw, y1)], 'z', z0, z1, c.root)
    b.data.materials.append(c.M['Chrome'])
    bevel(b, 0.012, 3, 30)
    return b


def details(c):
    zf, zr = c.z(1), c.z(0)
    # full-width recessed grille with vertical bars and a chrome surround (lamps hide behind it)
    g = [(-0.86, 0.52), (0.86, 0.52), (0.88, 0.80), (-0.88, 0.80)]
    c.cut('Grille', g, 'z', zf + 0.5, zf - 0.12, back=zf - 0.10, fins=(16, 'v', 0.012))
    c.line('GrilleSurround', g + [g[0]], 'z+', width=0.022, mat='Chrome', lift=0.003)
    c.lamp('Park', rounded_rect(0.16, 0.05, 0.02, 2, 0.70, 0.46), 'z+', 'amber')
    bumper(c, 'BumperF', zf - 0.10, zf + 0.06, 0.34, 0.46, 0.95)
    bumper(c, 'BumperR', zr - 0.06, zr + 0.10, 0.40, 0.50, 0.95)
    # recessed black tail panel with quad round lamps
    c.cut('TailPanel', [(-0.86, 0.56), (0.86, 0.56), (0.86, 0.84), (-0.86, 0.84)], 'z', zr - 0.5, zr + 0.06, back=zr + 0.05, back_mat='Trim')
    for x in (0.38, 0.66):
        c.lamp(f'Tail{x}', rounded_rect(0.20, 0.20, 0.10, 6, x, 0.70), 'z-', 'tail', elements=[rounded_rect(0.16, 0.16, 0.08, 6, x, 0.70)], lens=True)
    c.exhaust([(-0.62, 0.30), (0.62, 0.30)], r=0.04, length=0.18, mat='Chrome')
    # bonnet: twin raised scoops; side scallops along the doors; chrome window trim
    for s in (-1, 1):
        sc = prism('HoodScoop', [(s * 0.18 - 0.11, 0.0), (s * 0.18 + 0.11, 0.0), (s * 0.18 + 0.08, 0.06), (s * 0.18 - 0.08, 0.06)], 'z', 1.0, 1.55, c.root)
        y = c.top_at(s * 0.18, 1.3)
        for v in sc.data.vertices:
            v.co.z += y - 0.01
        sc.data.materials.append(c.M['Paint'])
        bevel(sc, 0.01, 2, 30)
        m = prism('HoodScoopMouth', [(s * 0.18 - 0.07, y + 0.004), (s * 0.18 + 0.07, y + 0.004), (s * 0.18 + 0.06, y + 0.045), (s * 0.18 - 0.06, y + 0.045)], 'z', 1.548, 1.556, c.root)
        m.data.materials.append(c.M['Grille'])
    c.line('Scallop', [(1.0, 0.62), (0.2, 0.60), (-0.6, 0.62)], 'x+', width=0.012, mat='Trim', mirror=True)
    c.line('Rocker', [(1.15, 0.30), (-1.15, 0.30)], 'x+', width=0.02, mat='Chrome', mirror=True)
    c.line('DoorF', [(0.90, 0.30), (0.88, 0.96)], 'x+', mirror=True)
    c.line('DoorR', [(-0.32, 0.30), (-0.30, 0.96)], 'x+', mirror=True)
    c.line('Hood', [(-0.84, 0.92), (-0.86, 2.40), (0.86, 2.40), (0.84, 0.92)], 'y-')
    c.line('Trunk', [(-0.80, -1.60), (-0.82, -2.70), (0.82, -2.70), (0.80, -1.60)], 'y-')
    c.handle(0.505, 0.88, flush=False)
    c.mirrors(0.575, y_off=0.02, size=(0.12, 0.08, 0.08), stalk=0.06, mat='Chrome')
    c.plate('rear', 0.45, w=0.32, h=0.16)
    c.wheels({'style': 'five', 'n': 5, 'w_hub': 0.11, 'w_rim': 0.07, 'dish': 0.05, 'lugs': 5, 'rim_r': 0.205, 'hub': 0.07, 'cal_a': 100, 'spoke_mat': 'Chrome'})
    c.interior(u_dash=0.56, u_seat=0.42, style='gt', seat_mat='Leather', dash_mat='Gloss', accent=False, screen=False)
