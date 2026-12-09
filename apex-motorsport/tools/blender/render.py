"""QA renders: studio lighting (softboxes + gradient world), shadow-catching floor, fixed views."""
import math
import bpy
from mathutils import Vector


def studio():
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 48
    sc.cycles.use_denoising = True
    sc.view_settings.view_transform = 'AgX'
    w = bpy.data.worlds.new('Studio')
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes['Background']
    grad = nt.nodes.new('ShaderNodeTexGradient')
    tc = nt.nodes.new('ShaderNodeTexCoord')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    mapn = nt.nodes.new('ShaderNodeMapping')
    mapn.inputs['Rotation'].default_value = (0, math.pi / 2, 0)  # vertical gradient: dark floor → bright top
    nt.links.new(tc.outputs['Generated'], mapn.inputs['Vector'])
    nt.links.new(mapn.outputs['Vector'], grad.inputs['Vector'])
    nt.links.new(grad.outputs['Fac'], ramp.inputs['Fac'])
    ramp.color_ramp.elements[0].color = (0.02, 0.022, 0.026, 1)
    ramp.color_ramp.elements[1].color = (0.5, 0.52, 0.56, 1)
    nt.links.new(ramp.outputs['Color'], bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 0.6
    for name, loc, size, power in (('Key', (3.5, -3, 5), 4, 900), ('Fill', (-4, 2, 3), 5, 350), ('Top', (0, 0, 6), 6, 500), ('Rim', (0, 5, 2.5), 3, 400)):
        ld = bpy.data.lights.new(name, 'AREA')
        ld.size, ld.energy = size, power
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 0.5)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        sc.collection.objects.link(lo)
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
    floor = bpy.context.object
    floor.name = 'QA_Floor'
    fm = bpy.data.materials.new('QA_Floor')
    fm.use_nodes = True
    fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.06, 0.065, 0.075, 1)
    fm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.35
    floor.data.materials.append(fm)
    cam = bpy.data.objects.new('QA_Cam', bpy.data.cameras.new('QA_Cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    return cam


VIEWS = {  # name: (azimuth deg from the front, elevation deg, distance factor, lens)
    'front': (0, 8, 2.3, 50), 'rear': (180, 8, 2.3, 50), 'side': (90, 4, 2.4, 50),
    'three-quarter': (35, 14, 2.15, 50), 'rear-quarter': (145, 16, 2.2, 50), 'top': (0, 85, 2.6, 50),
}


def shoot(cam, spec, out_dir, views=VIEWS, res=(960, 540), target=None):
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = res
    L = spec['length']
    tgt = Vector(target or (0, 0, spec['height'] * 0.45))
    files = []
    for name, (az, el, dist, lens) in views.items():
        cam.data.lens = lens
        a, e = math.radians(az), math.radians(el)
        d = L * dist
        # car forward is -Y in Blender
        cam.location = tgt + Vector((math.sin(a) * math.cos(e) * d, -math.cos(a) * math.cos(e) * d, math.sin(e) * d))
        cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = f'{out_dir}/{spec["id"]}-{name}.png'
        bpy.ops.render.render(write_still=True)
        files.append(sc.render.filepath)
    return files


def qa_wheels(spec):
    """Stand-in tyres so the proportions can be judged (the game supplies the real wheels)."""
    obs = []
    for z, t, tire in ((spec['wheelbase'] / 2, spec['trackFront'], spec['tireF']), (-spec['wheelbase'] / 2, spec['trackRear'], spec['tireR'])):
        for side in (-1, 1):
            bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=tire['r'], depth=tire['w'], location=(side * t / 2, -z, tire['r']), rotation=(0, math.pi / 2, 0))
            o = bpy.context.object
            o.name = 'QA_Wheel'
            m = bpy.data.materials.get('QA_Tire') or bpy.data.materials.new('QA_Tire')
            m.use_nodes = True
            m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.02, 0.02, 0.02, 1)
            m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.8
            o.data.materials.append(m)
            obs.append(o)
    return obs
