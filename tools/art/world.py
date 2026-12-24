"""Builds a whole map: its props and their one shared sheet, the ground, the cliffs, where everything stands, and the light
that falls on all of it (traced once here, so a phone gets it for free).
SIZE=2048 python world.py crownfall [props|light|all]"""
import sys, os, math, json, importlib, time
import numpy as np
import bpy, bmesh
import mathutils
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from PIL import Image
from scipy import ndimage as ND
import kit
from kit import *

NAME = sys.argv[1]
STAGE = sys.argv[2] if len(sys.argv) > 2 else 'all'
IDX = ['crownfall', 'lanterndeep', 'rootwild'].index(NAME)
D = f'{OUT}/maps'
T = importlib.import_module('map_' + NAME)
FAST = bool(os.environ.get('FAST'))
W2, H2 = 116.0, 60.0  # what the ground pictures cover
GX, GY = (1024, 530) if FAST else (2048, 1060)
R = np.random.default_rng(7 + IDX)
t0 = time.time()
say = lambda *a: print(f'[{time.time() - t0:5.0f}s]', *a, flush=True)

M = json.load(open(f'/tmp/work/map{IDX}.json'))
CELL = M['CELL']
free = np.array(M['free'], np.float32).reshape(M['GH'] + 1, M['GW'] + 1)


# ------------------------------------------------ fields over the map. Everything here is in the game's own x, y (y runs toward the player)
def grid(nx, ny):
    x = (np.arange(nx) + 0.5) / nx * W2 - W2 / 2
    y = (np.arange(ny) + 0.5) / ny * H2 - H2 / 2
    return np.meshgrid(x.astype(np.float32), y.astype(np.float32))


def room(x, y):
    """How far inside the walkable ground."""
    v = ND.map_coordinates(free, [(np.asarray(y) + M['H'] / 2) / CELL, (np.asarray(x) + M['W'] / 2) / CELL], order=1, mode='nearest')
    ox = np.maximum(np.abs(x) - M['W'] / 2, 0) + np.maximum(np.abs(y) - M['H'] / 2, 0)
    return v - ox


def cap(x, y, s):
    dx, dy = s[2] - s[0], s[3] - s[1]
    l = dx * dx + dy * dy
    t = np.clip(((x - s[0]) * dx + (y - s[1]) * dy) / l, 0, 1) if l else 0
    return np.sqrt((x - s[0] - dx * t) ** 2 + (y - s[1] - dy * t) ** 2) - s[4]


def land(x, y):
    """How far inside the solid ground: where you walk, its kerb and the ledges beyond."""
    d = room(x, y) + 0.8
    for s in LEDGE:
        d = np.maximum(d, -cap(x, y, s))
    return d


mir = lambda a: list(a) + [(-s[0], -s[1], -s[2], -s[3], s[4]) for s in a]
LEDGE = mir(T.LEDGES) + list(getattr(T, 'LEDGES1', []))


def contour(fn, step=0.25, level=0.0):
    xs = np.arange(-W2 / 2, W2 / 2 + 1e-6, step); ys = np.arange(-H2 / 2, H2 / 2 + 1e-6, step)
    F = fn(*np.meshgrid(xs.astype(np.float32), ys.astype(np.float32))) - level
    F[0] = F[-1] = -9; F[:, 0] = F[:, -1] = -9
    seg = {}
    key = lambda p: (round(p[0] * 2048), round(p[1] * 2048))
    TT = {1: [(0, 3)], 2: [(1, 0)], 3: [(1, 3)], 4: [(2, 1)], 5: [(0, 1), (2, 3)], 6: [(2, 0)], 7: [(2, 3)], 8: [(3, 2)], 9: [(0, 2)], 10: [(3, 0), (1, 2)], 11: [(1, 2)], 12: [(3, 1)], 13: [(0, 1)], 14: [(3, 0)]}
    S = (F > 0).astype(int)
    k = S[:-1, :-1] + S[:-1, 1:] * 2 + S[1:, 1:] * 4 + S[1:, :-1] * 8
    for j, i in zip(*np.where((k > 0) & (k < 15))):
        a, b, c, d = F[j, i], F[j, i + 1], F[j + 1, i + 1], F[j + 1, i]
        P = [lambda: (xs[i] + step * a / (a - b), ys[j]), lambda: (xs[i + 1], ys[j] + step * b / (b - c)), lambda: (xs[i] + step * d / (d - c), ys[j + 1]), lambda: (xs[i], ys[j] + step * a / (a - d))]
        for p, q in TT[int(k[j, i])]:
            u, v = P[p](), P[q]()
            seg[key(u)] = (u, v)
    out = []
    while seg:
        k0 = next(iter(seg)); s = seg.pop(k0); l = [s[0]]
        while True:
            s = seg.pop(key(s[1]), None)
            if s is None:
                break
            l.append(s[0])
        if len(l) > 10:
            out.append(np.array(l))
    return out


def even(l, step, soft=3):
    p = l
    for _ in range(soft):
        p = (np.roll(p, 1, 0) + 2 * p + np.roll(p, -1, 0)) / 4
    q = np.concatenate([p, p[:1]])
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))])
    n = max(8, int(round(s[-1] / step)))
    t = np.arange(n) / n * s[-1]
    return np.stack([np.interp(t, s, q[:, 0]), np.interp(t, s, q[:, 1])], 1), s[-1]


def outward(p):
    d = np.roll(p, -1, 0) - np.roll(p, 1, 0)
    d /= np.maximum(1e-6, np.linalg.norm(d, axis=1, keepdims=True))
    n = np.stack([d[:, 1], -d[:, 0]], 1)  # walkable side is on the left
    q = p + n * 0.15
    if np.mean(room(q[:, 0], q[:, 1]) + 0 * q[:, 0]) > np.mean(room((p - n * 0.15)[:, 0], (p - n * 0.15)[:, 1])):
        n = -n
    return n


def pnoise(shape, seed, k):
    """Soft random field, k bumps across."""
    r = np.random.default_rng(seed)
    a = ND.gaussian_filter(r.standard_normal(shape), shape[1] / k)
    return (a / a.std()).astype(np.float32)


# ------------------------------------------------ props
def build_props():
    names, objs = [], []
    for i, (n, fn) in enumerate(T.PROPS.items()):
        PARTS.clear()
        fn()
        for o in PARTS:
            a = o.data.attributes.new('grp', 'INT', 'FACE')
            a.data.foreach_set('value', [i] * len(o.data.polygons))
        o = join(list(PARTS))
        if n in getattr(T, 'BUDGET', {}):
            thin(o, T.BUDGET[n])
        o.name = 'P_' + n
        o.location.x = 30 * i
        names.append(n); objs.append(o)
        o.data.calc_loop_triangles()
        say('prop', n, len(o.data.loop_triangles))
    PARTS.clear()
    bpy.context.view_layer.update()
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    ob = join(objs)
    ob.name = 'props'
    unwrap(ob, margin=0.0025, angle=60)
    return ob, names


def world_material(name, img=None, nrm=None, col=(1, 1, 1), rgh=0.6):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    t = m.node_tree
    b = t.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value = rgh
    b.inputs['Base Color'].default_value = (*col, 1)
    if img:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = img
        t.links.new(i.outputs[0], b.inputs['Base Color'])
    return m


def main():
    sc = reset()
    size = int(os.environ.get('SIZE', 2048))
    cache = f'/tmp/work/{NAME}_props.blend'
    if STAGE in ('all', 'props'):
        ob, names = build_props()
        if not os.environ.get('NOBAKE'):
            bake(ob, size, f'maps/{NAME}_p', (8, 5, 3), margin=5)
        for o in list(bpy.data.objects):
            if o != ob:
                bpy.data.objects.remove(o)
        ob['names'] = json.dumps(names)
        bpy.ops.wm.save_as_mainfile(filepath=cache)
        say('props done')
        if STAGE == 'props':
            # a sheet of all of them for the eye
            k = {}
            q = gather(ob, None, names)
            c, m = pack_mesh(q, False)
            m['groups'] = names
            write(f'{D}/{NAME}_props.bin', c, m)
            return
    bpy.ops.wm.open_mainfile(filepath=cache)
    sc = bpy.context.scene
    ob = bpy.data.objects['props']
    names = json.loads(ob['names'])
    lay(ob, names)


def lay(ob, names):
    sc = bpy.context.scene
    tex = f'{D}/{NAME}_p_c.webp'
    png = f'/tmp/work/{NAME}_p.png'
    if os.path.exists(tex):
        Image.open(tex).resize((1024, 1024)).save(png)
        ob_m = world_material('atlas', bpy.data.images.load(png))
    else:
        ob_m = world_material('atlas', None, None, (0.6, 0.55, 0.45))
    # one mesh for each prop
    me = ob.data
    fg = np.empty(len(me.polygons), np.int32); me.attributes['grp'].data.foreach_get('value', fg)
    LIB = {}
    for i, n in enumerate(names):
        o = ob.copy(); o.data = me.copy(); sc.collection.objects.link(o)
        bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
        bmesh.ops.delete(bm, geom=[bm.faces[j] for j in np.where(fg != i)[0]], context='FACES')
        bmesh.ops.translate(bm, verts=bm.verts, vec=(-30 * i, 0, 0))
        bm.to_mesh(o.data); bm.free()
        # names of groups travel with the object, not the mesh: keep the sway weight as an attribute
        o.data.materials.clear(); o.data.materials.append(ob_m)
        for p in o.data.polygons:
            p.material_index = 0
        gi = o.vertex_groups.find('__team')
        w = np.zeros(len(o.data.vertices), np.float32)
        if gi >= 0:
            for v in o.data.vertices:
                for g in v.groups:
                    if g.group == gi:
                        w[v.index] = g.weight
        a = o.data.attributes.new('sway', 'FLOAT', 'POINT'); a.data.foreach_set('value', w)
        o.vertex_groups.clear()
        LIB[n] = o.data
        zs = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', zs)
        o.data['top'] = float(zs[2::3].max())
        bpy.data.objects.remove(o)
    bpy.data.objects.remove(ob)

    # ---- the ground's pictures
    X, Y = grid(GX, GY)
    rm = room(X, Y); ld = land(X, Y)
    n1, n2, n3 = pnoise(X.shape, 1 + IDX, 40), pnoise(X.shape, 2 + IDX, 110), pnoise(X.shape, 3 + IDX, 16)
    w1, w2, w3, sdf, wet = T.ground(X, Y, rm, ld, n1, n2, n3, cap, M)
    a = np.stack([w1, w2, w3], -1)
    Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).resize((GX // 2 * (2 if FAST else 1), GY // 2 * (2 if FAST else 1)), Image.LANCZOS).save(f'{D}/{NAME}_a.webp', quality=92, method=6)
    avg = [np.asarray(Image.open(f'{D}/{NAME}_t{i}_c.webp').resize((1, 1), Image.BOX)).astype(np.float32)[0, 0] / 255 for i in range(4)]
    alb = avg[0] * (1 - np.clip(w1 + w2 + w3, 0, 1))[..., None] + avg[1] * w1[..., None] + avg[2] * w2[..., None] + avg[3] * w3[..., None]
    Image.fromarray((np.clip(alb, 0, 1) * 255).astype(np.uint8)).resize((512, 264)).save(f'/tmp/work/{NAME}_alb.png')

    # ---- the ground itself
    loops = [even(l, 0.35) for l in contour(land)]
    loops = [(p, L) for p, L in loops if L > 4]
    pts, edges = [], []
    for p, L in loops:
        b = len(pts); n = len(p)
        pts += [Vector((x, -y)) for x, y in p]
        edges += [(b + i, b + (i + 1) % n) for i in range(n)]
    # a few points inside keep the triangles well shaped
    gx, gy = np.meshgrid(np.arange(-56, 57, 4.0) + 0.13, np.arange(-28, 29, 4.0) + 0.17); d = land(gx.astype(np.float32), gy.astype(np.float32))
    pts += [Vector((float(x), -float(y))) for x, y, q in zip(gx.ravel(), gy.ravel(), d.ravel()) if q > 0.6]
    v, e, f, *_ = mathutils.geometry.delaunay_2d_cdt(pts, edges, [], 0, 1e-4)
    F = [t for t in f if land(*np.array([[(v[t[0]][0] + v[t[1]][0] + v[t[2]][0]) / 3], [-(v[t[0]][1] + v[t[1]][1] + v[t[2]][1]) / 3]], np.float32))[0] > 0]
    gme = bpy.data.meshes.new('ground')
    gme.from_pydata([(p[0], p[1], 0) for p in v], [], F)
    bm = bmesh.new(); bm.from_mesh(gme); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if sum(q.normal.z for q in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(gme); bm.free()
    uv = gme.uv_layers.new(name='bake')
    for l in gme.loops:
        c = gme.vertices[l.vertex_index].co
        uv.data[l.index].uv = ((c.x + W2 / 2) / W2, (c.y + H2 / 2) / H2)
    ground = bpy.data.objects.new('ground', gme); sc.collection.objects.link(ground)
    gm = world_material('ground', bpy.data.images.load(f'/tmp/work/{NAME}_alb.png'))
    gme.materials.append(gm)
    say('ground tris', len(F), 'loops', len(loops))

    # ---- cliffs
    V, FF, UVs = [], [], []
    prof = T.CLIFF  # (out, down, rough)
    for li, (p, L) in enumerate(loops):
        p, L = even(p, 0.7, 2)
        n = len(p); no = outward(p)
        s = np.arange(n) / n * L
        rep = max(1, round(L / 8)); us = np.arange(n + 1) / n * rep
        nz = [np.convolve(np.random.default_rng(li * 9 + k).standard_normal(n + 8), np.ones(5) / 5, 'same')[4:n + 4] for k in range(6)]
        b = len(V)
        for j, (o, z, r) in enumerate(prof):
            q = p + no * (o + r * (nz[j % 6] * 0.8))[:, None] if r else p + no * o
            if o < -0.3 and L < 26:  # thin legs under small holes would cross
                q = p + no * max(o, -0.3)
            for i in range(n):
                V.append((q[i, 0], -q[i, 1], z + (r * nz[(j + 3) % 6][i] * 0.6 if r else 0)))
        for j in range(len(prof) - 1):
            for i in range(n):
                a_, b_ = b + j * n + i, b + j * n + (i + 1) % n
                FF.append((a_, b_, b_ + n, a_ + n))
                v0, v1 = min(1, -prof[j][1] / 8), min(1, -prof[j + 1][1] / 8)
                UVs += [(us[i], 1 - v0), (us[i + 1], 1 - v0), (us[i + 1], 1 - v1), (us[i], 1 - v1)]
    cme = bpy.data.meshes.new('cliff'); cme.from_pydata(V, [], FF)
    uv = cme.uv_layers.new(name='bake')
    for l, q in zip(uv.data, UVs):
        l.uv = q
    cme.update()
    # faces must look away from the land
    c = np.array([q.center[:] for q in cme.polygons[:400]]); nn = np.array([q.normal[:] for q in cme.polygons[:400]])
    if np.mean(land((c + nn * 0.2)[:, 0], -(c + nn * 0.2)[:, 1])) > np.mean(land((c - nn * 0.2)[:, 0], -(c - nn * 0.2)[:, 1])):
        cme.flip_normals()
    for q in cme.polygons:
        q.use_smooth = True
    cme.set_sharp_from_angle(angle=math.radians(46))
    cliff = bpy.data.objects.new('cliff', cme); sc.collection.objects.link(cliff)
    cavg = np.asarray(Image.open(f'{D}/{NAME}_t4_c.webp').resize((1, 1), Image.BOX)).astype(np.float32)[0, 0] / 255
    cme.materials.append(world_material('cliff', None, None, tuple(cavg ** 2.2)))
    a = cme.attributes.new('sway', 'FLOAT', 'POINT'); a.data.foreach_set('value', np.zeros(len(cme.vertices), np.float32))
    say('cliff tris', len(FF) * 2)

    # ---- standing everything up
    places = []

    def put(n, x, y, rot=0.0, s=1.0, z=0.0, tilt=0.0, both=False, tx=0.0):
        """rot 0 faces the player."""
        if n not in LIB:
            raise Exception('no prop ' + n)
        places.append((n, x, y, rot, s, z, tilt, tx))
        if both:
            places.append((n, -x, -y, rot + PI, s, z, tilt, tx))

    lamps = []
    edge = [even(l, 0.35) for l in contour(room, level=-0.42)]
    env = dict(put=put, lamp=lambda x, y, z, c, e, r=0.12: lamps.append((x, y, z, c, e, r)), edge=edge, outward=outward, room=room, land=land, cap=cap, R=R, M=M, even=even, contour=contour, np=np, LEDGE=LEDGE)
    T.layout(env)
    tris = 0
    chunks = {}
    CH = 8
    for n, x, y, rot, s, z, tilt, tx in places:
        me = LIB[n]
        o = bpy.data.objects.new(n, me)
        ss_ = s if isinstance(s, tuple) else (s, s, s)
        o.matrix_world = Matrix.Translation((x, -y, z)) @ Matrix.Rotation(-rot, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Rotation(tx, 4, 'Y') @ Matrix.Diagonal((*ss_, 1))
        sc.collection.objects.link(o)
        k = min(CH - 1, max(0, int((x + 56) / 112 * CH)))
        chunks.setdefault(k, []).append(o)
    objs = []
    # the cliffs go into the same slices
    for k in sorted(chunks):
        L = chunks[k]
        bpy.ops.object.select_all(action='DESELECT')
        for o in L:
            o.select_set(True)
        bpy.context.view_layer.objects.active = L[0]
        bpy.ops.object.make_single_user(object=True, obdata=True, material=False)
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        bpy.ops.object.join()
        o = bpy.context.view_layer.objects.active
        o.name = f'chunk{k}'
        for m_ in range(len(o.data.materials) - 1, 0, -1):
            o.data.materials.pop(index=m_)
        o.data.calc_loop_triangles(); tris += len(o.data.loop_triangles)
        objs.append(o)
    say('props stood up:', len(places), 'tris', tris)
    from collections import Counter
    print(Counter(p[0] for p in places))

    # ---- light
    L = T.LIGHT
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']
    tc = w.node_tree.nodes.new('ShaderNodeTexCoord'); sp = w.node_tree.nodes.new('ShaderNodeSeparateXYZ'); cr = w.node_tree.nodes.new('ShaderNodeValToRGB'); ma = w.node_tree.nodes.new('ShaderNodeMapRange')
    ma.inputs[1].default_value = -1; ma.inputs[2].default_value = 1
    w.node_tree.links.new(tc.outputs['Generated'], sp.inputs[0]); w.node_tree.links.new(sp.outputs[2], ma.inputs[0]); w.node_tree.links.new(ma.outputs[0], cr.inputs[0]); w.node_tree.links.new(cr.outputs[0], bg.inputs[0])
    el = cr.color_ramp.elements
    for i, (pos, col) in enumerate(L['sky']):
        q = el[i] if i < 2 else el.new(pos)
        q.position = pos; q.color = (*col, 1)
    sd = Vector((L['sun'][0], -L['sun'][1], L['sun'][2])).normalized()
    sl = bpy.data.lights.new('sun', 'SUN'); sl.energy = PI; sl.color = L['suncol']; sl.angle = 0.035
    so = bpy.data.objects.new('sun', sl); so.rotation_mode = 'QUATERNION'; so.rotation_quaternion = sd.to_track_quat('Z', 'Y'); sc.collection.objects.link(so)
    pl = []
    for x, y, z, col, e, r in lamps:
        q = bpy.data.lights.new('l', 'POINT'); q.energy = e; q.color = col; q.shadow_soft_size = r
        o = bpy.data.objects.new('l', q); o.location = (x, -y, z); sc.collection.objects.link(o); pl.append(o)
    sc.cycles.max_bounces = 4; sc.cycles.diffuse_bounces = 3
    sc.cycles.sample_clamp_indirect = 4
    # what lies far below shines back up a little
    if L.get('floor'):
        bpy.ops.mesh.primitive_plane_add(size=400, location=(0, 0, L['floor'][0]))
        fo = bpy.context.object; fo.data.materials.append(world_material('far', None, None, L['floor'][1], 0.9))

    def go(o, direct, sun, others, smp):
        so.hide_render = not sun
        for q in pl:
            q.hide_render = not others
        bg.inputs[1].default_value = L.get('skyk', 1.0) if others else 0.0
        sc.cycles.samples = smp
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT'} if direct else {'DIRECT', 'INDIRECT'}, margin=8, use_clear=True)

    # the ground
    t = gm.node_tree; node = t.nodes.new('ShaderNodeTexImage')
    res = []
    for k, (direct, sun, oth, smp) in enumerate(((0, 1, 1, 12 if FAST else 96), (1, 1, 0, 8 if FAST else 24))):
        img = bpy.data.images.new(f'l{k}', GX, GY, alpha=False, float_buffer=True); img.colorspace_settings.name = 'Non-Color'
        node.image = img; t.nodes.active = node
        sc.render.bake.target = 'IMAGE_TEXTURES'
        go(ground, direct, sun, oth, smp)
        a = np.empty(GX * GY * 4, np.float32); img.pixels.foreach_get(a)
        res.append(a.reshape(GY, GX, 4)[::-1, :, :3].copy())
        say('ground light', k)
    sc_ = np.array(L['suncol']) * sd.z
    vis = np.clip(res[1].mean(-1) / sc_.mean(), 0, 1)
    ind = np.maximum(res[0] - res[1], 0)
    # quiet the grain without crossing shadow edges that matter: indirect light is smooth
    ind = np.stack([ND.gaussian_filter(ND.median_filter(ind[..., c], 5), 1.4) for c in range(3)], -1)
    vis = ND.gaussian_filter(vis, 0.6)
    ik = float(np.percentile(ind[ld > 0], 99.7)) * 1.05
    say('indirect mean', ind[rm > 0].mean(0).round(3).tolist(), 'max', round(ik, 3), 'sunlit', round(float(vis[rm > 0].mean()), 3))
    enc = np.sqrt(np.clip(ind / ik, 0, 1))
    Image.fromarray((enc * 255 + 0.5).astype(np.uint8)).resize((GX // 2, GY // 2), Image.LANCZOS).save(f'{D}/{NAME}_l.webp', quality=92, method=6)
    b = np.stack([np.clip(sdf + 0.5, 0, 1), vis, np.clip(wet, 0, 1)], -1)
    Image.fromarray((np.clip(b, 0, 1) * 255 + 0.5).astype(np.uint8)).save(f'{D}/{NAME}_b.webp', quality=94, method=6)

    # everything else: light kept on the corners
    sc.render.bake.target = 'VERTEX_COLORS'
    dg = bpy.context.evaluated_depsgraph_get()
    tv, tf = [], []
    for o in objs + [cliff, ground]:
        b0 = len(tv)
        m_ = o.data
        co = np.empty(len(m_.vertices) * 3, np.float32); m_.vertices.foreach_get('co', co)
        tv += [tuple(q) for q in co.reshape(-1, 3)]
        m_.calc_loop_triangles()
        ti = np.empty(len(m_.loop_triangles) * 3, np.int32); m_.loop_triangles.foreach_get('vertices', ti)
        tf += [tuple(q) for q in (ti.reshape(-1, 3) + b0).tolist()]
    tree = BVHTree.FromPolygons(tv, tf, all_triangles=True)
    say('tree', len(tf))
    rj = np.random.default_rng(5)
    dirs = [(sd + Vector(rj.normal(0, 0.035, 3))).normalized() for _ in range(4 if FAST else 7)]
    out = []
    groups = []
    for o in objs + [cliff]:
        m_ = o.data
        ca = m_.color_attributes.new('lit', 'FLOAT_COLOR', 'CORNER'); m_.color_attributes.active_color = ca
        nl = len(m_.loops); rs = []
        for direct, sun, oth, smp in ((0, 1, 1, 10 if FAST else 48), (1, 1, 0, 4 if FAST else 16)):
            go(o, direct, sun, oth, smp)
            a = np.empty(nl * 4, np.float32); m_.color_attributes['lit'].data.foreach_get('color', a)
            rs.append(a.reshape(-1, 4)[:, :3].copy())
        ind_ = np.maximum(rs[0] - rs[1], 0)
        q = gather(o, None, None)
        out.append((o, q, ind_))
        say('lit', o.name)
    ch = {}
    metas = []
    pos_all = np.concatenate([q['P'] for _, q, _ in out]); scale = float(np.abs(pos_all).max()) * 1.0001
    P_, N_, UV_, C_, I_ = [], [], [], [], []
    base = 0
    for o, q, ind_ in out:
        m_ = o.data
        lv = np.empty(len(m_.loops), np.int32); m_.loops.foreach_get('vertex_index', lv)
        sw = np.empty(len(m_.vertices), np.float32); m_.attributes['sway'].data.foreach_get('value', sw)
        # average the light over corners that ended up the same
        cn = np.empty(len(m_.loops) * 3, np.float32); m_.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3)
        key = {}
        kk = np.concatenate([lv[:, None], np.round(cn * 40).astype(np.int64)], 1)
        _, inv = np.unique(kk, axis=0, return_inverse=True); inv = inv.reshape(-1)
        cntr = np.bincount(inv); av = np.stack([np.bincount(inv, ind_[:, c]) / cntr for c in range(3)], 1)
        ind2 = av[inv]
        src = q['src']
        C = ind2[src]
        Pn, Nn = q['P'], q['N']
        vs = np.zeros(len(Pn), np.float32)
        sdg = np.array([sd.x, sd.z, -sd.y]); fac = Nn @ sdg
        cachev = {}
        for i in range(len(Pn)):
            if fac[i] < -0.05:
                continue
            p, nn_ = Pn[i], Nn[i]
            kx = (round(float(p[0]), 2), round(float(p[1]), 2), round(float(p[2]), 2), round(float(nn_[0]), 1), round(float(nn_[1]), 1))
            if kx in cachev:
                vs[i] = cachev[kx]; continue
            og = Vector((p[0] + nn_[0] * 0.03, -(p[2] + nn_[2] * 0.03), p[1] + nn_[1] * 0.03)) + sd * 0.02
            vs[i] = cachev[kx] = sum(tree.ray_cast(og, d_)[0] is None for d_ in dirs) / len(dirs)
        k2 = np.sqrt(np.clip(C / ik, 0, 1))
        P_.append(np.concatenate([np.round(Pn / scale * 32767), np.round(sw[lv[src]] * 32767)[:, None]], 1).astype(np.int16))
        nn_ = Nn / np.maximum(1e-6, np.linalg.norm(Nn, axis=1, keepdims=True))
        N_.append(np.concatenate([np.round(nn_ * 127), np.zeros((len(nn_), 1))], 1).astype(np.int8))
        uvq = q['UV'].copy()
        if o is cliff:
            uvq = np.stack([uvq[:, 0] / 64, 1 - uvq[:, 1]], 1)
        else:
            uvq = np.stack([uvq[:, 0], 1 - uvq[:, 1]], 1)
        UV_.append(np.round(np.clip(uvq, 0, 1) * 65535).astype(np.uint16))
        C_.append(np.concatenate([np.round(k2 * 255), np.round(vs * 255)[:, None]], 1).astype(np.uint8))
        lo, hi = Pn.min(0), Pn.max(0)
        s0 = sum(len(q_) for q_ in I_)
        I_.append(q['I'] + base)
        metas.append(dict(n=o.name, start=s0 * 3, count=len(q['I']) * 3, lo=lo.round(2).tolist(), hi=hi.round(2).tolist()))
        base += len(Pn)
        say('packed', o.name, len(q['I']))
    # the ground's own triangles
    gq = gather(ground, None, None)
    P_.append(np.concatenate([np.round(gq['P'] / scale * 32767), np.zeros((len(gq['P']), 1))], 1).astype(np.int16))
    N_.append(np.tile(np.array([[0, 127, 0, 0]], np.int8), (len(gq['P']), 1)))
    UV_.append(np.round(np.stack([gq['UV'][:, 0], 1 - gq['UV'][:, 1]], 1) * 65535).astype(np.uint16))
    C_.append(np.full((len(gq['P']), 4), 255, np.uint8))
    s0 = sum(len(q_) for q_ in I_)
    I_.append(gq['I'] + base)
    metas.append(dict(n='ground', start=s0 * 3, count=len(gq['I']) * 3))
    idx = np.concatenate(I_).reshape(-1).astype(np.uint32)
    ex = env.get('extra', {})
    write(f'{D}/{NAME}.bin', dict(pos=np.concatenate(P_), nor=np.concatenate(N_), uv=np.concatenate(UV_), col=np.concatenate(C_), idx=idx),
          dict(scale=scale, parts=metas, ik=ik, w=W2, h=H2, sun=[round(v, 4) for v in (sd.x, sd.z, -sd.y)], suncol=list(L['suncol']), lamps=[[round(x, 2), round(z, 2), round(y, 2), *[round(c, 3) for c in col], round(e, 1)] for x, y, z, col, e, r in lamps], **ex))
    say('written', os.path.getsize(f'{D}/{NAME}.bin') // 1024, 'KB')


main()
