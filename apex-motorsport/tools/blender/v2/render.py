"""QA renders: studio (soft boxes + gradient world + floor), fixed views, contact sheet."""
import math
import os
import bpy
from mathutils import Vector

VIEWS = {  # azimuth from the front (deg, + = car's right... camera to the left of the nose), elevation, distance, lens
    'front34': (38, 12, 1.0, 55), 'rear34': (-148, 14, 1.0, 55), 'side': (90, 3, 1.05, 60),
    'front': (0, 6, 1.0, 60), 'rear': (180, 6, 1.0, 60), 'top': (0, 89, 1.1, 60), 'interior': (0, 0, 0, 24),
}


def studio(samples=24):
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 6
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Medium High Contrast'
    w = bpy.data.worlds.new('Studio')
    sc.world = w
    w.use_nodes = True
    nt = w.node_tree
    bg = nt.nodes['Background']
    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'], sep.inputs['Vector'])
    nt.links.new(sep.outputs['Z'], ramp.inputs['Fac'])
    ramp.color_ramp.elements[0].position = 0.45
    ramp.color_ramp.elements[0].color = (0.03, 0.032, 0.036, 1)
    ramp.color_ramp.elements[1].position = 0.75
    ramp.color_ramp.elements[1].color = (0.55, 0.57, 0.6, 1)
    nt.links.new(ramp.outputs['Color'], bg.inputs['Color'])
    bg.inputs['Strength'].default_value = 0.5
    for name, loc, size, power in (('Key', (4, -4, 5.5), 5, 700), ('Fill', (-5, 1, 3.5), 6, 220), ('Top', (0, 0, 7), 8, 450), ('Rim', (0, 6, 2.5), 4, 300), ('Strip', (-3, -5, 2.0), 3, 150)):
        ld = bpy.data.lights.new('QA_' + name, 'AREA')
        ld.size, ld.energy = size, power
        lo = bpy.data.objects.new('QA_' + name, ld)
        lo.location = loc
        lo.rotation_euler = (Vector((0, 0, 0.5)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        sc.collection.objects.link(lo)
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, 0))
    floor = bpy.context.object
    floor.name = 'QA_Floor'
    fm = bpy.data.materials.new('QA_Floor')
    fm.use_nodes = True
    p = fm.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (0.05, 0.052, 0.058, 1)
    p.inputs['Roughness'].default_value = 0.4
    floor.data.materials.append(fm)
    cam = bpy.data.objects.new('QA_Cam', bpy.data.cameras.new('QA_Cam'))
    sc.collection.objects.link(cam)
    sc.camera = cam
    return cam


def shoot(cam, d, out_dir, views, res=(800, 450), eye=None):
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.image_settings.file_format = 'PNG'
    b = d['body']
    L = b['oh_r'] + b['wb'] + b['oh_f']
    zc = (b['oh_f'] - b['oh_r']) / 2  # body centre along the car (car z)
    target = Vector((0, -zc, 0.5))
    files = []
    for name, (az, el, dist, lens) in views.items():
        cam.data.lens = lens
        if name == 'interior':
            # from behind the passenger headrest, looking at the dash
            ex, ey, ez = eye
            cam.location = Vector((-ex * 0.2, -(ez - 0.55), ey + 0.12))
            look = Vector((ex * 0.5, -(ez + 1.2), ey - 0.15))
        else:
            # distance that fits the car's length in the frame for this lens
            r = (L * 0.75 + 1.6) * dist * lens / 35
            a, e = math.radians(az), math.radians(el)
            cam.location = target + Vector((-math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * r
            look = target
        cam.rotation_euler = (look - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(out_dir, f"{d['id']}-{name}.png")
        bpy.ops.render.render(write_still=True)
        files.append(sc.render.filepath)
    return files


def sheet(files, out, cols=3, label=None):
    from PIL import Image, ImageDraw
    ims = [Image.open(f) for f in files]
    w, h = ims[0].size
    rows = (len(ims) + cols - 1) // cols
    top = 40 if label else 0
    S = Image.new('RGB', (w * cols, h * rows + top), (14, 15, 18))
    for i, im in enumerate(ims):
        S.paste(im.convert('RGB'), ((i % cols) * w, top + (i // cols) * h))
    if label:
        ImageDraw.Draw(S).text((14, 10), label, fill=(230, 230, 235))
    S.save(out, quality=88)
    return out
