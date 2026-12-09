"""PBR materials for the car GLBs. Names matter: the game recolours 'Paint' per car and drives
'Brake' as the brake lights. Values are physically plausible (metal is 0 or 1, rough varies)."""
import bpy


def _principled(name, color, metal=0.0, rough=0.5, **extra):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    for k, v in extra.items():
        b.inputs[k].default_value = v
    return m


def hex_rgb(h):
    """sRGB hex → linear RGB (Blender colours are linear)."""
    def lin(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin((h >> 16) & 255), lin((h >> 8) & 255), lin(h & 255))


def build(paint_hex):
    M = {}
    # car paint: metallic flake base + clear coat (exports as KHR_materials_clearcoat)
    M['Paint'] = _principled('Paint', hex_rgb(paint_hex), metal=0.55, rough=0.32, **{'Coat Weight': 1.0, 'Coat Roughness': 0.04})
    g = _principled('Glass', (0.012, 0.016, 0.02), metal=0.0, rough=0.04, **{'Alpha': 0.82, 'Coat Weight': 1.0, 'Coat Roughness': 0.0})
    if hasattr(g, 'surface_render_method'):
        g.surface_render_method = 'BLENDED'  # glTF alphaMode BLEND
    M['Glass'] = g
    M['Trim'] = _principled('Trim', (0.012, 0.012, 0.013), rough=0.55)  # black plastic / rubber seals
    M['Satin'] = _principled('Satin', (0.03, 0.03, 0.032), metal=1.0, rough=0.38)  # satin black metal
    M['Chrome'] = _principled('Chrome', (0.9, 0.9, 0.92), metal=1.0, rough=0.08)
    M['Carbon'] = _principled('Carbon', (0.02, 0.02, 0.022), rough=0.28, **{'Coat Weight': 1.0, 'Coat Roughness': 0.06})
    M['Grille'] = _principled('Grille', (0.006, 0.006, 0.007), rough=0.7)
    M['HeadLight'] = _principled('HeadLight', (0.55, 0.57, 0.6), metal=0.0, rough=0.06, **{'Emission Color': (1.0, 0.95, 0.85, 1), 'Emission Strength': 0.7})
    M['Brake'] = _principled('Brake', (0.35, 0.0, 0.0), rough=0.12, **{'Emission Color': (1.0, 0.02, 0.02, 1), 'Emission Strength': 0.6})
    M['Interior'] = _principled('Interior', (0.03, 0.03, 0.032), rough=0.85)
    M['Leather'] = _principled('Leather', (0.06, 0.02, 0.015), rough=0.55)
    return M
