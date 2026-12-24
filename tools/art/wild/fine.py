"""The close-up grain the stones and trunks wear in the game: a small sheet that repeats without a seam.
python fine.py  ->  assets/maps/<key>_fine.webp   red: moss, tiny leaves in cushions; green: weathered stone; blue: lichen spots"""
import sys, math, numpy as np, scipy.ndimage as ndi
import bpy
from PIL import Image
OUT = '/tmp/work/bake/fine.png'; DEST = '../../../assets/maps/rootwild_fine.webp'; N = 512; r = np.random.default_rng(12)

def fbm(n, f0, oct, seed, gain=0.55, ridged=False):
    g = np.random.default_rng(seed); o = np.zeros((n, n)); a = 1; t = 0
    for k in range(oct):
        m = f0 * 2 ** k; q = g.random((m, m)); v = ndi.zoom(np.pad(q, 3, mode='wrap'), n / m, order=3, mode='wrap', grid_mode=True); c = int(3 * n / m); v = v[c:c + n, c:c + n]; v = (v - v.min()) / (np.ptp(v)); v = 1 - np.abs(v * 2 - 1) if ridged else v; o += v * a; t += a; a *= gain
    return o / t

H = fbm(N, 5, 3, 1); H = (H - H.min()) / np.ptp(H); h = lambda x, y: H[(y * N).astype(int) % N, (x * N).astype(int) % N]
n = 15000; x, y = r.random(n), r.random(n); z = h(x, y) * 0.20; V = []; F = []; C = []
for i in range(n):
    L = r.uniform(0.018, 0.038) * (0.7 + 0.6 * h(x[i:i + 1], y[i:i + 1])[0]); a0 = r.uniform(0, 6.28); tone = r.random()
    for k in range(5):
        a = a0 + k * 1.2566 + r.normal(0, 0.2); d = np.array([math.cos(a), math.sin(a), 0]); s = np.array([-d[1], d[0], 0]); up = np.array([0, 0, 1.0]); e = r.uniform(0.35, 1.0); p = np.array([x[i], y[i], z[i]])
        P = [p - s * L * 0.10, p + s * L * 0.10, p + d * L * 0.55 + up * L * e * 0.55 + s * L * 0.20, p + d * L * 0.55 + up * L * e * 0.55 - s * L * 0.20, p + d * L + up * L * e * 0.5]; b = len(V); V += P; F += [(b, b + 1, b + 2, b + 3), (b + 3, b + 2, b + 4)]; C += [tone] * 5
V = np.array(V); nb = len(V); FF = []; VV = []; CC = []
for ox in (-1, 0, 1):
    for oy in (-1, 0, 1):
        if ox or oy:
            pass
        VV.append(V + [ox, oy, 0]); FF.append((ox, oy))
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; me = bpy.data.meshes.new('m'); me.from_pydata(V.tolist(), [], F); at = me.attributes.new('tone', 'FLOAT', 'POINT'); at.data.foreach_set('value', np.array(C, np.float32))
mt = bpy.data.materials.new('m'); mt.use_nodes = True; nt = mt.node_tree; bs = nt.nodes['Principled BSDF']; bs.inputs['Roughness'].default_value = 0.8; q = nt.nodes.new('ShaderNodeAttribute'); q.attribute_name = 'tone'; rm = nt.nodes.new('ShaderNodeMapRange'); rm.inputs['To Min'].default_value = 0.42; rm.inputs['To Max'].default_value = 0.80; nt.links.new(q.outputs['Fac'], rm.inputs['Value']); nt.links.new(rm.outputs[0], bs.inputs['Base Color']); me.materials.append(mt)
for o in FF: ob = bpy.data.objects.new('m', me); ob.location = (*o, 0); sc.collection.objects.link(ob)
pl = bpy.data.meshes.new('p'); pl.from_pydata([(-2, -2, -0.01), (3, -2, -0.01), (3, 3, -0.01), (-2, 3, -0.01)], [], [(0, 1, 2, 3)]); pm = bpy.data.materials.new('p'); pm.use_nodes = True; pm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.1, .1, .1, 1); pl.materials.append(pm); sc.collection.objects.link(bpy.data.objects.new('p', pl))
l = bpy.data.lights.new('s', 'SUN'); l.energy = 2.6; l.angle = 0.2; lo = bpy.data.objects.new('s', l); lo.rotation_euler = (math.radians(-28), math.radians(-36), 0); sc.collection.objects.link(lo); w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.55
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); co.location = (0.5, 0.5, 5); c.type = 'ORTHO'; c.ortho_scale = 1.0; sc.collection.objects.link(co); sc.camera = co; sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = True; sc.render.resolution_x = sc.render.resolution_y = 1024; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'BW'; sc.render.filepath = OUT; bpy.ops.render.render(write_still=True)
M = np.asarray(Image.open(OUT).convert('L').resize((N, N), Image.LANCZOS), np.float32) / 255
def norm(a, sd=0.17): a = a - ndi.gaussian_filter(a, 60, mode='wrap'); return np.clip(0.5 + a / a.std() * sd, 0, 1)
# stone: plates that flaked off, fine pits, hair cracks
P = fbm(N, 7, 4, 5); st = np.floor(P * 9) / 9; st = ndi.gaussian_filter(st, 0.8, mode='wrap'); gx = ndi.sobel(st, 1, mode='wrap') + ndi.sobel(st, 0, mode='wrap'); cr = np.clip(1 - fbm(N, 6, 4, 9, 0.5, True) , 0, 1); cr = np.clip((cr - 0.03) / 0.10, 0, 1); fine = fbm(N, 64, 3, 11, 0.8)
G = norm(P * 0.55 - gx * 0.55 + (cr - 1) * 0.18 + (fine - .5) * 0.34, 0.15)
Lc = fbm(N, 9, 4, 21); Lc = np.clip((Lc - np.quantile(Lc, .70)) / 0.09, 0, 1) * (0.7 + 0.3 * fbm(N, 80, 2, 22))
im = np.stack([norm(M, 0.19), G, Lc], -1); Image.fromarray((im * 255).astype(np.uint8)).save(DEST, 'WEBP', quality=88, method=6); print(DEST, __import__('os').path.getsize(DEST))
v = np.concatenate([np.tile(im[..., k], (2, 1)) for k in range(3)], 1); Image.fromarray((v * 255).astype(np.uint8)).save('/tmp/work/w/fine.jpg', quality=90)
