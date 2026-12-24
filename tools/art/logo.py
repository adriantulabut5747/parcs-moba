# The name of the game in struck gold, and the app's icon. python logo.py  (needs the font as ttf in FONT)
import bpy, os, math, sys
from mathutils import Matrix, Vector
OUT = os.environ.get('OUT', '/tmp/work/'); W = int(os.environ.get('W', 1500)); N = int(os.environ.get('N', 48))
def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = N; s.cycles.use_denoising = True; s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; s.view_settings.view_transform = 'Filmic'; s.view_settings.look = 'High Contrast'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], sp.inputs[0]); mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1; nt.links.new(sp.outputs[2], mp.inputs[0]); nt.links.new(mp.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], bg.inputs[0]); e = cr.color_ramp.elements; e[0].position = .36; e[0].color = (.05, .025, .012, 1); e[1].position = .85; e[1].color = (1.1, .95, .75, 1); q = e.new(.52); q.color = (.34, .25, .15, 1); q = e.new(.44); q.color = (.05, .03, .02, 1); q = e.new(.62); q.color = (.8, .55, .3, 1); bg.inputs[1].default_value = .9; return s
def gold(n, c, rg, bump=.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = rg
    if bump:
        co = t.nodes.new('ShaderNodeTexCoord'); se = t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(co.outputs['Object'], se.inputs[0]); ra = t.nodes.new('ShaderNodeMapRange'); ra.inputs[1].default_value = -.75; ra.inputs[2].default_value = .75; t.links.new(se.outputs[1], ra.inputs[0]); cr = t.nodes.new('ShaderNodeValToRGB'); t.links.new(ra.outputs[0], cr.inputs[0]); e = cr.color_ramp.elements; e[0].color = (c[0] * .75, c[1] * .52, c[2] * .32, 1); e[1].color = (min(1, c[0] * 1.1), min(1, c[1] * 1.35), min(1, c[2] * 2.2), 1); t.links.new(cr.outputs[0], b.inputs['Base Color'])
        no = t.nodes.new('ShaderNodeTexVoronoi'); no.feature = 'SMOOTH_F1'; t.links.new(co.outputs['Object'], no.inputs['Vector']); no.inputs['Scale'].default_value = 7; bu = t.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = bump * .12; bu.inputs['Distance'].default_value = .02; t.links.new(no.outputs[0], bu.inputs['Height']); t.links.new(bu.outputs[0], b.inputs['Normal']); rr = t.nodes.new('ShaderNodeMapRange'); rr.inputs[3].default_value = rg * .9; rr.inputs[4].default_value = rg * 1.15; t.links.new(no.outputs[0], rr.inputs[0]); t.links.new(rr.outputs[0], b.inputs['Roughness'])
    return m
def area(loc, size, k, col, look=(0, 0, 0)):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.energy = k; l.color = col; o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
def text(s, size, depth, bev, mat, y=0, sp=1.06):
    f = bpy.data.fonts.load(os.environ['FONT']); c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.font = f; c.size = size; c.extrude = depth; c.bevel_depth = bev; c.bevel_resolution = 0; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.space_character = sp; c.resolution_u = 24; o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location.y = y; c.materials.append(mat); return o
def cam(w, z=0, d=20, fit=1.):
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = w; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = (0, -d, z + 1.2); o.rotation_euler = (Vector((0, 0, z)) - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.camera = o
def tube(pts, r, mat, cyc=False):
    c = bpy.data.curves.new('l', 'CURVE'); c.dimensions = '3D'; s = c.splines.new('POLY'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_cyclic_u = cyc; c.bevel_depth = r; c.bevel_resolution = 4; o = bpy.data.objects.new('l', c); bpy.context.collection.objects.link(o); c.materials.append(mat); return o
def gem(loc, r, col):
    import bmesh; me = bpy.data.meshes.new('g'); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=r, radius2=r * .55, depth=r * .5); bm.to_mesh(me); o = bpy.data.objects.new('g', me); bpy.context.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.rotation_euler.rotate_axis('Z', math.pi / 8); o.location = loc; m = bpy.data.materials.new('gm'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = .04; b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = .5; b.inputs['Coat Weight'].default_value = 1; me.materials.append(m)
def crown(z, s, G1, G2):
    # five points over a band, each with a bead: the sign of the first map and of the game
    n = 5; pts = []
    for i in range(n): a = (i - 2) / 2; h = .62 - .16 * abs(a); pts += [(a * .95 * s - .17 * s, 0, z + .12 * s), (a * 1.12 * s, 0, z + h * s)]
    tube([(-.80 * s, 0, z), (.80 * s, 0, z)], .075 * s, G1); tube([(-.84 * s, 0, z + .15 * s), (.84 * s, 0, z + .15 * s)], .05 * s, G1)
    v = []; f = []
    for i in range(n): a = (i - 2) / 2; h = .62 - .16 * abs(a); k = len(v); v += [(a * .70 * s - .15 * s, 0, z + .16 * s), (a * .70 * s + .15 * s, 0, z + .16 * s), (a * 1.0 * s, 0, z + h * s), (a * .72 * s, -.10 * s, z + .20 * s)]; f += [(k, k + 1, k + 3), (k + 1, k + 2, k + 3), (k + 2, k, k + 3)]
    me = bpy.data.meshes.new('pt'); me.from_pydata(v, [], f); me.materials.append(G1); bpy.context.collection.objects.link(bpy.data.objects.new('pt', me))
    for i in range(n): a = (i - 2) / 2; h = .62 - .16 * abs(a); bpy.ops.mesh.primitive_uv_sphere_add(radius=.085 * s, location=(a * 1.0 * s, 0, z + h * s + .06 * s), segments=24, ring_count=12); o = bpy.context.object; o.data.materials.append(G1); [setattr(p, 'use_smooth', True) for p in o.data.polygons]
def logo():
    s = scene(); A = gold('A', (1.0, .60, .20), .20, .16); B = gold('B', (.55, .27, .08), .34, .1); K = gold('K', (.03, .025, .03), .3)
    text('PARCADIA', 2, .10, .085, A, 0, 1.10).data.offset = -.045; o = text('PARCADIA', 2, .06, .075, K, .16, 1.10); text('PARCADIA', 2, .03, .11, B, .28, 1.10); bpy.context.view_layer.update(); w = o.dimensions.x
    for q in (-1, 1): tube([(q * .55, .05, -1.02), (q * w * .47, .05, -1.02)], .022, A); tube([(q * (w * .47 + .0), .05, -1.02), (q * (w * .47 + .16), .05, -1.02 + .08), (q * (w * .47 + .32), .05, -1.02), (q * (w * .47 + .16), .05, -1.02 - .08), (q * w * .47, .05, -1.02)], .02, A)
    tube([(-.34, .05, -1.02), (0, .05, -.86), (.34, .05, -1.02), (0, .05, -1.18)], .03, A, True); gem((0, -.02, -1.02), .13, (.02, .22, .9))
    area((-6, -9, 7), 5, 1500, (1, .9, .75)); area((7, -6, 3), 3, 500, (1, .7, .45)); area((0, -7, -5), 6, 250, (1, .55, .3)); cam(w * 1.12, -.16)
    s.render.resolution_x = W; s.render.resolution_y = int(W * .30); s.render.filepath = OUT + 'logo.png'; bpy.ops.render.render(write_still=True)
def icon():
    s = scene(); A = gold('A', (1.0, .60, .20), .20, .16); B = gold('B', (.55, .27, .08), .34, .1); K = gold('K', (.03, .025, .03), .3); text('P', 3.1, .20, .13, A).location.z = -.38; o = text('P', 3.1, .10, .15, K, .25); o.location.z = -.38; o = text('P', 3.1, .04, .20, B, .42); o.location.z = -.38; crown(1.25, .86, A, B); tube([(1.95 * math.cos(t * math.tau / 96), .6, 1.95 * math.sin(t * math.tau / 96)) for t in range(96)], .05, A, True); tube([(2.1 * math.cos(t * math.tau / 96), .6, 2.1 * math.sin(t * math.tau / 96)) for t in range(96)], .022, B, True)
    area((-6, -9, 7), 5, 1500, (1, .9, .75)); area((7, -6, 3), 3, 500, (1, .7, .45)); area((0, -7, -5), 6, 250, (1, .55, .3)); cam(4.8, 0)
    s.render.resolution_x = s.render.resolution_y = 512; s.render.filepath = OUT + 'badge.png'; bpy.ops.render.render(write_still=True)
{'logo': logo, 'icon': icon}[sys.argv[1]]()
