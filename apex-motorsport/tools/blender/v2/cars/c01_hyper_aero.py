"""01 — track-focused aero hypercar (design study after the extreme Swedish hypercars: low, wide,
huge intakes, swan-neck rear wing, deep diffuser). Original shapes; fictional maker."""

DESIGN = {
    'id': 'c01', 'name': 'Vargr HX-R',
    'paint': (0.32, 0.34, 0.37),  # liquid silver
    'mats': {'rim': (0.08, 0.08, 0.09), 'caliper': (0.9, 0.55, 0.05), 'accent': (0.9, 0.55, 0.05), 'leather': (0.03, 0.03, 0.035), 'alcantara': (0.04, 0.04, 0.045)},
    'body': {
        'wb': 2.70, 'oh_f': 1.03, 'oh_r': 0.88,
        'tire_f': (0.347, 0.265), 'tire_r': (0.364, 0.325), 'track_f': 1.71, 'track_r': 1.66,
        'top':      [(0, 0.80), (0.05, 0.92), (0.14, 0.97), (0.28, 1.04), (0.40, 1.15), (0.50, 1.205), (0.58, 1.17), (0.66, 0.98), (0.72, 0.80), (0.84, 0.69), (0.93, 0.56), (0.985, 0.40), (1, 0.31)],
        'belt':     [(0, 0.78), (0.05, 0.87), (0.14, 0.92), (0.32, 0.94), (0.48, 0.90), (0.62, 0.84), (0.72, 0.80), (0.80, 0.77), (0.90, 0.66), (0.96, 0.52), (0.99, 0.38), (1, 0.30)],
        'shoulder': [(0, 0.64), (0.18, 0.80), (0.34, 0.74), (0.50, 0.60), (0.66, 0.62), (0.78, 0.66), (0.92, 0.48), (0.98, 0.32), (1, 0.25)],
        'sill':     [(0, 0.26), (0.2, 0.20), (0.5, 0.15), (0.8, 0.16), (1, 0.13)],
        'hw':       [(0, 0.80), (0.03, 0.92), (0.12, 0.98), (0.22, 1.0), (0.36, 0.97), (0.50, 0.90), (0.64, 0.92), (0.78, 0.98), (0.92, 0.93), (0.975, 0.84), (1, 0.66)],
        'deckw':    [(0, 0.97), (0.3, 0.92), (0.5, 0.84), (0.7, 0.92), (1, 0.97)],
        'roofw':    [(0, 0.55), (0.5, 0.56), (1, 0.6)],
        'cabin':    [(0, 0), (0.33, 0), (0.39, 1), (0.63, 1), (0.69, 0), (1, 0)],
        'side_glass': (0.405, 0.645), 'pillars': [], 'screen': (0.585, 0.695), 'backlight': (0.335, 0.395),
        'flare_f': 0.035, 'flare_r': 0.06, 'flare_len': 1.5, 'arch': 1.1,
        'crease': {'shoulder': 0.75, 'belt': 0.55, 'rocker': 0.8, 'roof': 0.45, 'glass': 0.6, 'nose': 0.75, 'tail': 0.95},
    },
}


from core import poly_smooth, rounded_rect


def details(c):
    # big corner intakes in the nose with horizontal slats, and a centre splitter intake
    c.cut('IntakeF', poly_smooth([(0.40, 0.15), (0.80, 0.16), (0.82, 0.29), (0.70, 0.34), (0.46, 0.30)], 1), 'z', 2.7, 2.0, mirror=True, back=2.14, fins=(3, 'h', 0.008))
    c.cut('IntakeC', poly_smooth([(-0.30, 0.15), (0.30, 0.15), (0.26, 0.24), (-0.26, 0.24)], 1), 'z', 2.7, 2.1, back=2.2, fins=(5, 'v', 0.008))
    # bonnet vents (heat extraction over the radiators)
    c.cut('HoodVent', poly_smooth([(0.14, 1.52), (0.40, 1.56), (0.42, 1.86), (0.18, 1.84)], 1), 'y', 1.3, 0.45, mirror=True, back=0.52, fins=(4, 'h', 0.01))
    # side intake behind the door, feeding the engine
    c.cut('SideIntake', poly_smooth([(-0.12, 0.42), (-0.70, 0.44), (-0.78, 0.80), (-0.30, 0.82)], 3), 'x', 1.3, 0.78, mirror=True, back=0.82)
    # rear: open mesh panel between the lamps
    c.cut('RearMesh', poly_smooth([(-0.72, 0.36), (0.72, 0.36), (0.70, 0.60), (-0.70, 0.60)], 1), 'z', -2.6, -2.05, back=-2.12, fins=(6, 'h', 0.006))
    # lamps: slim LED blades on the nose corners, C-shaped tail lamps
    c.lamp('HeadL', poly_smooth([(0.42, 1.96), (0.78, 1.72), (0.86, 1.86), (0.50, 2.10)], 1), 'y-', 'head',
           elements=[[(0.47, 1.97), (0.77, 1.77), (0.79, 1.81), (0.49, 2.01)], [(0.52, 2.04), (0.81, 1.85), (0.83, 1.88), (0.54, 2.07)]])
    c.lamp('Tail', [(0.62, 0.62), (0.88, 0.62), (0.90, 0.68), (0.66, 0.70)], 'z-', 'tail',
           elements=[[(0.64, 0.64), (0.87, 0.64), (0.88, 0.665), (0.66, 0.67)]])
    c.lamp('TailLow', [(0.76, 0.34), (0.90, 0.34), (0.90, 0.60), (0.80, 0.60)], 'z-', 'tail', elements=[[(0.80, 0.37), (0.88, 0.37), (0.88, 0.57), (0.82, 0.57)]])
    # shut lines
    c.line('DoorF', [(0.78, 0.24), (0.74, 0.60), (0.62, 0.86)], 'x+', mirror=True)
    c.line('DoorR', [(-0.08, 0.24), (-0.06, 0.80)], 'x+', mirror=True)
    c.line('Frunk', [(-0.5, 1.2), (-0.52, 1.95), (0.52, 1.95), (0.5, 1.2)], 'y-')
    c.handle(0.48, 0.74)
    # aero
    c.splitter(ext=0.07)
    c.diffuser(fins=6, depth=0.55, rise=0.16)
    c.skirt()
    c.wing(span=1.72, chord=0.30, y=1.24, z=-1.86, aoa=10, mount='swan', plate=(0.34, 0.16))
    c.mirrors(0.66, y_off=0.06)
    c.exhaust([(-0.16, 0.46), (0.16, 0.46)], r=0.055, length=0.2)
    c.plate('rear', 0.22)
    c.wheels({'style': 'y', 'n': 5, 'centerlock': True, 'w_hub': 0.17, 'w_rim': 0.07, 'gap': 0.13, 'twist': 0.15, 'dish': 0.035, 'cal_a': 110})
    c.interior(u_dash=0.62, u_seat=0.47)
