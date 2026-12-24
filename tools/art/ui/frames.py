# The frames on the match screen: real carved and gilded pieces, modelled and lit here, then packed on one sheet.
# run: python frames.py [name,name]   writes assets/ui/frames.webp + frames.json   (SPP, PX = pixels for each screen unit)
import bpy, sys, os, math, json, random
import numpy as np
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '../../../assets/ui'); TMP = os.environ.get('TMP_UI', '/tmp/work/ui'); os.makedirs(TMP, exist_ok=True)
PX = float(os.environ.get('PX', 4)); SPP = int(os.environ.get('SPP', 96)); TAU = math.pi * 2

def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'; S.cycles.max_bounces = 5
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; n = w.node_tree.nodes; l = w.node_tree.links
    # a soft studio: bright sky above the piece, warm floor below, so the gold has something to reflect
    tc = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = 0.18; r.color_ramp.elements[0].color = (.05, .035, .02, 1); r.color_ramp.elements[1].position = .95; r.color_ramp.elements[1].color = (1.5, 1.45, 1.3, 1)
    for p, c in ((.42, (.16, .15, .11, 1)), (.55, (.10, .12, .10, 1)), (.68, (.55, .60, .55, 1)), (.78, (.20, .22, .19, 1))): e = r.color_ramp.elements.new(p); e.color = c
    mp = n.new('ShaderNodeMapRange'); mp.inputs['From Min'].default_value = -1; l.new(tc.outputs['Generated'], sep.inputs[0]); l.new(sep.outputs['Y'], mp.inputs['Value']); l.new(mp.outputs[0], r.inputs[0]); l.new(r.outputs[0], n['Background'].inputs[0]); n['Background'].inputs[1].default_value = .85
    sun = bpy.data.lights.new('s', 'SUN'); sun.energy = 3.4; sun.angle = .14; sun.color = (1, .95, .84); o = bpy.data.objects.new('s', sun); o.rotation_euler = Vector((.45, -.95, -1.25)).to_track_quat('-Z', 'Y').to_euler(); S.collection.objects.link(o)

MATS = {}
def mat(kind):
    m = bpy.data.materials.get(kind)
    if m: return m
    m = bpy.data.materials.new(kind); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; b = N['Principled BSDF']
    def noise(scale, det=6, stretch=(1, 1, 1)):
        t = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch; x = N.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value = scale; x.inputs['Detail'].default_value = det; L.new(t.outputs['Object'], mp.inputs[0]); L.new(mp.outputs[0], x.inputs['Vector']); return x.outputs[0]
    def ramp(v, *st):
        r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position, e[0].color = st[0][0], (*st[0][1], 1); e[1].position, e[1].color = st[-1][0], (*st[-1][1], 1)
        for p, c in st[1:-1]: k = e.new(p); k.color = (*c, 1)
        L.new(v, r.inputs[0]); return r.outputs[0]
    def bump(v, s, d=.3): u = N.new('ShaderNodeBump'); u.inputs['Strength'].default_value = s; u.inputs['Distance'].default_value = d; L.new(v, u.inputs['Height']); L.new(u.outputs[0], b.inputs['Normal'])
    def ao(col, d=2.2, lo=.18):
        a = N.new('ShaderNodeAmbientOcclusion'); a.inputs['Distance'].default_value = d; a.samples = 8; r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = .25; r.inputs['From Max'].default_value = .95; r.inputs['To Min'].default_value = lo; L.new(a.outputs['AO'], r.inputs['Value']); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.inputs[0].default_value = 1
        L.new(col, x.inputs[6]); L.new(r.outputs[0], x.inputs[7]); return x.outputs[2]
    if kind == 'gold': c = ramp(noise(.28, 4), (.30, (.78, .46, .13)), (.52, (.97, .66, .24)), (.74, (1, .82, .42))); L.new(ao(c), b.inputs['Base Color']); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = .27; b.inputs['Emission Color'].default_value = (.9, .52, .14, 1); b.inputs['Emission Strength'].default_value = .10; bump(noise(1.6), .05)
    elif kind == 'wood': c = ramp(noise(.22, 9, (1, 1, 1)), (.30, (.008, .006, .003)), (.5, (.026, .017, .008)), (.72, (.066, .042, .019))); L.new(ao(c), b.inputs['Base Color']); b.inputs['Roughness'].default_value = .46; bump(noise(1.1, 10), .55, .5)
    elif kind == 'panel': c = ramp(noise(.10, 8), (.3, (.0025, .0045, .0032)), (.7, (.0070, .0110, .0078))); L.new(ao(c, 3, .4), b.inputs['Base Color']); b.inputs['Roughness'].default_value = .5; bump(noise(.8, 10), .16, .3)
    elif kind == 'dome': c = ramp(noise(.16, 8), (.3, (.006, .010, .008)), (.7, (.020, .028, .020))); L.new(c, b.inputs['Base Color']); b.inputs['Roughness'].default_value = .22; b.inputs['Coat Weight'].default_value = .5; b.inputs['Coat Roughness'].default_value = .12
    elif kind in ('honey', 'jade2'): c = ramp(noise(.09, 5), (.3, (.20, .095, .018) if kind == 'honey' else (.010, .085, .040)), (.7, (.42, .22, .045) if kind == 'honey' else (.030, .20, .085))); L.new(c, b.inputs['Base Color']); b.inputs['Roughness'].default_value = .2; b.inputs['Coat Weight'].default_value = .8; b.inputs['Coat Roughness'].default_value = .1
    elif kind == 'leaf': c = ramp(noise(.5), (.3, (.030, .135, .030)), (.55, (.085, .29, .045)), (.75, (.21, .47, .07))); L.new(ao(c, 1.6, .25), b.inputs['Base Color']); b.inputs['Roughness'].default_value = .38; b.inputs['Coat Weight'].default_value = .35
    elif kind in ('blue', 'red', 'jade'):
        col = {'blue': (.015, .17, .72), 'red': (.70, .035, .018), 'jade': (.02, .42, .20)}[kind]; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = .16; b.inputs['Metallic'].default_value = .35; b.inputs['Coat Weight'].default_value = 1; b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = .55
    return m

def mesh(v, f, m, smooth=True):
    me = bpy.data.meshes.new('m'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('m', me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat(m))
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); md = o.modifiers.new('e', 'EDGE_SPLIT'); md.split_angle = .62
    return o
# a section carried along a closed line: sec = [(out, up), ...]
def sweep(path, sec, m, closed=True):
    P = np.array(path, float); n = len(P); t = np.roll(P, -1, 0) - np.roll(P, 1, 0); 
    if not closed: t[0] = P[1] - P[0]; t[-1] = P[-1] - P[-2]
    t /= np.linalg.norm(t, axis=1)[:, None]; nor = np.stack([t[:, 1], -t[:, 0]], 1); v = []; f = []; k = len(sec)
    for i in range(n):
        for a, z in sec: v.append((P[i, 0] + nor[i, 0] * a, P[i, 1] + nor[i, 1] * a, z))
    for i in range(n if closed else n - 1):
        j = (i + 1) % n
        for q in range(k - 1): f.append((i * k + q, j * k + q, j * k + q + 1, i * k + q + 1))
    return mesh(v, f, m)
circle = lambda r, n=128: [(math.cos(-TAU * i / n) * r, math.sin(-TAU * i / n) * r) for i in range(n)][::-1]
def poly(pts, rad=3, seg=6):   # a closed shape with rounded corners, going round the way sweep likes
    P = [Vector(p) for p in pts]; out = []; n = len(P)
    for i in range(n):
        a, b, c = P[i - 1], P[i], P[(i + 1) % n]; r = min(rad, (a - b).length * .45, (c - b).length * .45); u = b + (a - b).normalized() * r; w = b + (c - b).normalized() * r
        for s in range(seg + 1): t = s / seg; out.append(tuple(u * (1 - t) ** 2 + b * 2 * t * (1 - t) + w * t * t))
    res = []   # add points along the straights so the wear and grain has something to sit on
    for i in range(len(out)):
        a, b = Vector(out[i]), Vector(out[(i + 1) % len(out)]); k = max(1, int((b - a).length / 2.5)); res += [tuple(a.lerp(b, q / k)) for q in range(k)]
    return res
def bead(w, h, z=0, n=7): return [(-w / 2 * math.cos(math.pi * i / n), z + h * math.sin(math.pi * i / n)) for i in range(n + 1)]
def fill(path, z, m, dome=0, inset=0):
    P = np.array(path, float); c = P.mean(0); v = [(*c, z + dome)]; R = 10; n = len(P); f = []
    for r in range(1, R + 1):
        k = r / R
        for p in P: q = c + (p - c) * k; v.append((q[0], q[1], z + dome * math.sqrt(max(0, 1 - k * k))))
    for i in range(n): f.append((0, 1 + i, 1 + (i + 1) % n))
    for r in range(R - 1):
        for i in range(n): a = 1 + r * n + i; b = 1 + r * n + (i + 1) % n; f.append((a, a + n, b + n, b))
    return mesh(v, f, m)
def leaf(at, ang, L, W, m, z=2, curl=.25, tilt=0, lift=.18):
    nu, nv = 14, 8; v = []; f = []
    for i in range(nu + 1):
        t = i / nu; w = W * math.sin(math.pi * min(1, t ** .72)) ** .85 * (1 - t * .15); 
        for j in range(nv + 1):
            s = j / nv * 2 - 1; ser = 1 + .06 * math.sin(t * 34) * abs(s) ** 3; x = t * L; y = s * w * .5 * ser + curl * L * t * t; zz = z + lift * L * math.sin(t * math.pi * .85) * .6 + abs(s) * w * .22 * math.sin(math.pi * t) - (.10 * w if abs(s) < .01 else 0) + .035 * w * math.cos(t * 30 - abs(s) * 5) * abs(s) + s * tilt * w
            v.append((x, y, zz))
    for i in range(nu):
        for j in range(nv): a = i * (nv + 1) + j; f.append((a, a + nv + 1, a + nv + 2, a + 1))
    o = mesh(v, f, m, False); o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); o.rotation_euler = (0, 0, ang); o.location = (at[0], at[1], 0); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .35; return o
def stem(pts, r, m, z=2):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 4; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.use_endpoint_u = True; s.order_u = 4
    for i, p in enumerate(pts): s.points[i].co = (p[0], p[1], z + (p[2] if len(p) > 2 else 0), 1); s.points[i].radius = 1 - .55 * i / max(1, len(pts) - 1)
    o = bpy.data.objects.new('c', c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat(m)); return o
def twist(R, r, w, turns, m, ph=0, z=0, arc=(0, TAU)):   # one vine of a rope wound round a ring
    n = 420; P = []
    for i in range(n): a = arc[0] + (arc[1] - arc[0]) * i / (n - 1 if arc != (0, TAU) else n); b = a * turns + ph; P.append(((R + math.cos(b) * w) * math.cos(a), (R + math.cos(b) * w) * math.sin(a), z + math.sin(b) * w))
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 3; s = c.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = arc == (0, TAU)
    for i, p in enumerate(P): s.points[i].co = (*p, 1)
    o = bpy.data.objects.new('t', c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat(m)); s.use_smooth = True; return o
def gem(at, r, m, z=2, long=1.4):
    v = [(0, 0, r * .9)]; 
    for i in range(6): a = TAU * i / 6; v.append((math.cos(a) * r * .55, math.sin(a) * r * .55 * long, r * .75))
    for i in range(6): a = TAU * i / 6; v.append((math.cos(a) * r, math.sin(a) * r * long, 0))
    f = [(0, 1 + i, 1 + (i + 1) % 6) for i in range(6)] + [(1 + i, 7 + i, 7 + (i + 1) % 6, 1 + (i + 1) % 6) for i in range(6)]; o = mesh(v, f, m, False); o.location = (at[0], at[1], z); o.rotation_euler = (0, 0, 0); return o
def sprig(at, ang, s, m='gold', n=5, bend=.5, z=2.2, side=1, st='gold'):   # a stem with leaves in pairs
    d = Vector((math.cos(ang), math.sin(ang))); e = Vector((-d.y, d.x)) * side; P = [Vector(at) + d * s * t + e * s * bend * t * t for t in (0, .25, .5, .75, 1)]; stem([(*p, .3) for p in P], .055 * s ** .8, st, z)
    for i in range(n):
        t = (i + 1) / (n + .6); p = Vector(at) + d * s * t + e * s * bend * t * t; a = ang + side * math.atan(2 * bend * t); k = (1 - .45 * t) * s * .46
        for q in ((1, -1) if i < n - 1 else (0,)): leaf(p, a + q * .82, k * (1.15 if not q else 1), k * .46, m, z + .2 + .15 * i, curl=q * -.12)

def ring(hole, out, w='wood', lipi=1.55, lipo=1.15, z=2.4):   # wood band between two gold lips
    sweep(circle(1), [(hole + .2 - 1, 0), (hole + .5 - 1, z * .72), (hole + (out - hole) * .35 - 1, z), (hole + (out - hole) * .7 - 1, z * .92), (out - .4 - 1, z * .55), (out - .2 - 1, 0)], w); sweep(circle(hole + lipi / 2), bead(lipi, lipi * 1.0, z * .62), 'gold'); sweep(circle(out - lipo / 2), bead(lipo, lipo * .9, z * .32), 'gold')

def p_skill(): ring(26, 31.4); [leaf((math.cos(a) * 28.2, math.sin(a) * 28.2), a + s * 1.75, 6.2, 2.7, 'gold', 2.4, curl=s * .22) for a, s in ((TAU * .125, 1), (TAU * .125, -1), (TAU * .625, 1), (TAU * .625, -1))]; [gem((math.cos(a) * 28.6, math.sin(a) * 28.6), 1.25, 'jade', 3.0, 1.0) for a in (TAU * .125, TAU * .625)]; return 68, 68
def p_ult():
    ring(26, 31.8, lipi=1.7, lipo=1.3); twist(29.0, .55, .75, 34, 'gold', 0, 2.5); twist(29.0, .55, .75, 34, 'gold', math.pi, 2.5)
    for s in (1, -1): leaf((s * .6, 28.4), math.pi / 2 - s * .62, 10.5, 4.6, 'gold', 3.2, curl=-s * .20); leaf((s * 1.8, 28.8), math.pi / 2 - s * 1.36, 12, 4.6, 'gold', 2.7, curl=-s * .24); leaf((s * 3.0, -29.0), -math.pi / 2 + s * 1.30, 9, 3.6, 'gold', 2.7, curl=s * .24)
    leaf((0, 28.2), math.pi / 2, 9.5, 4.4, 'gold', 3.8, curl=0); gem((0, 29.0), 2.1, 'jade', 4.6, 1.3); gem((0, -29.2), 1.6, 'jade', 3.2, 1.0); return 82, 82
def p_attack():
    ring(33, 40.4, lipi=1.8, lipo=1.5, z=3); twist(36.8, .85, 1.15, 26, 'gold', 0, 3.0); twist(36.8, .85, 1.15, 26, 'wood', math.pi, 3.0)
    for a0 in (math.radians(135), math.radians(-45)):
        for s in (1, -1):
            for q, (d, L, W) in enumerate(((1.75, 12, 5.0), (1.15, 9.6, 4.6))): a = a0 + s * .05 * q; leaf((math.cos(a) * 37.6, math.sin(a) * 37.6), a0 + s * d, L, W, 'gold' if q == 0 else 'leaf', 4.0 + q * .5, curl=s * .16)
        leaf((math.cos(a0) * 36.6, math.sin(a0) * 36.6), a0, 8.6, 4.8, 'gold', 5.0, curl=0); gem((math.cos(a0) * 37, math.sin(a0) * 37), 2.0, 'jade', 6.0, 1.0)
    return 100, 100
def p_small(): ring(12.4, 15.2, lipi=.75, lipo=.7, z=1.6); fill(circle(12.8, 64), .3, 'dome', 1.2); return 34, 34
def p_plus(): sweep(circle(11.0), bead(2.2, 1.9, .8), 'gold'); fill(circle(10.4, 64), .4, 'jade2', 1.6); return 27, 27
def p_blue(c='blue'): sweep(circle(1), [(14.9, 0), (15.1, 1.9), (17.0, 2.5), (18.6, 1.9), (18.9, 0)], c); sweep(circle(16.0), bead(.95, .9, 1.6), 'gold'); sweep(circle(19.8), bead(1.1, 1.0, .6), 'gold'); return 44, 44
def p_red(): return p_blue('red')
def p_map():
    s = 64.5; P = poly([(-s, -s), (-s, s), (s, s), (s, -s)][::-1], 5); sweep(P, [(-1.5, 0), (-1.2, 1.7), (.4, 2.4), (2.4, 2.1), (3.6, 1.2), (3.8, 0)][::-1], 'wood'); sweep(P, [(a - 1.4, z) for a, z in bead(1.3, 1.25, 1.4)][::-1], 'gold'); sweep(P, [(a + 3.7, z) for a, z in bead(1.1, 1.0, .6)][::-1], 'gold')
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = (sx * (s + .4), sy * (s + .4)); d = math.atan2(-sy, -sx)
            for q, (a, L, W, m) in enumerate(((.80, 15, 5.4, 'gold'), (-.80, 15, 5.4, 'gold'), (.36, 9.5, 4.4, 'leaf'), (-.36, 9.5, 4.4, 'leaf'))): leaf(c, d + a, L, W, m, 2.6 + q * .12, curl=(-.10 if a > 0 else .10) * (1 if q < 2 else 0))
            leaf(c, d, 8.5, 4.2, 'gold', 3.8, curl=0); gem(c, 1.9, 'jade', 4.6, 1)
    return 148, 148
def plate(pts, rad, wood=1, z=2.2): P = poly(pts, rad); fill(P, .2, 'panel', .8); sweep(P, [(-1.5, .3), (-1.2, 1.3), (.2, 1.8), (1.5, 1.3), (1.8, 0)][::-1], 'wood'); sweep(P, [(a - 1.3, q) for a, q in bead(.95, .95, 1.1)][::-1], 'gold'); sweep(P, [(a + 1.5, q) for a, q in bead(1.05, 1.0, .4)][::-1], 'gold')
def p_score():
    w, h = 92, 13.5; plate([(-w, h), (w, h), (w - 9, -h + 3), (22, -h + 3), (15, -h - 4), (-15, -h - 4), (-22, -h + 3), (-w + 9, -h + 3)][::1], 3)
    for s in (1, -1): leaf((s * 1.4, -h - 3.2), math.pi / 2 - s * 1.78, 15, 4.4, 'gold', 2.6, curl=s * .10); leaf((s * 1.0, -h - 3.8), math.pi / 2 - s * 2.25, 8.6, 3.8, 'leaf', 2.9, curl=s * .1)
    leaf((0, -h - 3), -math.pi / 2, 6.4, 3.6, 'gold', 3.4, curl=0); gem((0, -h - 3.4), 2.0, 'jade', 4.2, 1.1); return 200, 48
def p_pill(): w, h = 45, 12.2; plate([(-w, h), (w, h), (w, -h), (-w, -h)], 5); return 100, 34
def p_pillg():
    w, h = 45, 12.2; P = poly([(-w, h), (w, h), (w, -h), (-w, -h)], 5); fill(P, .2, 'honey', 1.2); sweep(P, [(a + .4, q) for a, q in bead(2.4, 1.9, .5)][::-1], 'gold'); return 100, 34
def p_box():   # nine parts: corners stay, sides stretch
    w, h = 44, 44; plate([(-w, h), (w, h), (w, -h), (-w, -h)], 5)
    for sx, sy in ((-1, 1), (1, -1)):
        c = (sx * (w + .2), sy * (h + .2)); d = math.atan2(-sy, -sx)
        for q, (a, L, W, m) in enumerate(((.80, 14, 5.0, 'gold'), (-.80, 14, 5.0, 'gold'), (.34, 8.6, 4.0, 'leaf'), (-.34, 8.6, 4.0, 'leaf'))): leaf(c, d + a, L, W, m, 2.4 + q * .12, curl=(-.10 if a > 0 else .10) * (1 if q < 2 else 0))
        gem(c, 1.8, 'jade', 3.8, 1)
    return 98, 98
def p_sq(): s = 20; P = poly([(-s, s), (s, s), (s, -s), (-s, -s)], 5); sweep(P, [(-.2, 0), (0, 1.5), (1.4, 2.1), (2.8, 1.4), (3, 0)][::-1], 'wood'); sweep(P, [(a - .1, z) for a, z in bead(.9, .85, 1.3)][::-1], 'gold'); sweep(P, [(a + 2.8, z) for a, z in bead(.8, .75, .5)][::-1], 'gold'); return 50, 50
def p_knob():
    ring(17.6, 21.6, lipi=1.0, lipo=.9, z=2.2); fill(circle(18, 80), .4, 'dome', 3.0)
    for i in range(4): a = TAU * i / 4; leaf((math.cos(a) * 1.6, math.sin(a) * 1.6), a, 11.5, 5.0, 'gold', 3.0, curl=0, lift=-.02)
    for i in range(4): a = TAU * (i + .5) / 4; leaf((math.cos(a) * 1.8, math.sin(a) * 1.8), a, 7, 3.2, 'leaf', 2.8, curl=0, lift=0)
    gem((0, 0), 2.3, 'jade', 4.2, 1.0); return 48, 48
def p_base():
    sweep(circle(53), bead(1.0, .9, 1.0), 'gold'); sweep(circle(1), [(48.8, 0), (49.2, .9), (50.6, 1.2), (51.4, .8), (51.8, 0)], 'wood')
    for i in range(4):
        a = TAU * i / 4; c = (math.cos(a) * 51, math.sin(a) * 51); leaf(c, a + math.pi, 11, 5, 'gold', 1.8, curl=0); [leaf(c, a + math.pi + s * 1.25, 11.5, 4, 'gold', 1.6, curl=-s * .12) for s in (1, -1)]
    return 116, 116
def p_pip(): sweep(circle(2.1, 32), bead(.7, .6, .3), 'gold'); fill(circle(1.9, 32), .2, 'jade', .6); return 8, 8

ALL = ['skill', 'ult', 'attack', 'small', 'plus', 'blue', 'red', 'map', 'score', 'pill', 'pillg', 'box', 'sq', 'knob', 'base']
def shot(n):
    clear(); w, h = globals()['p_' + n](); S = bpy.context.scene; c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(w, h); o = bpy.data.objects.new('c', c); o.location = (0, 0, 60); S.collection.objects.link(o); S.camera = o; c.clip_end = 200
    k = float(os.environ.get('PX', {'map': 3.2, 'base': 2.6, 'box': 4}.get(n, PX))); S.render.resolution_x = round(w * k); S.render.resolution_y = round(h * k); S.render.image_settings.color_mode = 'RGBA'; S.render.image_settings.color_depth = '16'; S.render.filepath = f'{TMP}/{n}.png'; bpy.ops.render.render(write_still=True); json.dump([w, h, k], open(f'{TMP}/{n}.json', 'w')); print('frame', n, w, h, flush=True)
def pack():
    from PIL import Image
    it = []
    for n in ALL:
        if not os.path.exists(f'{TMP}/{n}.png'): continue
        w, h, k = json.load(open(f'{TMP}/{n}.json')); a = np.asarray(Image.open(f'{TMP}/{n}.png').convert('RGBA')).astype(np.float32); it.append((n, w, h, k, Image.fromarray(a.astype(np.uint8))))
    W = 1024; it.sort(key=lambda q: -q[4].height); x = y = row = 0; at = {}
    for n, w, h, k, im in it:
        if x + im.width > W: x = 0; y += row + 2; row = 0
        at[n] = [x, y, im.width, im.height, w, h]; row = max(row, im.height); x += im.width + 2
    s = Image.new('RGBA', (W, (y + row + 3) // 4 * 4)); [s.paste(im, at[n][:2]) for n, w, h, k, im in it]; s.save(f'{OUT}/frames.webp', quality=88, alpha_quality=92, method=6); json.dump(at, open(f'{OUT}/frames.json', 'w'), separators=(',', ':')); s2 = Image.new('RGBA', s.size, (70, 92, 48, 255)); s2.alpha_composite(s); s2.convert('RGB').save(f'{TMP}/sheet.jpg', quality=90); print('sheet', s.size, os.path.getsize(f'{OUT}/frames.webp') // 1024, 'KB')
if __name__ == '__main__':
    for n in (sys.argv[1].split(',') if len(sys.argv) > 1 and sys.argv[1] != 'pack' else [] if len(sys.argv) > 1 else ALL): shot(n)
    pack()
