"""Build one car GLB (and QA renders) from specs.json.
   python build.py <car-id> [--render out_dir] [--views a,b] [--stage body|full]
Stages are separate modules: body.py (shell), details.py (lamps, grille, aero, mirrors, interior),
materials.py, render.py. The GLB goes to apex-motorsport/models/<id>.glb."""
import json
import os
import sys
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import body, materials, render  # noqa: E402

args = sys.argv[1:]
car_id = args[0]
opt = {args[i][2:]: args[i + 1] for i in range(1, len(args) - 1, 2)}
spec = next(s for s in json.load(open(os.path.join(HERE, 'specs.json'))) if s['id'] == car_id)

bpy.ops.wm.read_factory_settings(use_empty=True)
mats = materials.build(spec['color'])
car = bpy.data.objects.new('Car', None)
bpy.context.collection.objects.link(car)
shell, shape = body.build(spec, mats)
shell.parent = car
parts = [shell]
if opt.get('stage', 'full') == 'full':
    import details  # noqa: E402
    parts += details.build(spec, shape, shell, mats, car)

tris = sum(len(p.data.loop_triangles) if p.type == 'MESH' and (p.data.calc_loop_triangles() or True) else 0 for p in parts)
print(f'[{car_id}] parts={len(parts)} tris={tris}')

if 'render' in opt:
    cam = render.studio()
    render.qa_wheels(spec)
    views = {k: render.VIEWS[k] for k in opt.get('views', ','.join(render.VIEWS)).split(',')}
    render.shoot(cam, spec, opt['render'], views)
    for o in [o for o in bpy.data.objects if o.name.startswith('QA_') or o.type in ('LIGHT', 'CAMERA')]:
        bpy.data.objects.remove(o)

if opt.get('export', '1') == '1':
    out = os.path.join(HERE, '..', '..', 'models', f'{car_id}.glb')
    bpy.ops.object.select_all(action='DESELECT')
    for o in [car, *car.children_recursive]:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True,
                              export_draco_mesh_compression_enable=False, export_materials='EXPORT')
    print('exported', out, os.path.getsize(out) // 1024, 'KB')
