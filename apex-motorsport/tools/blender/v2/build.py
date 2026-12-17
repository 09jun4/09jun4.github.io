"""Build one v2 car: python build.py <car-module> [--render dir] [--views a,b] [--stage body|full] [--export 0|1]
Car modules live in cars/ and define DESIGN (dimensions, keyframes, colours) and details(ctx).
The GLB goes to out/<id>.glb (staging: models/ is only replaced after the user picks the classes)."""
import importlib
import os
import sys
import bpy

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, 'cars'))
import materials, render  # noqa: E402
from body import Body  # noqa: E402

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
mod = importlib.import_module(args[0])
opt = {args[i][2:]: args[i + 1] for i in range(1, len(args) - 1, 2)}
D = mod.DESIGN

bpy.ops.wm.read_factory_settings(use_empty=True)
M = materials.build(D)
root = bpy.data.objects.new('Car', None)
bpy.context.collection.objects.link(root)
body = Body(D)
shell = body.build(M, root)
eye = None
if opt.get('stage', 'full') == 'full':
    import parts  # noqa: E402
    ctx = parts.Ctx(D, body, M, root)
    mod.details(ctx)
    eye = ctx.eye
else:
    eye = (0.38, 0.95, 0.3)
body.split_glass(shell, M, root)
shell.data.set_sharp_from_angle(angle=0.6)  # flat-shade hard edges left by the booleans

meshes = [o for o in root.children_recursive if o.type == 'MESH']
tris = 0
for o in meshes:
    o.data.calc_loop_triangles()
    tris += len(o.data.loop_triangles)
print(f"[{D['id']}] objects={len(meshes)} tris={tris}")

if opt.get('export', '1') == '1':
    os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
    out = os.path.join(HERE, 'out', f"{D['id']}.glb")
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root, *root.children_recursive]:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', use_selection=True, export_apply=True, export_yup=True,
                              export_materials='EXPORT', export_image_format='AUTO')
    print('exported', out, os.path.getsize(out) // 1024, 'KB')

if 'render' in opt:
    cam = render.studio(int(opt.get('samples', 24)))
    views = {k: render.VIEWS[k] for k in opt.get('views', ','.join(render.VIEWS)).split(',')}
    files = render.shoot(cam, D, opt['render'], views, eye=eye)
    render.sheet(files, os.path.join(opt['render'], f"{D['id']}-sheet.jpg"), cols=int(opt.get('cols', 3)), label=f"{D['name']}  ·  {D['id']}  ·  {tris:,} tris")
