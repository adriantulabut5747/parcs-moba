"""Pictures of the wild map from a walker's eye, for the menu and the map card.
python backdrop.py out "x,z,h,tx,tz,th,fov;..." [W] [H] [spp]   x, z as the game has them; h is height. Mist is laid in afterwards by distance."""
import bake  # then bdm: mist by distance, shafts, a little glow
from bake import *
from PIL import Image
import os

out, cams = sys.argv[1], [tuple(map(float, c.split(','))) for c in sys.argv[2].split(';')]; W, H, spp = [int(sys.argv[i]) if len(sys.argv) > i else d for i, d in ((3, 640), (4, 330), (5, 16))]
sc = reset(spp); S = full('ground'); sky(**TH.sky); sun(*TH.sun); say('stood')
if os.environ.get('THEME', 'rootwild') != 'rootwild':   # still water in the stream
    w = bpy.data.materials.new('still'); w.use_nodes = True; t = w.node_tree; q = [i for i in t.nodes if i.type == 'BSDF_PRINCIPLED'][0]; q.inputs['Base Color'].default_value = (*((.012, .045, .040) if os.environ['THEME'] == 'crownfall' else (.004, .045, .085)), 1); q.inputs['Roughness'].default_value = .09; q.inputs['Alpha'].default_value = .80; q.inputs['IOR'].default_value = 1.33
    tx = t.nodes.new('ShaderNodeTexNoise'); tx.inputs['Scale'].default_value = 5.; b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .10; g = t.nodes.new('ShaderNodeNewGeometry'); t.links.new(g.outputs['Position'], tx.inputs['Vector']); t.links.new(tx.outputs[0], b.inputs['Height']); t.links.new(b.outputs[0], q.inputs['Normal'])
    mesh('pool', np.array([(-60, -27, -.17), (60, -27, -.17), (60, 27, -.17), (-60, 27, -.17)], np.float32), np.array([[0, 1, 2, 3]]), w)
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = W, H, 100; sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.file_format = 'PNG'; sc.render.use_persistent_data = True
far = bpy.data.materials.new('far'); far.use_nodes = True; t = far.node_tree; t.nodes.clear(); e = t.nodes.new('ShaderNodeEmission'); o = t.nodes.new('ShaderNodeOutputMaterial'); c = t.nodes.new('ShaderNodeCameraData'); d = t.nodes.new('ShaderNodeMath'); d.operation = 'DIVIDE'; d.inputs[1].default_value = 80; t.links.new(c.outputs['View Distance'], d.inputs[0]); t.links.new(d.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0])
from mathutils import Vector
for i, (x, z, h, tx, tz, th, fov) in enumerate(cams):
    cd = bpy.data.cameras.new('c%d' % i); cd.type = 'PERSP'; cd.angle = math.radians(fov); cd.clip_end = 300; co = bpy.data.objects.new('c%d' % i, cd); sc.collection.objects.link(co); co.location = (x, -z, h); co.rotation_euler = (Vector((tx, -tz, th)) - Vector((x, -z, h))).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    vl = sc.view_layers[0]; vl.material_override = None; sc.cycles.samples = spp; sc.render.filepath = '%s_%d.png' % (out, i); bpy.ops.render.render(write_still=True); say('shot', i)
    vt = sc.view_settings.view_transform; vl.material_override = far; sc.cycles.samples = 4; dn = sc.cycles.use_denoising; sc.cycles.use_denoising = False; sc.view_settings.view_transform = 'Raw'; sc.render.image_settings.color_depth = '16'; sc.render.filepath = '%s_%d_z.png' % (out, i); bpy.ops.render.render(write_still=True); sc.view_settings.view_transform = vt; sc.render.image_settings.color_depth = '8'; sc.cycles.use_denoising = dn
