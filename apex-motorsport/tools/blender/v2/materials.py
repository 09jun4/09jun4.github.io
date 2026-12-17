"""PBR materials (Principled BSDF -> glTF). The game re-tints 'Paint' per car colour and drives
'Brake' with the brake pedal; every other material is fixed per car."""
import bpy


def _img(name, size, fn):
    """small generated texture (packed into the GLB)"""
    im = bpy.data.images.new(name, size, size)
    px = [0.0] * (size * size * 4)
    for y in range(size):
        for x in range(size):
            r, g, b = fn(x, y, size)
            i = (y * size + x) * 4
            px[i:i + 4] = (r, g, b, 1.0)
    im.pixels = px
    im.pack()
    return im


def _carbon(x, y, n):
    # 2x2 twill: tows 8 px wide, alternating direction, soft edges
    t = 8
    cx, cy = (x // t), (y // t)
    along = (cx + cy) % 2
    f = (x % t) / t if along else (y % t) / t
    shade = 0.10 + 0.10 * (1 - abs(f - 0.5) * 2) ** 0.6
    shade *= 0.85 + 0.15 * (((x + 2 * y) // t) % 3) / 2
    return shade, shade, shade * 1.05


def _tread(x, y, n):
    # tyre sidewall/tread roughness variation
    v = 0.78 + 0.12 * (((x * 7 + y * 13) % 17) / 17)
    return v, v, v


def make(name, color=(0.5, 0.5, 0.5), metal=0.0, rough=0.5, clear=0.0, clear_rough=0.03, emit=None, strength=1.0,
         alpha=1.0, tex=None, tex_scale=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Metallic'].default_value = metal
    p.inputs['Roughness'].default_value = rough
    if clear:
        p.inputs['Coat Weight'].default_value = clear
        p.inputs['Coat Roughness'].default_value = clear_rough
    if emit:
        p.inputs['Emission Color'].default_value = (*emit, 1)
        p.inputs['Emission Strength'].default_value = strength
    if alpha < 1:
        p.inputs['Alpha'].default_value = alpha
        m.blend_method = 'BLEND' if hasattr(m, 'blend_method') else None
        try:
            m.surface_render_method = 'BLENDED'
        except Exception:
            pass
    if tex:
        nt = m.node_tree
        ti = nt.nodes.new('ShaderNodeTexImage')
        ti.image = tex
        if tex_scale != 1.0:
            tc = nt.nodes.new('ShaderNodeTexCoord')
            mp = nt.nodes.new('ShaderNodeMapping')
            mp.inputs['Scale'].default_value = (tex_scale, tex_scale, 1)
            nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
            nt.links.new(mp.outputs['Vector'], ti.inputs['Vector'])
        nt.links.new(ti.outputs['Color'], p.inputs['Base Color'])
    return m


def build(d):
    """d: the car's design dict (paint colour, accents, interior colours)"""
    c = d.get('mats', {})
    carbon = _img('carbon', 64, _carbon)
    M = {
        'Paint': make('Paint', d['paint'], metal=c.get('paint_metal', 0.55), rough=c.get('paint_rough', 0.32), clear=1.0, clear_rough=0.03),
        'Glass': make('Glass', (0.02, 0.025, 0.03), metal=0.0, rough=0.02, alpha=0.32),
        'Trim': make('Trim', (0.018, 0.018, 0.02), rough=0.55),  # matte black plastic
        'Gloss': make('Gloss', (0.01, 0.01, 0.012), rough=0.12, clear=0.6),  # piano black
        'Chrome': make('Chrome', (0.92, 0.92, 0.94), metal=1.0, rough=0.06),
        'Metal': make('Metal', (0.62, 0.63, 0.65), metal=1.0, rough=0.38),  # brushed / cast
        'Rim': make('Rim', c.get('rim', (0.55, 0.56, 0.58)), metal=c.get('rim_metal', 0.9), rough=c.get('rim_rough', 0.3)),
        'Carbon': make('Carbon', (0.1, 0.1, 0.1), metal=0.2, rough=0.28, clear=0.8, tex=carbon, tex_scale=c.get('carbon_scale', 8)),
        'Rubber': make('Rubber', (0.028, 0.028, 0.03), rough=0.88),
        'Disc': make('Disc', (0.4, 0.4, 0.42), metal=1.0, rough=0.45),
        'Caliper': make('Caliper', c.get('caliper', (0.75, 0.05, 0.04)), metal=0.1, rough=0.35, clear=0.5),
        'Lamp': make('Lamp', (0.9, 0.92, 0.95), rough=0.05, emit=(0.95, 0.97, 1.0), strength=2.0),  # headlamp LEDs
        'LampHousing': make('LampHousing', (0.05, 0.05, 0.055), metal=0.8, rough=0.2),
        'Lens': make('Lens', (0.6, 0.62, 0.65), rough=0.02, alpha=0.25),
        'Brake': make('Brake', (0.5, 0.02, 0.02), rough=0.15, emit=(1, 0.05, 0.03), strength=0.6),
        'Amber': make('Amber', (0.9, 0.45, 0.02), rough=0.15, emit=(1, 0.45, 0.02), strength=0.4),
        'Grille': make('Grille', (0.012, 0.012, 0.014), metal=0.3, rough=0.4),
        'Leather': make('Leather', c.get('leather', (0.05, 0.045, 0.045)), rough=0.55),
        'Alcantara': make('Alcantara', c.get('alcantara', (0.035, 0.035, 0.04)), rough=0.95),
        'Accent': make('Accent', c.get('accent', (0.8, 0.1, 0.05)), rough=0.4),  # stitching / trim colour
        'Screen': make('Screen', (0.02, 0.03, 0.05), rough=0.1, emit=(0.15, 0.35, 0.6), strength=0.8),
        'Tire': make('Tire', (0.03, 0.03, 0.032), rough=0.9),
    }
    return M
