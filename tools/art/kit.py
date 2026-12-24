# Parcadia's model workshop. Every hero, creep, tower and rock is built here from code: shapes from lofts, sheets and blobs,
# surfaces from node materials made for this game, then baked to one small set of textures and written out for the browser.
# Blender axes: X left hand, -Y forward, Z up. The game's: X left hand, Y up, Z forward.
import bpy, bmesh, math, os, json, struct, sys, random
import numpy as np
from mathutils import Vector, Matrix, Euler, noise
from mathutils.bvhtree import BVHTree

PI = math.pi
TAU = PI * 2
OUT = os.environ.get('ART_OUT', '/home/claude/parcs-moba/assets')
PARTS = []


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    PARTS.clear()
    MATS.clear()
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 16
    sc.cycles.use_denoising = False
    return sc


def lerp(a, b, t):
    return a + (b - a) * t


def clamp(v, a=0.0, b=1.0):
    return max(a, min(b, v))


def smooth(t):
    t = clamp(t)
    return t * t * (3 - 2 * t)


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1.0]


# ---------------------------------------------------------------- parts
def part(verts, faces, mat, bone='hips', par=None, grp='body', team=0, sub=0, flat=False, angle=50, solid=0, bevel=0, name='p', M=None, flip=False, seg=2, offset=-1, weld=0):
    """A mesh with everything it needs: material, bones (name or fn(v, i)->[(bone, w)]), a metre-true uv for the surface pattern."""
    me = bpy.data.meshes.new(name)
    vs = [Vector(v) for v in verts]
    w = [(bone(v, i) if callable(bone) else [(bone, 1.0)]) for i, v in enumerate(vs)]
    if M is not None:
        vs = [M @ v for v in vs]
    if flip:
        faces = [tuple(reversed(f)) for f in faces]
    me.from_pydata([tuple(v) for v in vs], [], [tuple(f) for f in faces])
    me.materials.append(mat)
    uv = me.uv_layers.new(name='par')
    if par is not None:
        if callable(par):
            for l in me.loops:
                uv.data[l.index].uv = par(l.vertex_index)
        else:  # one per face corner
            k = 0
            for p, f in zip(me.polygons, faces):
                for j, li in enumerate(p.loop_indices):
                    uv.data[li].uv = par[k]
                    k += 1
    else:
        me.update()
        for p in me.polygons:
            n = p.normal
            ax = max(range(3), key=lambda i: abs(n[i]))
            for li in p.loop_indices:
                c = me.vertices[me.loops[li].vertex_index].co
                uv.data[li].uv = (c[1], c[2]) if ax == 0 else (c[0], c[2]) if ax == 1 else (c[0], c[1])
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    gs = {}
    for i, lst in enumerate(w):
        for b, k in lst:
            if k <= 0.001:
                continue
            if b not in gs:
                gs[b] = ob.vertex_groups.new(name=b)
            gs[b].add([i], k, 'REPLACE')
    if team:
        g = ob.vertex_groups.new(name='__team')
        g.add(list(range(len(vs))), 1.0, 'REPLACE')
    if weld:
        bm = bmesh.new()
        bm.from_mesh(me)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=weld)
        bm.to_mesh(me)
        bm.free()
    for p in me.polygons:
        p.use_smooth = not flat
    if solid:
        m = ob.modifiers.new('s', 'SOLIDIFY')
        m.thickness = solid
        m.offset = offset
        m.use_even_offset = False
    if bevel:
        m = ob.modifiers.new('b', 'BEVEL')
        m.width = bevel
        m.segments = seg
        m.limit_method = 'ANGLE'
        m.angle_limit = math.radians(35)
        m.harden_normals = False
    if sub:
        m = ob.modifiers.new('u', 'SUBSURF')
        m.levels = sub
        m.render_levels = sub
    if ob.modifiers:
        dg = bpy.context.evaluated_depsgraph_get()
        me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        ob.modifiers.clear()
        ob.data = me2
        me = me2
    if not flat:
        me.set_sharp_from_angle(angle=math.radians(angle))
    ob['grp'] = grp
    PARTS.append(ob)
    return ob


def side_mat(s):
    """The mirror for the right side."""
    return Matrix.Diagonal((1 if s > 0 else -1, 1, 1, 1))


def loft(rings, mat, n=16, cap=(1, 1), bone='hips', M=None, flip=False, arc=None, fn=None, close=True, uk=1.0, **k):
    """Skin over rings. ring = dict(p=(x,y,z), r=(rx,ry) or r, rot=Matrix/None, pow=2, tw=0). fn(a, t) scales the radius.
    arc=(a0,a1) leaves the ring open (a coat's front). Angle 0 is +X, going round by +Y (the back)."""
    V, F, UV = [], [], []
    R = []
    for q in rings:
        q = dict(q)
        r = q.get('r', 0.1)
        if not isinstance(r, (tuple, list)):
            r = (r, r)
        q['r'] = r
        R.append(q)
    m = len(R)
    full = arc is None
    cols = n if full else n + 1
    acc = 0
    vs = []
    for i, q in enumerate(R):
        if i:
            acc += (Vector(q['p']) - Vector(R[i - 1]['p'])).length + abs(q['r'][0] - R[i - 1]['r'][0]) * 0.7
        vs.append(acc)
    mean = sum(max(q['r']) for q in R) / m
    for i, q in enumerate(R):
        c = Vector(q['p'])
        rot = q.get('rot')
        pw = q.get('pow', 2)
        for j in range(cols):
            t = j / n
            a = TAU * t if full else lerp(arc[0], arc[1], t)
            a += q.get('tw', 0)
            ca, sa = math.cos(a), math.sin(a)
            if pw != 2:
                e = 2 / pw
                ca = math.copysign(abs(ca) ** e, ca)
                sa = math.copysign(abs(sa) ** e, sa)
            s = fn(a, i / (m - 1)) if fn else 1
            v = Vector((ca * q['r'][0] * s, sa * q['r'][1] * s, 0))
            if rot is not None:
                v = rot @ v
            V.append(c + v)
    span = (TAU if full else abs(arc[1] - arc[0])) * mean * uk
    for i in range(m - 1):
        for j in range(n):
            a = i * cols + j
            b = i * cols + (j + 1) % cols
            c = (i + 1) * cols + (j + 1) % cols
            d = (i + 1) * cols + j
            F.append((a, b, c, d))
            u0, u1 = j / n * span, (j + 1) / n * span
            UV += [(u0, vs[i]), (u1, vs[i]), (u1, vs[i + 1]), (u0, vs[i + 1])]
    if full and cap[0]:
        F.append(tuple(reversed(range(cols))))
        UV += [(math.cos(TAU * j / n) * mean, math.sin(TAU * j / n) * mean) for j in reversed(range(cols))]
    if full and cap[1]:
        o = (m - 1) * cols
        F.append(tuple(range(o, o + cols)))
        UV += [(math.cos(TAU * j / n) * mean, math.sin(TAU * j / n) * mean) for j in range(cols)]
    # the ring order decides which way is out
    return part(V, F, mat, bone, par=UV, M=M, flip=flip ^ (R[-1]['p'][2] < R[0]['p'][2] and all(q.get('rot') is None for q in R)), **k)


def frame(d, up=(0, 1, 0)):
    """A rotation whose Z runs along d."""
    z = Vector(d).normalized()
    u = Vector(up)
    if abs(z.dot(u.normalized())) > 0.97:
        u = Vector((0, 0, 1)) if abs(z.z) < 0.9 else Vector((1, 0, 0))
    x = u.cross(z).normalized()
    y = z.cross(x)
    return Matrix((x, y, z)).transposed()


def bez(pts, n):
    """A smooth curve through points (Catmull-Rom)."""
    P = [Vector(p) for p in pts]
    if len(P) == 2:
        return [P[0].lerp(P[1], i / (n - 1)) for i in range(n)]
    out = []
    m = len(P) - 1
    for i in range(n):
        t = i / (n - 1) * m
        k = min(int(t), m - 1)
        f = t - k
        p0 = P[k - 1] if k else P[0] * 2 - P[1]
        p1, p2 = P[k], P[k + 1]
        p3 = P[k + 2] if k + 2 <= m else P[m] * 2 - P[m - 1]
        out.append(0.5 * ((2 * p1) + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3))
    return out


def tube(pts, r, mat, n=10, steps=None, up=(0, 1, 0), pw=2, cap=(1, 1), bone='hips', tw=0, fn=None, **k):
    """A swept tube. r: number, (rx, ry), or fn(t)->number or pair. rx lies across `up`, ry along it."""
    steps = steps or max(4, len(pts) * 3)
    P = bez(pts, steps)
    rings = []
    ref = Vector(up)
    for i, p in enumerate(P):
        d = (P[min(i + 1, steps - 1)] - P[max(i - 1, 0)])
        if d.length < 1e-6:
            d = Vector((0, 0, 1))
        f = frame(d, ref)
        ref = f @ Vector((0, 1, 0))
        t = i / (steps - 1)
        q = r(t) if callable(r) else r
        rings.append(dict(p=p, r=q, rot=f, pow=pw, tw=tw(t) if callable(tw) else tw))
    if callable(bone):
        b0 = bone
        cols = n
        def bone(v, i, _b=b0):
            return _b(v, min(1, (i // cols) / (steps - 1)))
    return loft(rings, mat, n=n, cap=cap, bone=bone, fn=fn, **k)


def sheet(fn, nu, nv, mat, bone='hips', su=1.0, sv=1.0, **k):
    """A surface p = fn(u, v), u and v from 0 to 1. su, sv: its size in metres for the pattern."""
    V = [fn(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    F, UV = [], []
    for j in range(nv):
        for i in range(nu):
            a = j * (nu + 1) + i
            F.append((a, a + 1, a + nu + 2, a + nu + 1))
            UV += [(i / nu * su, j / nv * sv), ((i + 1) / nu * su, j / nv * sv), ((i + 1) / nu * su, (j + 1) / nv * sv), (i / nu * su, (j + 1) / nv * sv)]
    if callable(bone):
        b0 = bone
        def bone(v, i, _b=b0):
            return _b(v, (i % (nu + 1)) / nu, (i // (nu + 1)) / nv)
    return part(V, F, mat, bone, par=UV, **k)


def ball(c, r, mat, n=20, m=12, bone='head', fn=None, M=None, cut=None, **k):
    """An egg. r: number or (rx, ry, rz). fn(dir)->scale."""
    if not isinstance(r, (tuple, list)):
        r = (r, r, r)
    V, F, UV = [], [], []
    for i in range(m + 1):
        th = PI * i / m
        for j in range(n):
            a = TAU * j / n
            d = Vector((math.sin(th) * math.cos(a), math.sin(th) * math.sin(a), -math.cos(th)))
            s = fn(d) if fn else 1
            s = s if isinstance(s, Vector) else (s, s, s)
            V.append(Vector(c) + Vector((d.x * r[0] * s[0], d.y * r[1] * s[1], d.z * r[2] * s[2])))
    mr = (r[0] + r[1] + r[2]) / 3
    for i in range(m):
        for j in range(n):
            a, b = i * n + j, i * n + (j + 1) % n
            c2, d2 = (i + 1) * n + (j + 1) % n, (i + 1) * n + j
            uv = [(j / n * TAU * mr, i / m * PI * mr), ((j + 1) / n * TAU * mr, i / m * PI * mr), ((j + 1) / n * TAU * mr, (i + 1) / m * PI * mr), (j / n * TAU * mr, (i + 1) / m * PI * mr)]
            if i == 0:
                F.append((a, c2, d2)); UV += [uv[0], uv[2], uv[3]]
            elif i == m - 1:
                F.append((a, b, c2)); UV += [uv[0], uv[1], uv[2]]
            else:
                F.append((a, b, c2, d2)); UV += uv
    ob = part(V, F, mat, bone, par=UV, M=M, **k)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bm.to_mesh(ob.data)
    bm.free()
    return ob


def box(c, s, mat, bone='hips', bevel=0.01, rot=None, taper=1.0, seg=2, puff=0, **k):
    """A bevelled box; taper narrows the top."""
    x, y, z = s[0] / 2, s[1] / 2, s[2] / 2
    V = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x * taper, -y * taper, z), (x * taper, -y * taper, z), (x * taper, y * taper, z), (-x * taper, y * taper, z)]
    F = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    M = Matrix.Translation(Vector(c)) @ (rot.to_4x4() if rot is not None else Matrix())
    if k.get('M') is not None:
        M = k.pop('M') @ M
    else:
        k.pop('M', None)
    return part(V, F, mat, bone, M=M, bevel=bevel, seg=seg, angle=40, **k)


def plate(outline, th, mat, bone='hips', bevel=0.006, M=None, bend=None, crown=0, seg=2, **k):
    """A flat cut-out in the XZ plane with thickness along Y. bend(v)->v curves it. crown: how much the middle rises (a blade's ridge)."""
    n = len(outline)
    c = (sum(p[0] for p in outline) / n, sum(p[1] for p in outline) / n)
    V = [(p[0], -th / 2, p[1]) for p in outline] + [(p[0], th / 2, p[1]) for p in outline]
    F = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))]
    if crown:
        V += [(c[0], -th / 2 - crown, c[1]), (c[0], th / 2 + crown, c[1])]
        F = [(i, (i + 1) % n, 2 * n) for i in range(n)] + [(n + (i + 1) % n, n + i, 2 * n + 1) for i in range(n)]
    F += [((i + 1) % n, i, n + i, n + (i + 1) % n) for i in range(n)]
    # which way round was the outline drawn?
    ar = sum(outline[i][0] * outline[(i + 1) % n][1] - outline[(i + 1) % n][0] * outline[i][1] for i in range(n))
    if ar < 0:
        F = [tuple(reversed(f)) for f in F]
    if bend:
        V = [bend(Vector(v)) for v in V]
    return part(V, F, mat, bone, M=M, bevel=bevel, seg=seg, angle=38, **k)


FLIPS = []


def lathe(prof, mat, n=24, bone='head', c=(0, 0, 0), M=None, fn=None, **k):
    """Spins a profile [(r, z)...] round Z. Bottom to top for outward faces; one closed on the axis is turned the right way by itself."""
    if prof[0][0] < 1e-3 and prof[-1][0] < 1e-3:
        q = list(prof) + [prof[0]]
        if sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(q, q[1:])) < 0:
            prof = list(prof)[::-1]
            FLIPS.append(getattr(mat, 'name', '?'))
    rings = [dict(p=(c[0], c[1], c[2] + z), r=max(r, 1e-4)) for r, z in prof]
    V, F, UV = [], [], []
    acc = [0]
    for i in range(1, len(prof)):
        acc.append(acc[-1] + math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]))
    for i, (r, z) in enumerate(prof):
        for j in range(n):
            a = TAU * j / n
            s = fn(a, i / (len(prof) - 1)) if fn else (1, 0)
            if not isinstance(s, tuple):
                s = (s, 0)
            V.append((c[0] + math.cos(a) * max(r, 1e-4) * s[0], c[1] + math.sin(a) * max(r, 1e-4) * s[0], c[2] + z + s[1]))
    mr = max(p[0] for p in prof)
    for i in range(len(prof) - 1):
        for j in range(n):
            F.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
            u0, u1 = j / n, (j + 1) / n
            UV += [(u0 * TAU * mr, acc[i]), (u1 * TAU * mr, acc[i]), (u1 * TAU * mr, acc[i + 1]), (u0 * TAU * mr, acc[i + 1])]
    ob = part(V, F, mat, bone, par=UV, M=M, **k)
    if prof[0][0] < 1e-3 or prof[-1][0] < 1e-3:
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=4e-4)
        bm.to_mesh(ob.data)
        bm.free()
    return ob


def blobs(els, mat, bone='hips', res=0.03, thr=0.1, dec=None, fn=None, **k):
    """Balls melted into one lump. els: [(x, y, z, r)] or with (rx, ry, rz)."""
    mb = bpy.data.metaballs.new('mb')
    mb.resolution = res
    mb.render_resolution = res
    mb.threshold = thr
    for e in els:
        q = mb.elements.new(type='ELLIPSOID')
        q.co = e[:3]
        r = e[3]
        if isinstance(r, (tuple, list)):
            q.size_x, q.size_y, q.size_z = r
            q.radius = 1.0
        else:
            q.size_x = q.size_y = q.size_z = 1
            q.radius = r * 1.35
        q.stiffness = 2
    ob = bpy.data.objects.new('mb', mb)
    bpy.context.scene.collection.objects.link(ob)
    dg = bpy.context.evaluated_depsgraph_get()
    dg.update()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), depsgraph=dg)
    bpy.data.objects.remove(ob)
    V = [v.co.copy() for v in me.vertices]
    F = [tuple(p.vertices) for p in me.polygons]
    if fn:
        V = [fn(v) for v in V]
    o = part(V, F, mat, bone, angle=80, **k)
    if dec:
        o.modifiers.new('d', 'DECIMATE').ratio = dec
        dg = bpy.context.evaluated_depsgraph_get()
        m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
        o.modifiers.clear()
        o.data = m2
        for p in m2.polygons:
            p.use_smooth = True
    return o


def egg(c, r, rot=None, **k):
    """One lump for sculpt(): centre, three radii, turn (x, y, z)."""
    return dict(t='e', c=c, r=r, rot=rot, **k)


def limb(p, q, ra, rb, **k):
    """One tapered limb for sculpt()."""
    return dict(t='c', p=p, q=q, ra=ra, rb=rb, **k)


def sculpt(prims, mat, res=0.02, k=0.06, soft=0.05, tris=3500, fn=None, par=None, **kw):
    """Lumps and limbs melted into one skin, the way a body is: muscles run into each other, nothing sits on anything.
    Each lump names its bone (or a function of the place), and the skin follows whichever lumps it lies near."""
    from skimage.measure import marching_cubes
    lo, hi = np.full(3, 1e9), np.full(3, -1e9)
    for e in prims:
        if e['t'] == 'e':
            m = max(e['r']); a = np.array(e['c']) - m; b = np.array(e['c']) + m
        else:
            m = max(e['ra'], e['rb']); a = np.minimum(e['p'], e['q']) - m; b = np.maximum(e['p'], e['q']) + m
        lo, hi = np.minimum(lo, a), np.maximum(hi, b)
    lo -= res * 4; hi += res * 4
    n = np.ceil((hi - lo) / res).astype(int) + 1
    ax = [lo[i] + np.arange(n[i]) * res for i in range(3)]
    G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float32)

    def dist(e, P):
        if e['t'] == 'e':
            p = P - np.array(e['c'], np.float32)
            if e.get('rot'):
                from mathutils import Euler
                R = np.array(Euler(e['rot']).to_matrix(), np.float32)
                p = p @ R
            r = np.array(e['r'], np.float32)
            k0 = np.linalg.norm(p / r, axis=-1); k1 = np.linalg.norm(p / (r * r), axis=-1)
            return k0 * (k0 - 1) / np.maximum(k1, 1e-5)
        a, b = np.array(e['p'], np.float32), np.array(e['q'], np.float32)
        d = b - a
        h = np.clip(((P - a) @ d) / max(1e-9, float(d @ d)), 0, 1)
        return np.linalg.norm(P - a - h[..., None] * d, axis=-1) - (e['ra'] + (e['rb'] - e['ra']) * h)

    def field(P):
        D = None
        for e in prims:
            q = dist(e, P); kk = e.get('k', k)
            if e.get('cut'):
                h = np.maximum(kk - np.abs(-D - q), 0) / kk
                D = np.maximum(-q, D) + h * h * kk * 0.25 if D is not None else D
                continue
            if D is None: D = q
            else:
                h = np.maximum(kk - np.abs(D - q), 0) / kk
                D = np.minimum(D, q) - h * h * h * kk / 6
        return D + (fn(P) if fn else 0)
    V, F, _, _ = marching_cubes(field(G), 0.0, spacing=(res,) * 3)
    V = (V + lo).astype(np.float32)
    ds = np.stack([np.where(True, dist(e, V), 0) for e in prims if not e.get('cut')], 1)
    W = np.exp(-np.maximum(ds - ds.min(1, keepdims=True), 0) / soft)
    W[W < 0.04] = 0
    W /= W.sum(1, keepdims=True)
    bn = [e['b'] for e in prims if not e.get('cut')]

    def bone(v, i):
        o = {}
        for j in np.nonzero(W[i])[0]:
            b = bn[j]
            for nm, w in (b(v, i) if callable(b) else [(b, 1.0)]):
                o[nm] = o.get(nm, 0) + w * float(W[i, j])
        l = sorted(o.items(), key=lambda t: -t[1])[:4]
        t = sum(w for _, w in l) or 1
        return [(a, w / t) for a, w in l]
    F = [tuple(int(x) for x in f) for f in F]
    o = part([tuple(v) for v in V], F, mat, bone, angle=80, **kw)
    m = o.modifiers.new('sm', 'CORRECTIVE_SMOOTH' if False else 'SMOOTH'); m.factor = 0.5; m.iterations = 2
    if len(F) > tris:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / len(F)
    dg = bpy.context.evaluated_depsgraph_get()
    m2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    o.modifiers.clear(); o.data = m2
    for p in m2.polygons:
        p.use_smooth = True
    # the pattern's own grain, laid again after the thinning: along the body and down the limbs
    uv = m2.uv_layers['par']
    m2.update()
    for p in m2.polygons:
        nrm = p.normal
        for li in p.loop_indices:
            c = m2.vertices[m2.loops[li].vertex_index].co
            uv.data[li].uv = par(c, nrm) if par else ((c[1], c[2]) if abs(nrm[0]) > max(abs(nrm[1]), abs(nrm[2])) else (c[0], c[2]) if abs(nrm[1]) > abs(nrm[2]) else (c[0], c[1]))
    return o


def strap(target, pts, width, th, mat, bone='chest', steps=22, lift=0.004, closed=False, **k):
    """A belt or strap laid over a body: points are pulled to the surface of the target parts."""
    trees = []
    for t in (target if isinstance(target, (list, tuple)) else [target]):
        trees.append(BVHTree.FromPolygons([v.co for v in t.data.vertices], [p.vertices for p in t.data.polygons]))
    P = bez(list(pts) + ([pts[0]] if closed else []), steps + 1)
    if closed:
        P = P[:-1]
    m = len(P)
    pos, nor = [], []
    for p in P:
        best = None
        for t in trees:
            hit = t.find_nearest(p)
            if hit[0] is not None and (best is None or hit[3] < best[3]):
                best = hit
        nrm = best[1]
        pos.append(best[0] + nrm * (lift + th / 2))
        nor.append(nrm)
    for _ in range(2):
        pos = [(pos[i - 1 if i or closed else 0] + pos[i] * 2 + pos[(i + 1) % m if closed else min(i + 1, m - 1)]) / 4 for i in range(m)]
        nor = [(nor[i - 1 if i or closed else 0] + nor[i] * 2 + nor[(i + 1) % m if closed else min(i + 1, m - 1)]).normalized() for i in range(m)]
    V, F, UV = [], [], []
    acc = 0
    ds = [0]
    for i in range(m):
        d = (pos[(i + 1) % m if closed else min(i + 1, m - 1)] - pos[i - 1 if i or closed else 0]).normalized()
        b = nor[i].cross(d).normalized() * width / 2
        a = nor[i] * th / 2
        V += [pos[i] - b - a, pos[i] + b - a, pos[i] + b + a, pos[i] - b + a]
        if i:
            acc += (pos[i] - pos[i - 1]).length
            ds.append(acc)
    ds.append(acc + (pos[0] - pos[-1]).length)
    for i in range(m if closed else m - 1):
        a, b = i * 4, ((i + 1) % m) * 4
        for j in range(4):
            F.append((a + j, a + (j + 1) % 4, b + (j + 1) % 4, b + j))
            w0, w1 = [(0, 1), (0, 0.1), (1, 0), (0, 0.1)][j]
            UV += [(w0 * width, ds[i]), (w1 * width, ds[i]), (w1 * width, ds[i + 1]), (w0 * width, ds[i + 1])]
    if not closed:
        F += [(3, 2, 1, 0), tuple((m - 1) * 4 + j for j in range(4))]
        UV += [(0, 0)] * 8
    ob = part(V, F, mat, bone, par=UV, bevel=min(th, width) * 0.3, seg=1, angle=40, **k)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()
    return ob


def on(target, p):
    """The nearest point of a part's surface and its normal."""
    t = BVHTree.FromPolygons([v.co for v in target.data.vertices], [q.vertices for q in target.data.polygons])
    h = t.find_nearest(Vector(p))
    return h[0], h[1]


def shoot(target, o, d):
    """Where a line from o towards d first meets a part, and the normal there."""
    t = BVHTree.FromPolygons([v.co for v in target.data.vertices], [q.vertices for q in target.data.polygons])
    h = t.ray_cast(Vector(o), Vector(d).normalized())
    return (h[0], h[1]) if h[0] is not None else (None, None)


def stick(target, p, lift=0, roll=0):
    """A matrix that sits a little thing on a surface, its -Y looking out."""
    c, n = on(target, p)
    y = -n
    up = Vector((0, 0, 1))
    if abs(y.dot(up)) > 0.95:
        up = Vector((0, 1, 0))
    x = y.cross(up).normalized()
    z = x.cross(y)
    R = Matrix((x, y, z)).transposed()
    return Matrix.Translation(c + n * lift) @ R.to_4x4() @ Matrix.Rotation(roll, 4, 'Y')


# ---------------------------------------------------------------- surfaces
MATS = {}


class N:
    """Node graph with short words."""

    def lift(s, c, k=1.7, w=0.02):
        """A lighter shade of the same colour, never chalk."""
        q = s.t.nodes.new('ShaderNodeVectorMath')
        q.operation = 'MULTIPLY_ADD'
        s.put(q.inputs[0], srgb(c) if isinstance(c, str) else c)
        q.inputs[1].default_value = (k, k, k)
        q.inputs[2].default_value = (w, w * 0.95, w * 0.9)
        return q.outputs[0]

    def __init__(s, name):
        s.m = bpy.data.materials.new(name)
        s.m.use_nodes = True
        s.t = s.m.node_tree
        s.t.nodes.clear()

    def n(s, kind, **k):
        q = s.t.nodes.new('ShaderNode' + kind)
        for a, v in k.items():
            if a.startswith('_'):
                key = a[1:]
                key = int(key) if key.isdigit() else key.replace('_', ' ')
                s.put(q.inputs[key], v)
            else:
                setattr(q, a, v)
        return q

    def put(s, sock, v):
        if hasattr(v, 'outputs'):
            v = v.outputs[0]
        if isinstance(v, bpy.types.NodeSocket):
            s.t.links.new(v, sock)
        else:
            if sock.type == 'RGBA' and not isinstance(v, (int, float)) and len(v) == 3:
                v = list(v) + [1]
            if sock.type == 'VECTOR' and not isinstance(v, (int, float)) and len(v) == 4:
                v = list(v)[:3]
            if sock.type == 'VALUE' or not isinstance(v, (int, float)):
                sock.default_value = v
            else:
                sock.default_value = [v] * len(sock.default_value) if sock.type == 'VECTOR' else [v, v, v, 1]

    def m2(s, op, a, b=0.0, c=None, cl=False):
        q = s.t.nodes.new('ShaderNodeMath')
        q.operation = op
        q.use_clamp = cl
        s.put(q.inputs[0], a)
        s.put(q.inputs[1], b)
        if c is not None:
            s.put(q.inputs[2], c)
        return q.outputs[0]

    def mul(s, a, b): return s.m2('MULTIPLY', a, b)
    def plus(s, a, b): return s.m2('ADD', a, b)
    def minus(s, a, b): return s.m2('SUBTRACT', a, b)

    def ramp(s, v, stops, mode='LINEAR'):
        q = s.t.nodes.new('ShaderNodeValToRGB')
        q.color_ramp.interpolation = mode
        e = q.color_ramp.elements
        while len(e) < len(stops):
            e.new(0.5)
        for i, (p, c) in enumerate(stops):
            e[i].position = p
            e[i].color = ([c, c, c, 1] if isinstance(c, (int, float)) else (srgb(c) if isinstance(c, str) else c))
        s.put(q.inputs[0], v)
        return q.outputs[0]

    def rng(s, v, a, b, c=0.0, d=1.0):
        q = s.t.nodes.new('ShaderNodeMapRange')
        s.put(q.inputs[0], v)
        for i, x in enumerate((a, b, c, d)):
            s.put(q.inputs[i + 1], x)
        return q.outputs[0]

    def mix(s, f, a, b, mode='MIX'):
        q = s.t.nodes.new('ShaderNodeMix')
        q.data_type = 'RGBA'
        q.blend_type = mode
        s.put(q.inputs[0], f)
        for sock, v in ((q.inputs[6], a), (q.inputs[7], b)):
            s.put(sock, srgb(v) if isinstance(v, str) else v)
        return q.outputs[2]

    def map(s, src, scale=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0)):
        q = s.t.nodes.new('ShaderNodeMapping')
        s.put(q.inputs[0], src)
        q.inputs['Scale'].default_value = scale if isinstance(scale, (tuple, list)) else (scale,) * 3
        q.inputs['Location'].default_value = loc
        q.inputs['Rotation'].default_value = rot
        return q.outputs[0]

    def noise(s, v, scale=5, det=4, rough=0.55, dist=0, out=0):
        q = s.t.nodes.new('ShaderNodeTexNoise')
        s.put(q.inputs['Vector'], v)
        q.inputs['Scale'].default_value = scale
        q.inputs['Detail'].default_value = det
        q.inputs['Roughness'].default_value = rough
        q.inputs['Distortion'].default_value = dist
        return q.outputs[out]

    def vor(s, v, scale=5, feat='F1', out=0, rnd=1.0, sm=None):
        q = s.t.nodes.new('ShaderNodeTexVoronoi')
        q.feature = feat
        s.put(q.inputs['Vector'], v)
        q.inputs['Scale'].default_value = scale
        q.inputs['Randomness'].default_value = rnd
        if sm is not None and 'Smoothness' in q.inputs:
            q.inputs['Smoothness'].default_value = sm
        return q.outputs[out]

    def wave(s, v, scale=5, dist=0, prof='SIN', dir='X', ds=1, det=2, ph=0):
        q = s.t.nodes.new('ShaderNodeTexWave')
        q.wave_profile = prof
        q.bands_direction = dir
        s.put(q.inputs['Vector'], v)
        q.inputs['Scale'].default_value = scale
        q.inputs['Distortion'].default_value = dist
        q.inputs['Detail Scale'].default_value = ds
        q.inputs['Detail'].default_value = det
        q.inputs['Phase Offset'].default_value = ph
        return q.outputs[1]


def lensmat(name, rim, core, emi=0.5, r=0.06, c=(0, 0, 0), lines=None):
    """Lit glass: deep at the rim, bright toward the middle."""
    def b(g, P, W):
        q = g.n('VectorMath', operation='DISTANCE')
        g.put(q.inputs[0], W)
        q.inputs[1].default_value = c
        d = g.mul(q.outputs['Value'], 1 / r)
        k = g.rng(d, 0.95, 0.15)
        col = g.mix(k, rim, core)
        e = g.rng(d, 1.05, 0.2, 0.12 * emi, emi)
        if lines:
            s = g.n('SeparateXYZ', _0=W).outputs
            dx = g.m2('ABSOLUTE', g.minus(s[0], c[0]))
            dz = g.m2('ABSOLUTE', g.minus(s[2], c[2]))
            l = g.m2('MAXIMUM', g.mul(g.rng(dx, 0.0032, 0.0018), g.rng(dz, 0.008, 0.012)), g.mul(g.rng(dz, 0.0032, 0.0018), g.rng(dx, 0.008, 0.012)))
            col = g.mix(l, col, lines)
            e = g.mul(e, g.minus(1, g.mul(l, 0.95)))
        return dict(col=col, rgh=0.06, emi=e)
    return surface(name, b, ao=0, top=0, grad=False)


def surface(name, build, ao=0.6, wear=0.0, wearcol=None, grad=True, top=0.16, bev=0.012, aod=0.12):
    """build(g, P, W) -> dict(col, rgh, met, emi, h (height for bumps), hs (its size in metres)). P: the pattern uv in metres, W: world place.
    Shade is painted in, as a hand would: dark in the creases, light on edges and tops, darker toward the feet."""
    if name in MATS:
        return MATS[name]
    g = N(name)
    uv = g.n('UVMap', uv_map='par').outputs[0]
    geo = g.n('NewGeometry')
    W = geo.outputs['Position']
    r = build(g, uv, W)
    col = r['col']
    col = srgb(col) if isinstance(col, str) else col
    aon = g.n('AmbientOcclusion', samples=8)
    aon.inputs['Distance'].default_value = aod
    a = g.rng(g.m2('POWER', aon.outputs['AO'], 1.25), 0, 1, 1 - ao, 1)
    sep = g.n('SeparateXYZ', _0=geo.outputs['Normal']).outputs
    pz = g.n('SeparateXYZ', _0=W).outputs[2]
    shade = a
    if top:
        shade = g.mul(shade, g.rng(sep[2], -1, 1, 1 - top, 1 + top))
    if grad:
        shade = g.mul(shade, g.rng(pz, 0.0, 1.1, 0.78, 1.04))
    edge = None
    if wear:
        bn = g.n('Bevel', samples=6)
        bn.inputs['Radius'].default_value = bev
        dt = g.n('VectorMath', operation='DOT_PRODUCT')
        g.put(dt.inputs[0], bn.outputs[0])
        g.put(dt.inputs[1], geo.outputs['Normal'])
        e = g.m2('SUBTRACT', 1.0, dt.outputs['Value'])
        nz = g.noise(W, 38, 3)
        edge = g.m2('MULTIPLY', g.rng(e, 0.015, 0.14), g.rng(nz, 0.3, 0.6), cl=True)
        edge = g.mul(edge, g.rng(geo.outputs['Pointiness'], 0.46, 0.52))
        edge = g.mul(edge, wear)
        col = g.mix(edge, col, wearcol or g.lift(col, 1.9, 0.03))
    cv = g.n('VectorMath', operation='SCALE')
    g.put(cv.inputs[0], col)
    g.put(cv.inputs['Scale'], shade)
    rgh = r.get('rgh', 0.7)
    met = r.get('met', 0.0)
    if edge is not None and isinstance(rgh, (int, float)):
        rgh = g.m2('SUBTRACT', rgh, g.mul(edge, 0.2))
    emi = r.get('emi', 0.0)
    comb = g.n('CombineColor')
    g.put(comb.inputs[0], emi)
    g.put(comb.inputs[1], rgh)
    g.put(comb.inputs[2], met)
    bs = g.n('BsdfPrincipled')
    g.put(bs.inputs['Base Color'], cv.outputs[0])
    g.put(bs.inputs['Roughness'], rgh)
    g.put(bs.inputs['Metallic'], met)
    if r.get('h') is not None:
        b = g.n('Bump')
        b.inputs['Distance'].default_value = r.get('hs', 0.004)
        b.inputs['Strength'].default_value = 1.0
        g.put(b.inputs['Height'], r['h'])
        g.put(bs.inputs['Normal'], b.outputs[0])
    if not (isinstance(emi, (int, float)) and emi == 0):
        g.put(bs.inputs['Emission Color'], col)
        g.put(bs.inputs['Emission Strength'], g.mul(emi, 2.5))
    em = g.n('Emission')
    out = g.n('OutputMaterial')
    img = g.n('TexImage')
    g.t.links.new(bs.outputs[0], out.inputs[0])
    g.m['nodes'] = 1
    MATS[name] = g.m
    g.m['_c'] = cv.name
    g.m['_r'] = comb.name
    g.m['_b'] = bs.name
    g.m['_e'] = em.name
    g.m['_o'] = out.name
    g.m['_i'] = img.name
    return g.m


def cloth(name, col, col2=None, weave=260, folds=1.0, rgh=0.86, wear=0.25, stain=0.35, stripe=None, trim=None, h=0.0016):
    """Woven cloth: over-and-under threads, folds you can see, a little dirt."""
    def b(g, P, W):
        wx = g.wave(P, weave / 6.28, 0.6, dir='X')
        wy = g.wave(P, weave / 6.28, 0.6, dir='Y')
        chk = g.m2('MAXIMUM', g.mul(wx, g.rng(g.wave(P, weave / 12.56, 0, dir='Y'), 0, 1, 0.35, 1)), g.mul(wy, 0.8))
        big = g.noise(W, 7, 5, 0.6, 0.8)
        fine = g.noise(W, 42, 4, 0.6)
        c = g.mix(g.rng(big, 0.35, 0.68), col, col2 or g.mix(0.32, col, [0, 0, 0, 1]))
        c = g.mix(g.mul(g.rng(fine, 0.5, 0.75), stain), c, g.mix(0.6, c, [0.006, 0.005, 0.004, 1]))
        c = g.mix(g.mul(chk, 0.55), c, g.lift(c, 1.5, 0.004))
        if stripe:
            s = g.wave(P, stripe[1], 0.1, dir=stripe[2] if len(stripe) > 2 else 'Y')
            c = g.mix(g.rng(s, stripe[3] if len(stripe) > 3 else 0.72, (stripe[3] if len(stripe) > 3 else 0.72) + 0.05), c, stripe[0])
        fold = g.noise(g.map(W, (9, 9, 2.6)), 1, 3, 0.5, 1.4)
        ht = g.plus(g.mul(chk, 0.35), g.plus(g.mul(fold, 5.5 * folds), g.mul(fine, 0.5)))
        return dict(col=c, rgh=g.rng(fine, 0.3, 0.7, rgh - 0.06, min(1, rgh + 0.08)), h=ht, hs=h)
    return surface(name, b, wear=wear, bev=0.01)


def leather(name, col, rgh=0.5, wear=0.75, crease=1.0, wearcol=None, h=0.0022):
    """Oiled hide: pebbled grain, long creases, rubbed pale at the edges."""
    def b(g, P, W):
        gr = g.vor(W, 95, 'SMOOTH_F1', sm=0.4)
        cr = g.noise(g.map(W, (6, 6, 9)), 1.3, 6, 0.62, 2.2)
        cl = g.m2('ABSOLUTE', g.minus(cr, 0.5))
        line = g.rng(cl, 0, 0.045, 1, 0)
        big = g.noise(W, 5, 4)
        c = g.mix(g.rng(big, 0.3, 0.7), g.mix(0.4, col, [0, 0, 0, 1]), g.mix(0.1, col, [1, 0.8, 0.6, 1]))
        c = g.mix(g.mul(line, 0.4), c, g.mix(0.7, c, [0, 0, 0, 1]))
        return dict(col=c, rgh=g.rng(gr, 0, 0.7, rgh - 0.1, rgh + 0.2), h=g.plus(g.mul(gr, 0.55), g.mul(line, -0.9 * crease)), hs=h)
    return surface(name, b, wear=wear, wearcol=wearcol or None)


def metal(name, col='#c9ccd2', rgh=0.32, wear=0.9, grime=0.6, dent=1.0, wearcol='#f4f1e8', brushed=1.0, engrave=None):
    """Worked metal: hammer marks, brushing, dirt left in the corners, bright edges."""
    def b(g, P, W):
        br = g.noise(g.map(P, (320, 14, 1)), 1, 3, 0.6)
        ham = g.vor(W, 26, 'SMOOTH_F1', sm=0.6)
        gm = g.noise(W, 11, 6, 0.65, 0.6)
        c = g.mix(g.mul(g.rng(gm, 0.45, 0.75), grime * 0.75), col, g.mix(0.78, col, [0.03, 0.022, 0.015, 1]))
        c = g.mix(g.mul(br, 0.35 * brushed), c, g.lift(c, 1.35, 0.01))
        ht = g.plus(g.mul(ham, 0.7 * dent), g.mul(br, 0.1 * brushed))
        rg = g.plus(rgh, g.plus(g.mul(g.rng(gm, 0.42, 0.75), 0.3 * grime), g.mul(g.minus(br, 0.5), 0.12)))
        if engrave:
            e = engrave(g, P, W)
            ht = g.minus(ht, g.mul(e, 1.6))
            c = g.mix(g.mul(e, 0.75), c, g.mix(0.8, c, [0, 0, 0, 1]))
        return dict(col=c, rgh=rg, met=1.0, h=ht, hs=0.003)
    return surface(name, b, wear=wear, wearcol=wearcol, ao=0.5)


def gold(name='gold', col='#d9a441', **k):
    return metal(name, col, rgh=k.pop('rgh', 0.27), wearcol=k.pop('wearcol', '#ffe7a8'), **k)


def wood(name, col='#6b4528', col2='#3a2414', rgh=0.62, scale=1.0, wear=0.7, wearcol='#b98a58'):
    """Wood with its grain along v."""
    def b(g, P, W):
        q = g.map(P, (34 * scale, 2.6 * scale, 1))
        n = g.noise(q, 1, 5, 0.6, 1.2)
        r = g.wave(g.map(P, (1, 0.12, 1)), 26 * scale, 5.5, dir='X', ds=1.6, det=3)
        f = g.noise(g.map(P, (220 * scale, 9 * scale, 1)), 1, 2)
        t = g.plus(g.mul(n, 0.6), g.mul(r, 0.4))
        c = g.mix(g.rng(t, 0.3, 0.72), col2, col)
        c = g.mix(g.mul(g.rng(f, 0.55, 0.75), 0.45), c, col2)
        return dict(col=c, rgh=g.rng(f, 0.2, 0.8, rgh - 0.08, rgh + 0.12), h=g.minus(g.mul(t, 0.8), g.mul(g.rng(f, 0.55, 0.8), 0.5)), hs=0.0022)
    return surface(name, b, wear=wear, wearcol=wearcol)


def hair(name, root, tip, rgh=0.42, strands=300, wear=0.0, long=5, sheen=0.35):
    """Hair in locks: strands along v, dark at the root, light where it catches."""
    def b(g, P, W):
        s = g.noise(g.map(P, (strands, long, 1)), 1, 3, 0.6, 0.15)
        s2 = g.noise(g.map(P, (strands * 0.22, long * 0.6, 1)), 1, 3, 0.55, 0.3)
        t = g.plus(g.mul(s, 0.55), g.mul(s2, 0.55))
        c = g.mix(g.rng(t, 0.36, 0.72), root, tip)
        geo = g.n('NewGeometry')
        nz = g.n('SeparateXYZ', _0=geo.outputs['Normal']).outputs[2]
        band = g.m2('MULTIPLY', g.rng(nz, 0.15, 0.6), g.rng(nz, 0.95, 0.65))
        c = g.mix(g.mul(g.mul(band, sheen), g.rng(s, 0.4, 0.62)), c, g.lift(tip, 2.4, 0.03))
        return dict(col=c, rgh=g.rng(s, 0.3, 0.7, rgh - 0.1, rgh + 0.18), h=g.plus(g.mul(s, 0.8), g.mul(s2, 1.4)), hs=0.0035)
    return surface(name, b, wear=wear, ao=0.7, top=0.22)


def fur(name, dark, light, rgh=0.9, scale=1.0):
    def b(g, P, W):
        s = g.noise(g.map(P, (190 * scale, 24 * scale, 1)), 1, 3, 0.65, 0.5)
        cl = g.noise(W, 17 * scale, 3, 0.6, 1.0)
        t = g.plus(g.mul(s, 0.55), g.mul(cl, 0.55))
        return dict(col=g.ramp(t, [(0.32, dark), (0.58, g_mid(dark, light)), (0.76, light)]), rgh=rgh, h=g.plus(s, g.mul(cl, 1.6)), hs=0.006)
    return surface(name, b, ao=0.7, top=0.2)


def g_mid(a, b):
    a, b = srgb(a), srgb(b)
    return [(x + y) / 2 for x, y in zip(a, b)]


def skin(name='skin', col='#eeb98d', blush='#d9795a', rgh=0.52, spots=0, spotcol='#8a5a3c', stubble=None, paint=None):
    """Vinyl-smooth skin with colour under it."""
    def b(g, P, W):
        n = g.noise(W, 6, 3)
        f = g.noise(W, 160, 2)
        c = g.mix(g.mul(g.rng(n, 0.35, 0.7), 0.35), col, g.mix(0.5, col, blush))
        xyz = g.n('SeparateXYZ', _0=W).outputs
        # cheeks: two soft pools on the front of the face
        ax = g.m2('ABSOLUTE', xyz[0])
        d = g.plus(g.m2('POWER', g.mul(g.minus(ax, 0.205), 1 / 0.085), 2), g.m2('POWER', g.mul(g.minus(xyz[2], 1.235), 1 / 0.055), 2))
        fr = g.rng(xyz[1], -0.18, -0.28)
        c = g.mix(g.mul(g.mul(g.rng(d, 1.6, 0.0), fr), 0.42), c, blush)
        if spots:
            v = g.vor(W, 46)
            c = g.mix(g.mul(g.mul(g.rng(v, 0.17, 0.1), g.rng(g.noise(W, 9), 0.5, 0.56)), spots), c, spotcol)
        if stubble:
            st = g.mul(g.rng(g.vor(W, 210), 0.32, 0.18), g.mul(g.rng(xyz[2], 1.26, 1.12), g.rng(xyz[1], 0.02, -0.12)))
            c = g.mix(g.mul(st, 0.6), c, stubble)
        if paint:  # greasepaint dragged under the eyes with two fingers
            nn = g.noise(W, 34, 4, 0.7)
            for zz, hh in ((1.222, 0.013), (1.185, 0.011)):
                dz = g.m2('ABSOLUTE', g.minus(g.plus(xyz[2], g.mul(g.minus(nn, 0.5), 0.022)), g.plus(zz, g.mul(ax, 0.08))))
                m = g.mul(g.mul(g.rng(dz, hh, hh * 0.6), fr), g.mul(g.rng(ax, 0.06, 0.09), g.rng(ax, 0.29, 0.24)))
                c = g.mix(g.mul(m, 0.92), c, paint)
        return dict(col=c, rgh=g.rng(f, 0.3, 0.7, rgh - 0.05, rgh + 0.05), h=g.mul(f, 0.3), hs=0.001)
    return surface(name, b, ao=0.45, top=0.1, grad=False)


def plain(name, col, rgh=0.5, met=0.0, emi=0.0, wear=0.0, ao=0.5, bump=0.3, scale=30, wearcol=None, top=0.12):
    def b(g, P, W):
        n = g.noise(W, scale, 4)
        c = g.mix(g.mul(g.rng(n, 0.4, 0.7), 0.25), col, g.mix(0.4, col, [0, 0, 0, 1]))
        return dict(col=c if not emi else srgb(col), rgh=g.rng(n, 0.3, 0.7, max(0.02, rgh - 0.05), rgh + 0.05), met=met, emi=emi, h=g.mul(n, bump), hs=0.002)
    return surface(name, b, wear=wear, ao=ao, wearcol=wearcol, grad=not emi, top=0 if emi else top)


def stone(name, col='#7c7469', dark='#3b352e', moss=None, rgh=0.86, scale=1.0, crack=1.0, glow=None, wear=0.6, wearcol=None, **kw):
    """Cut or wild stone: layers, pits, cracks, moss on top."""
    def b(g, P, W):
        a = g.noise(W, 4 * scale, 8, 0.62, 0.3)
        f = g.noise(W, 26 * scale, 6, 0.7)
        q = g.n('VectorMath', operation='ADD')
        g.put(q.inputs[0], W)
        dq = g.n('VectorMath', operation='SCALE')
        g.put(dq.inputs[0], g.noise(W, 5 * scale, 4, out=1))
        dq.inputs['Scale'].default_value = 0.22 / scale
        g.put(q.inputs[1], dq.outputs[0])
        v = g.vor(q.outputs[0], 3.4 * scale, 'DISTANCE_TO_EDGE')
        line = g.rng(v, 0.0, 0.028, 1, 0)
        c = g.mix(g.rng(g.plus(g.mul(a, 0.7), g.mul(f, 0.3)), 0.34, 0.66), dark, col)
        c = g.mix(g.mul(line, 0.8 * crack), c, g.mix(0.75, dark, [0, 0, 0, 1]))
        ht = g.minus(g.plus(g.mul(a, 2.2), g.mul(f, 0.8)), g.mul(line, 1.5 * crack))
        rg = rgh
        emi = 0.0
        if moss:
            geo = g.n('NewGeometry')
            nz = g.n('SeparateXYZ', _0=geo.outputs['Normal']).outputs[2]
            k = g.m2('MULTIPLY', g.rng(g.plus(nz, g.mul(g.minus(a, 0.5), 2.2)), moss[1], moss[1] + 0.25), 1, cl=True)
            mc = g.mix(g.rng(g.noise(W, 60, 3), 0.35, 0.65), g.mix(0.6, moss[0], [0, 0, 0, 1]), moss[0])
            c = g.mix(k, c, mc)
            ht = g.plus(ht, g.mul(k, g.plus(0.8, g.mul(g.noise(W, 90, 2), 1.4))))
        if glow:
            emi = g.mul(line, g.rng(g.noise(W, 3), 0.45, 0.6))
            c = g.mix(emi, c, glow)
        return dict(col=c, rgh=rg, h=ht, hs=0.012 / scale ** 0.5, emi=emi)
    return surface(name, b, wear=wear, wearcol=wearcol, **{**dict(bev=0.03, ao=0.75, aod=0.35), **kw})


# ---------------------------------------------------------------- the body every hero starts from
HEAD_C = Vector((0, 0, 1.36))
HEAD_R = (0.405, 0.385, 0.385)
SHOULDER = Vector((0.205, 0.0, 0.885))
ARM_A = math.radians(45)
UP_ARM = 0.165
LO_ARM = 0.165
HIP = Vector((0.105, 0.0, 0.47))
KNEE = 0.25
ANKLE = 0.08

BONES = [
    ('root', None, (0, 0, 0)),
    ('hips', 'root', (0, 0, 0.50)),
    ('spine', 'hips', (0, 0, 0.60)),
    ('chest', 'spine', (0, 0, 0.76)),
    ('head', 'chest', (0, 0, 0.99)),
    ('eyeL', 'head', (0.128, -0.36, 1.31)),
    ('eyeR', 'head', (-0.128, -0.36, 1.31)),
]


def arm_point(s, down, out=0, fwd=0):
    """A point on the A-posed arm: how far down it, how far out, how far forward."""
    v = Matrix.Rotation(-ARM_A, 4, 'Y') @ Vector((out, -fwd, -down))
    v = v + SHOULDER
    return Vector((v.x * s, v.y, v.z))


for s, L in ((1, 'L'), (-1, 'R')):
    BONES += [
        ('arm' + L, 'chest', tuple(arm_point(s, 0))),
        ('fore' + L, 'arm' + L, tuple(arm_point(s, UP_ARM))),
        ('hand' + L, 'fore' + L, tuple(arm_point(s, UP_ARM + LO_ARM))),
        ('leg' + L, 'hips', (HIP.x * s, 0, HIP.z)),
        ('shin' + L, 'leg' + L, (HIP.x * s, 0, KNEE)),
        ('foot' + L, 'shin' + L, (HIP.x * s, 0, ANKLE)),
    ]
BASE_BONES = list(BONES)


def armM(s):
    """Local arm space (hanging down from the shoulder, +X out, -Y forward) to the A-pose."""
    M = Matrix.Translation(SHOULDER) @ Matrix.Rotation(-ARM_A, 4, 'Y')
    return side_mat(s) @ M


def hand_m(s):
    return armM(s) @ Matrix.Translation((0, 0, -(UP_ARM + LO_ARM + 0.045)))


def arm_w(L, soft=0.05):
    """Blends round the elbow and wrist, by how far down the arm (local, before the pose)."""
    def f(v, i):
        d = -v.z
        k = smooth((d - UP_ARM) / soft / 2 + 0.5)
        h = smooth((d - UP_ARM - LO_ARM) / 0.03 / 2 + 0.5)
        return [('arm' + L, 1 - k), ('fore' + L, k * (1 - h)), ('hand' + L, k * h)]
    return f


def leg_w(L):
    def f(v, i):
        k = smooth((KNEE - v.z) / 0.09 + 0.5)
        h = smooth((ANKLE + 0.02 - v.z) / 0.04 + 0.5)
        t = smooth((v.z - 0.44) / 0.1)
        return [('hips', t), ('leg' + L, (1 - t) * (1 - k)), ('shin' + L, (1 - t) * k * (1 - h)), ('foot' + L, (1 - t) * k * h)]
    return f


def torso_w(v, i=0):
    a = smooth((v.z - 0.56) / 0.1)
    b = smooth((v.z - 0.70) / 0.12)
    return [('hips', 1 - a), ('spine', a * (1 - b)), ('chest', a * b)]


def head(mat, r=HEAD_R, n=32, m=20):
    def f(d):
        # a little jaw, a flatter back
        j = 1 - 0.05 * smooth((-d.z - 0.25) / 0.7) - 0.02 * smooth((d.y - 0.4) / 0.6)
        return j
    return ball(HEAD_C, r, mat, n=n, m=m, bone='head', fn=f, name='head')


def eyes(col='#0b0a0c', size=(0.040, 0.066), x=0.128, z=1.31, tilt=0.0, glow=None, y=None):
    """Tall ink eyes, wet, each with one light in it; they blink on their own bones."""
    m = plain('eye', col, rgh=0.07, ao=0, bump=0, top=0) if not glow else plain('eyeglow', glow, rgh=0.3, ao=0, bump=0, emi=1.0, top=0)
    hl = plain('eyelight', '#ffffff', rgh=0.3, emi=0.55, ao=0, bump=0, top=0)
    for s, L in ((1, 'L'), (-1, 'R')):
        # where the head's skin is at this place
        dx, dz = x / HEAD_R[0], (z - HEAD_C.z) / HEAD_R[2]
        yy = -HEAD_R[1] * math.sqrt(max(0.05, 1 - dx * dx - dz * dz)) if y is None else y
        R = Matrix.Translation((x * s, yy + 0.008, z)) @ Matrix.Rotation(math.asin(clamp(dx, -1, 1)) * s * 0.85, 4, 'Z') @ Matrix.Rotation(-dz * 0.6, 4, 'X') @ Matrix.Rotation(tilt * s, 4, 'Y')
        ball((0, 0, 0), (size[0], 0.02, size[1]), m, n=16, m=10, bone='eye' + L, M=R, name='eye')
        if not glow:
            ball((-0.011 , -0.0165, 0.026), (0.0125, 0.0065, 0.0165), hl, n=10, m=6, bone='eye' + L, M=R, name='hl')


def torso(mat, w=0.185, d=0.145, waist=0.86, z0=0.44, z1=0.97, bone=torso_w, puff=1.0, n=20, **k):
    rings = []
    for t, kx, ky in ((0, 0.8, 0.86), (0.05, 0.96, 1.0), (0.2, 1.0, 1.04), (0.38, waist, waist * 1.02), (0.58, 1.0, 1.0), (0.76, 1.1, 1.02), (0.88, 0.98, 0.92), (0.95, 0.66, 0.7), (1.0, 0.46, 0.52)):
        rings.append(dict(p=(0, -0.004 * math.sin(t * PI), lerp(z0, z1, t)), r=(w * kx * puff, d * ky * puff), pow=2.3))
    return loft(rings, mat, n=n, bone=bone, sub=k.pop('sub', 0), name='torso', **k)


def arm(s, mat, r=(0.066, 0.056, 0.05), end=None, n=12, sleeve=None, puff=None, **k):
    L = 'L' if s > 0 else 'R'
    ln = end or (UP_ARM + LO_ARM)
    rr = []
    for i in range(10):
        t = i / 9
        d = t * ln
        q = lerp(r[0], r[1], min(1, t * 2)) if t < 0.5 else lerp(r[1], r[2], (t - 0.5) * 2)
        if puff:
            q *= puff(t)
        rr.append(dict(p=(0, 0, 0.012 - d), r=(q, q * 1.02)))
    rr[0]['p'] = (0, 0, 0.0)
    rr = [dict(p=(0, 0, r[0] * 0.78), r=r[0] * 0.24), dict(p=(0, 0, r[0] * 0.62), r=r[0] * 0.62), dict(p=(0, 0, r[0] * 0.33), r=r[0] * 0.9)] + rr
    return loft(rr, mat, n=n, bone=arm_w(L), M=armM(s), flip=s < 0, name='arm', **k)


def fist(s, mat, size=1.0, open_=False, **k):
    """A mitten of a hand with its fingers rolled round a grip that runs front to back."""
    L = 'L' if s > 0 else 'R'
    M = hand_m(s)
    z = size
    ball((0, 0, 0), (0.052 * z, 0.066 * z, 0.066 * z), mat, n=14, m=10, bone='hand' + L, M=M, flip=s < 0, name='palm', **k)
    if open_:
        for j, y in enumerate((-0.042, -0.014, 0.014, 0.042)):
            tube([(0.0, y * z, -0.03 * z), (-0.008 * z, y * 1.15 * z, -0.085 * z), (-0.026 * z, y * 1.2 * z, -0.125 * z)], lambda t: 0.0185 * z * (1 - 0.3 * t), mat, n=8, steps=6, bone='hand' + L, M=M, flip=s < 0, **k)
    else:
        for j, y in enumerate((-0.045, -0.015, 0.015, 0.045)):
            tube([(0.026 * z, y * z, -0.044 * z), (-0.004 * z, y * z, -0.078 * z), (-0.044 * z, y * z, -0.052 * z), (-0.05 * z, y * z, -0.012 * z)], lambda t: 0.0185 * z, mat, n=8, steps=7, bone='hand' + L, M=M, flip=s < 0, **k)
    tube([(0.012 * z, -0.052 * z, 0.02 * z), (-0.028 * z, -0.075 * z, -0.01 * z), (-0.05 * z, -0.058 * z, -0.04 * z)], lambda t: 0.0205 * z * (1 - 0.15 * t), mat, n=8, steps=6, bone='hand' + L, M=M, flip=s < 0, **k)


def leg(s, mat, r=(0.098, 0.078, 0.066), z1=0.075, n=12, puff=None, top=0.5, **k):
    L = 'L' if s > 0 else 'R'
    rr = []
    for i in range(10):
        t = i / 9
        q = lerp(r[0], r[1], min(1, t * 2)) if t < 0.5 else lerp(r[1], r[2], (t - 0.5) * 2)
        if puff:
            q *= puff(t)
        rr.append(dict(p=(lerp(0.088, HIP.x, min(1, t * 1.5)) * s, 0, lerp(top, z1, t)), r=(q, q * 1.04)))
    return loft(rr, mat, n=n, bone=leg_w(L), name='leg', **k)


def boot(s, mat, sole, h=0.2, w=0.078, lg=0.135, lace=None, cuff=None, toe=1.0, **k):
    """A stubby, sturdy boot."""
    L = 'L' if s > 0 else 'R'
    x = HIP.x * s
    f = 'foot' + L
    b = lambda v, i: (lambda q: [('foot' + L, 1 - q), ('shin' + L, q)])(smooth((v.z - 0.09) / 0.05))
    # the shaft and the foot melt together through rings that tip forward
    rings = [
        dict(p=(x, -0.045, 0.020), r=(w * 0.98, lg * 0.98), pow=2.5),
        dict(p=(x, -0.045, 0.048), r=(w * 1.04, lg * 1.02), pow=2.5),
        dict(p=(x, -0.038, 0.082), r=(w * 1.0, lg * 0.9), pow=2.4),
        dict(p=(x, -0.018, 0.112), r=(w * 0.94, lg * 0.72), pow=2.2),
        dict(p=(x, 0.0, 0.14), r=(w * 0.92, w * 1.04)),
        dict(p=(x, 0.003, lerp(0.14, h, 0.55)), r=(w * 0.95, w * 1.02)),
        dict(p=(x, 0.004, h), r=(w * 1.04, w * 1.1)),
        dict(p=(x, 0.004, h + 0.004), r=(w * 0.9, w * 0.96)),
    ]
    o = loft(rings, mat, n=16, bone=b, name='boot', **k)
    pts = []
    for i in range(20):
        a = TAU * i / 20
        ca, sa = math.cos(a), math.sin(a)
        pts.append((x + math.copysign(abs(ca) ** 0.8, ca) * w * 1.12, -0.047 + math.copysign(abs(sa) ** 0.8, sa) * lg * 1.08))
    V = [(p[0], p[1], 0.0) for p in pts] + [(p[0], p[1], 0.03) for p in pts]
    F = [tuple(reversed(range(20))), tuple(range(20, 40))] + [(i, (i + 1) % 20, 20 + (i + 1) % 20, 20 + i) for i in range(20)]
    part(V, F, sole, f, bevel=0.006, angle=40, name='sole')
    if lace:
        for j in range(3):
            z = 0.095 + j * 0.028
            y = -0.115 + j * 0.032
            for q in (1, -1):
                tube([(x - 0.034 * q, y + 0.002, z), (x, y - 0.012, z + 0.013), (x + 0.034 * q, y + 0.012, z + 0.026)], 0.0062, lace, n=6, steps=5, bone=b if False else ('shin' + L if j else f))
    if cuff:
        band((x, 0.004, h - 0.008), (w * 1.1, w * 1.15), 0.034, 0.012, cuff, bone='shin' + L)
    return o


def band(c, r, height, th, mat, bone='hips', n=20, pw=2, tilt=None, **k):
    """A ring of leather or metal lying round something."""
    h = height / 2
    pr = [(0, -h), (th, -h), (th, h), (0, h)]
    V, F, UV = [], [], []
    R = tilt.to_3x3() if tilt is not None else Matrix.Identity(3)
    for j in range(n):
        a = TAU * j / n
        ca, sa = math.cos(a), math.sin(a)
        if pw != 2:
            e = 2 / pw
            ca = math.copysign(abs(ca) ** e, ca)
            sa = math.copysign(abs(sa) ** e, sa)
        for q, z in pr:
            V.append(Vector(c) + R @ Vector((ca * (r[0] + q), sa * (r[1] + q), z)))
    ln = TAU * (r[0] + r[1]) / 2 / n
    for j in range(n):
        a, b = j * 4, ((j + 1) % n) * 4
        for i in range(4):
            F.append((a + i, b + i, b + (i + 1) % 4, a + (i + 1) % 4))
            v0, v1 = [(0, 0.2), (0, 1), (0, 0.2), (0, 1)][i]
            UV += [(v0 * height, j * ln), (v0 * height, (j + 1) * ln), (v1 * height, (j + 1) * ln), (v1 * height, j * ln)]
    return part(V, F, mat, bone, par=UV, bevel=min(th, h) * 0.35, seg=1, angle=42, name='band', **k)


def neck(mat, r=0.075):
    return loft([dict(p=(0, 0.005, 0.93), r=r * 1.05), dict(p=(0, 0.005, 1.0), r=r), dict(p=(0, 0.005, 1.04), r=r)], mat, n=14, bone=lambda v, i: [('chest', 0.5), ('head', 0.5)], cap=(0, 0))


def lock(pts, w, th, mat, bone='head', n=8, steps=9, up=(0, 1, 0), tip=0.08, shape=None, **k):
    """A lump of hair: flat, thick in the middle, drawn out to a point."""
    f = shape or (lambda t: math.sin(min(1, t * 1.6 + 0.35) * PI / 2) * (1 - smooth((t - 0.45) / 0.55) * (1 - tip)))
    return tube(pts, lambda t: (w * f(t), th * (0.35 + 0.65 * f(t))), mat, n=n, steps=steps, up=up, bone=bone, **k)


def cap(mat, c=HEAD_C, r=HEAD_R, grow=1.06, edge=None, nu=36, nv=14, bone='head', th=0.02, fn=None, **k):
    """A shell over the skull: hair, a hood, a cap. edge(a) = how far down it comes (0 at the crown, 1 at the chin) by angle (0 left, 90 back, 180 right, 270 front)."""
    def f(u, v):
        a = u * TAU
        e = edge(a) if edge else 0.5
        th_ = v * e * PI
        d = Vector((math.sin(th_) * math.cos(a), math.sin(th_) * math.sin(a), math.cos(th_)))
        s = grow * (fn(d, u, v) if fn else 1)
        return c + Vector((d.x * r[0] * s, d.y * r[1] * s, d.z * r[2] * s))
    return sheet(f, nu, nv, mat, bone=bone, su=TAU * 0.4, sv=0.7, solid=th, offset=1, flip=True, weld=1e-5, **k)


# ---------------------------------------------------------------- finishing: join, unwrap, bake, write
def bone_table(extra):
    return BASE_BONES + list(extra)


def join(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1:
        bpy.ops.object.join()
    return bpy.context.view_layer.objects.active


def bake(ob, size, name, samples=(10, 6, 4), rma=None, margin=6, quality=(88, 90, 86)):
    """Colour, normal and (glow, roughness, metal) of one joined object into three pictures."""
    sc = bpy.context.scene
    mats = [m for m in ob.data.materials if m]
    paths = {}
    from PIL import Image
    d = f'{OUT}/{os.path.dirname(name)}' if '/' in name else OUT
    os.makedirs(d, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    for k, key in enumerate(('c', 'n', 'r')):
        img = bpy.data.images.new(f'{name}_{key}', size, size, alpha=False, float_buffer=False)
        img.colorspace_settings.name = 'sRGB' if key == 'c' else 'Non-Color'
        for m in mats:
            t = m.node_tree
            i = t.nodes[m['_i']]
            i.image = img
            t.nodes.active = i
            out = t.nodes[m['_o']]
            if key == 'n':
                t.links.new(t.nodes[m['_b']].outputs[0], out.inputs[0])
            else:
                e = t.nodes[m['_e']]
                t.links.new(t.nodes[m['_c' if key == 'c' else '_r']].outputs[0], e.inputs[0])
                t.links.new(e.outputs[0], out.inputs[0])
        sc.cycles.samples = samples[k]
        sc.render.bake.margin = margin
        sc.render.bake.use_clear = True
        bpy.ops.object.bake(type='NORMAL' if key == 'n' else 'EMIT')
        a = np.empty(size * size * 4, dtype=np.float32)
        img.pixels.foreach_get(a)
        a = a.reshape(size, size, 4)[::-1, :, :3]
        im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))
        if key == 'r' and size > 512:
            im = im.resize((size // 2, size // 2), Image.LANCZOS)
        im.save(f'{OUT}/{name}_{key}.webp', quality=quality[k], method=6)
        # half size for phones
        im.resize((max(256, im.size[0] // 2), max(256, im.size[1] // 2)), Image.LANCZOS).save(f'{OUT}/{name}_{key}_m.webp', quality=quality[k] - 4, method=6)
        bpy.data.images.remove(img)
    for m in mats:
        t = m.node_tree
        t.links.new(t.nodes[m['_b']].outputs[0], t.nodes[m['_o']].inputs[0])


def unwrap(ob, margin=0.004, angle=62, weights=None):
    """One tidy sheet: every part cut into flat islands. Parts can ask for more room with ob['scale'] before joining."""
    me = ob.data
    uv = me.uv_layers.new(name='bake')
    me.uv_layers.active = uv
    uv.active_render = True
    bpy.ops.object.select_all(action='DESELECT')
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(angle), island_margin=margin, area_weight=0.3, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(margin=margin, rotate=True)
    bpy.ops.object.mode_set(mode='OBJECT')


def gather(ob, bones=None, grps=None):
    """Triangles with everything the browser needs, corners that agree shared."""
    me = ob.data
    me.calc_loop_triangles()
    nt = len(me.loop_triangles)
    tl = np.empty(nt * 3, dtype=np.int32)
    me.loop_triangles.foreach_get('loops', tl)
    lv = np.empty(len(me.loops), dtype=np.int32)
    me.loops.foreach_get('vertex_index', lv)
    co = np.empty(len(me.vertices) * 3, dtype=np.float32)
    me.vertices.foreach_get('co', co)
    co = co.reshape(-1, 3)
    cn = np.empty(len(me.loops) * 3, dtype=np.float32)
    me.corner_normals.foreach_get('vector', cn)
    cn = cn.reshape(-1, 3)
    uvl = me.uv_layers['bake'] if 'bake' in me.uv_layers else me.uv_layers[0]
    uv = np.empty(len(me.loops) * 2, dtype=np.float32)
    uvl.data.foreach_get('uv', uv)
    uv = uv.reshape(-1, 2)
    nv = len(me.vertices)
    names = {g.index: g.name for g in ob.vertex_groups}
    idx = {b[0]: i for i, b in enumerate(bones)} if bones else {}
    J = np.zeros((nv, 4), dtype=np.uint8)
    Wt = np.zeros((nv, 4), dtype=np.float32)
    tm = np.zeros(nv, dtype=np.float32)
    for v in me.vertices:
        l = []
        for g in v.groups:
            nm = names[g.group]
            if nm == '__team':
                tm[v.index] = g.weight
            elif nm in idx:
                l.append((g.weight, idx[nm]))
            elif bones:
                raise Exception('no bone ' + nm)
        l.sort(reverse=True)
        l = l[:4]
        t = sum(q[0] for q in l) or 1
        for k, (w, b) in enumerate(l):
            J[v.index, k] = b
            Wt[v.index, k] = w / t
    P = co[lv]
    # to the game's axes
    P = np.stack([P[:, 0], P[:, 2], -P[:, 1]], 1)
    Nn = np.stack([cn[:, 0], cn[:, 2], -cn[:, 1]], 1)
    grp = None
    if grps is not None:
        a = me.attributes['grp']
        fg = np.empty(len(me.polygons), dtype=np.int32)
        a.data.foreach_get('value', fg)
        tp = np.empty(nt, dtype=np.int32)
        me.loop_triangles.foreach_get('polygon_index', tp)
        grp = fg[tp]
    key = np.concatenate([np.round(P * 20000), np.round(Nn * 90), np.round(uv * 8192), lv[:, None] if bones else np.zeros((len(P), 1))], 1).astype(np.int64)[tl]
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    inv = inv.reshape(-1)
    src = tl[first]
    # keep the order triangles use them in: kinder to the vertex cache
    order = np.full(len(first), -1, dtype=np.int64)
    seq = []
    for i in inv:
        if order[i] < 0:
            order[i] = len(seq)
            seq.append(i)
    seq = np.array(seq)
    I = order[inv].reshape(-1, 3)
    src = src[seq]
    return dict(P=P[src], N=Nn[src], UV=uv[src], J=J[lv[src]], W=Wt[lv[src]], T=tm[lv[src]], I=I, G=grp, src=src)


def write(path, chunks, meta):
    """{json}\\n then raw arrays. Each array: name, type, items, offset."""
    blob = b''
    meta = dict(meta)
    meta['arrays'] = {}
    for k, a in chunks.items():
        while len(blob) % 4:
            blob += b'\0'
        meta['arrays'][k] = [str(a.dtype), int(a.shape[1]) if a.ndim > 1 else 1, len(blob), int(a.shape[0])]
        blob += a.tobytes()
    js = json.dumps(meta, separators=(',', ':')).encode()
    while (len(js) + 4) % 4:
        js += b' '
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'wb').write(struct.pack('<I', len(js)) + js + blob)


def pack_mesh(q, skinned=True):
    lo, hi = q['P'].min(0), q['P'].max(0)
    sc = float(np.abs(q['P']).max()) * 1.0001
    uv = np.clip(q['UV'], 0, 1)
    uv = np.stack([uv[:, 0], 1 - uv[:, 1]], 1)  # pictures are read from the top
    c = dict(pos=np.round(q['P'] / sc * 32767).astype(np.int16))
    c['pos'] = np.concatenate([c['pos'], np.round(q['T'] * 32767).astype(np.int16)[:, None]], 1)
    n = q['N'] / np.maximum(1e-6, np.linalg.norm(q['N'], axis=1, keepdims=True))
    c['nor'] = np.concatenate([np.round(n * 127).astype(np.int8), np.zeros((len(n), 1), np.int8)], 1)
    c['uv'] = np.round(uv * 65535).astype(np.uint16)
    if skinned:
        w = np.round(q['W'] * 255).astype(np.int32)
        w[:, 0] += 255 - w.sum(1)
        c['ji'] = q['J']
        c['jw'] = w.astype(np.uint8)
    idx = q['I']
    parts = []
    if q['G'] is not None:
        o = np.argsort(q['G'], kind='stable')
        idx = idx[o]
        g = q['G'][o]
        for v in np.unique(g):
            w = np.where(g == v)[0]
            parts.append([int(v), int(w[0]) * 3, len(w) * 3])
    c['idx'] = idx.reshape(-1).astype(np.uint16 if len(q['P']) < 65536 else np.uint32)
    return c, dict(scale=sc, lo=lo.tolist(), hi=hi.tolist(), parts=parts, tris=len(idx), verts=len(q['P']))


def thin(ob, tris):
    """Fewer triangles, the same picture on them."""
    me = ob.data
    me.calc_loop_triangles()
    n = len(me.loop_triangles)
    if n <= tris * 1.05:
        return
    m = ob.modifiers.new('d', 'DECIMATE')
    m.ratio = tris / n
    m.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg)
    ob.modifiers.clear()
    ob.data = me2
    me2.set_sharp_from_angle(angle=math.radians(50))
    soften(me2)


LEAFTONES = ['#3f7a2a', '#356b30', '#4f8a2c', '#2c6148', '#6b9a34']
HI = []    # the fine sculpts behind thinned stones: their detail is painted onto the thin ones


def soften(me):
    """No hard edges inside a sculpted stone: its edges are in the painted normals."""
    a = me.attributes.get('hewn')
    if not a or not HI:
        return
    f = np.zeros(len(me.polygons), dtype=np.int32); a.data.foreach_get('value', f)
    le = np.zeros(len(me.loops), dtype=np.int32); me.loops.foreach_get('edge_index', le)
    st = np.zeros(len(me.polygons), dtype=np.int32); me.polygons.foreach_get('loop_total', st)
    hit = np.zeros(len(me.edges), dtype=np.int32); np.add.at(hit, le, np.repeat(f, st))
    sh = np.zeros(len(me.edges), dtype=bool); me.edges.foreach_get('use_edge_sharp', sh); sh[hit > 0] = False; me.edges.foreach_set('use_edge_sharp', sh); me.update()


LEAFS, STRIP = 32, 0.030    # leaves share a strip of painted leaves along the top of the sheet


def cell(i, u, v):
    """Place in the i-th painted leaf: u -1..1 across, v 0..1 from stalk to tip."""
    return ((i % LEAFS + 0.5 + u * 0.40) / LEAFS, 1 - STRIP + STRIP * (0.08 + 0.84 * v))


def unwrap_hewn(ob, margin=0.0035):
    """Sculpted stones in a few big, calm pieces, everything else as before, leaves onto the shared strip."""
    me = ob.data; nf = len(me.polygons); hw = np.zeros(nf, np.int32); me.attributes['hewn'].data.foreach_get('value', hw); lf = np.zeros(nf, np.int32); me.attributes['leafy'].data.foreach_get('value', lf)
    N_ = np.empty((nf, 3), np.float32); me.polygons.foreach_get('normal', N_.reshape(-1)); A = np.empty(nf, np.float32); me.polygons.foreach_get('area', A)
    st = np.zeros(nf, np.int32); me.polygons.foreach_get('loop_total', st); le = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('edge_index', le); lp = np.repeat(np.arange(nf), st)
    o = np.argsort(le, kind='stable'); a, b = o[:-1], o[1:]; k = le[a] == le[b]; i, j, ed = lp[a[k]], lp[b[k]], le[a[k]]; q = (hw[i] > 0) & (hw[j] > 0); i, j, ed = i[q], j[q], ed[q]
    from scipy.sparse import coo_matrix, identity
    from scipy.sparse.csgraph import connected_components
    G = coo_matrix((np.ones(len(i)), (i, j)), (nf, nf)).tocsr(); G = G + G.T; n = N_ * A[:, None]
    for _ in range(26): n = n + 0.9 * (G @ (n / 3.0)); n /= max(1e-9, np.abs(n).max())
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    D = np.array([(0, -1, .1), (0, 1, .1), (1, 0, .1), (-1, 0, .1), (.7, -.7, .1), (-.7, -.7, .1), (.7, .7, .1), (-.7, .7, .1), (0, 0, 1.0), (0, 0, -1.0)][:4] + [(0, 0, 1.0), (0, 0, -1.0)], np.float32); D /= np.linalg.norm(D, axis=1, keepdims=True); L = np.argmax(n @ D.T, 1); m = len(D)
    for _ in range(14):
        O = np.zeros((nf, m), np.float32); O[np.arange(nf), L] = A; O = G @ O + O * 1.5; L = np.where(O.sum(1) > 0, np.argmax(O, 1), L)
    # crumbs join the neighbour they touch most
    for _ in range(6):
        s_ = L[i] == L[j]; nc, C = connected_components(coo_matrix((np.ones(s_.sum()), (i[s_], j[s_])), (nf, nf)), directed=False); ar = np.bincount(C, A, nc); small = (ar[C] < 0.35) & (hw > 0)
        O = np.zeros((nf, m), np.float32); O[np.arange(nf), L] = A * ~small; O = G @ O; g = small & (O.sum(1) > 0)
        if not g.any(): break
        L = np.where(g, np.argmax(O, 1), L)
    seam = np.zeros(len(me.edges), bool); seam[ed[L[i] != L[j]]] = True
    uv = me.uv_layers.new(name='bake'); me.uv_layers.active = uv; uv.active_render = True; me.edges.foreach_set('use_seam', seam); print('charts', connected_components(coo_matrix((np.ones((L[i] == L[j]).sum()), (i[L[i] == L[j]], j[L[i] == L[j]])), (nf, nf)), directed=False)[0] - int((hw == 0).sum()), flush=True)
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    def pick(mask):
        me.vertices.foreach_set('select', np.zeros(len(me.vertices), bool)); me.edges.foreach_set('select', np.zeros(len(me.edges), bool)); me.polygons.foreach_set('select', mask); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE')
    pick(hw > 0); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=0.001, correct_aspect=True); bpy.ops.object.mode_set(mode='OBJECT')
    # a chart that came out badly stretched is laid flat from straight ahead instead
    me = ob.data; U = np.empty((len(me.loops), 2), np.float32); me.uv_layers['bake'].data.foreach_get('uv', U.reshape(-1)); vi = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', vi); Q = np.empty((len(me.vertices), 3), np.float32); me.vertices.foreach_get('co', Q.reshape(-1))
    s_ = L[i] == L[j]; nc, C = connected_components(coo_matrix((np.ones(s_.sum()), (i[s_], j[s_])), (nf, nf)), directed=False); a0 = np.zeros(nf, np.int64); np.maximum.at(a0, lp, 0); fs = np.zeros(nf, np.int32); me.polygons.foreach_get('loop_start', fs); e1, e2 = U[fs + 1] - U[fs], U[fs + 2] - U[fs]; ua = np.abs(e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]) * 0.5; ra = ua / np.maximum(A, 1e-9); bad = 0
    for c in np.unique(C[hw > 0]):
        fc = np.where(C == c)[0]
        if len(fc) < 6: continue
        w_ = A[fc]; o_ = np.argsort(ra[fc]); cw = np.cumsum(w_[o_]) / w_.sum(); r1, r9 = ra[fc][o_][np.searchsorted(cw, 0.12)], ra[fc][o_][min(len(o_) - 1, np.searchsorted(cw, 0.88))]
        if r1 > r9 * 0.16: continue
        d = (N_[fc] * w_[:, None]).sum(0); d /= np.linalg.norm(d) + 1e-9; t_ = np.cross((0, 0, 1.0), d) if abs(d[2]) < 0.9 else np.array((1.0, 0, 0)); t_ /= np.linalg.norm(t_); b_ = np.cross(d, t_); m_ = np.isin(lp, fc); X = Q[vi[m_]]; U[m_] = np.stack([X @ t_, X @ b_], -1); bad += 1
    me.uv_layers['bake'].data.foreach_set('uv', U.reshape(-1)); print('laid flat', bad, flush=True)
    rest = (hw == 0) & (lf == 0); pick(rest); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=margin, area_weight=0.3); bpy.ops.object.mode_set(mode='OBJECT')
    pick(lf == 0); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    me = ob.data; U = np.empty((len(me.loops), 2), np.float32); me.uv_layers['bake'].data.foreach_get('uv', U.reshape(-1)); U[rest[lp]] *= 0.58; me.uv_layers['bake'].data.foreach_set('uv', U.reshape(-1))      # roots and crystals need less paint than stone
    pick(lf == 0); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=margin * 0.8, rotate=True, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT')
    me = ob.data; U = np.empty((len(me.loops), 2), np.float32); me.uv_layers['bake'].data.foreach_get('uv', U.reshape(-1)); Pp = np.empty_like(U); me.uv_layers['par'].data.foreach_get('uv', Pp.reshape(-1)); lz = lf[lp] > 0
    lo, hi = U[~lz].min(0), U[~lz].max(0); k = min(1 / max(1e-6, hi[0] - lo[0]), (1 - STRIP - 0.004) / max(1e-6, hi[1] - lo[1])); U[~lz] = (U[~lz] - lo) * np.array([1 / (hi[0] - lo[0]), (1 - STRIP - 0.004) / (hi[1] - lo[1])]) * 0.998 + 0.001; U[lz] = Pp[lz]; me.uv_layers['bake'].data.foreach_set('uv', U.reshape(-1).astype(np.float32)); me.uv_layers['bake'].active_render = True; me.uv_layers.active = me.uv_layers['bake']


def paint_leaves(size, key, tones):
    """The shared strip: small leaves with a rib, side veins, a dark stalk end and a lit tip."""
    h = int(round(size * STRIP)); r = np.random.default_rng(4); y, x = np.mgrid[0:h, 0:size].astype(np.float32); c = (x / size * LEAFS); i = np.minimum(LEAFS - 1, c.astype(int)); u = (c - i - 0.5) / 0.40; v = np.clip(((h - 1 - y) / h - 0.08) / 0.84, 0, 1)
    rib = np.exp(-(u / 0.10) ** 2); vein = np.maximum(0, np.cos((v * 1.0 + np.abs(u) * 0.35) * 30)) ** 6 * (1 - np.abs(np.clip(u, -1, 1)))
    if key == 'c':
        T = np.array([srgb(t)[:3] for t in tones], np.float32)[r.integers(0, len(tones), LEAFS)] * r.uniform(0.72, 1.25, (LEAFS, 1)); q = T[i] * (0.52 + 0.75 * v ** 0.8)[..., None]; q = q * (1 + 0.50 * rib + 0.20 * vein - 0.18 * np.clip(np.abs(u), 0, 1) ** 2)[..., None]; q = q + np.array([0.05, 0.05, 0.0]) * (v ** 3)[..., None]
        return np.where(q <= 0.0031308, q * 12.92, 1.055 * np.clip(q, 1e-6, 1) ** (1 / 2.4) - 0.055)
    if key == 'n': n = np.stack([np.clip(np.sin(np.clip(u, -1, 1) * 1.6) * 0.30 - np.sign(u) * rib * 0.25, -1, 1), np.zeros_like(u) - 0.10 * vein, np.ones_like(u)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * 0.5 + 0.5
    return np.stack([np.zeros_like(u), 0.55 - 0.10 * rib, np.zeros_like(u)], -1)


def only(ob, want, name):
    """A copy that keeps just the sculpted faces, or just the others."""
    me = ob.data.copy(); f = np.zeros(len(me.polygons), dtype=np.int32); me.attributes['hewn'].data.foreach_get('value', f); cn = np.empty((len(me.loops), 3), np.float32); me.corner_normals.foreach_get('vector', cn.reshape(-1))
    st = np.zeros(len(me.polygons), dtype=np.int32); me.polygons.foreach_get('loop_total', st); lv = np.zeros(len(me.polygons), dtype=np.int32); me.attributes['leafy'].data.foreach_get('value', lv); keep = ((f > 0) == want) & (lv == 0); cn = cn[np.repeat(keep, st)]
    bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[q for q in bm.faces if not keep[q.index]], context='FACES'); bm.to_mesh(me); bm.free()
    me.normals_split_custom_set(cn); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o


def bake_hi(ob, size, name, samples=(10, 6, 4), quality=(90, 92, 88), reach=0.06):
    """As bake(), but the sculpted stones take colour, edges and shade from their fine originals."""
    from PIL import Image
    from scipy.ndimage import distance_transform_edt
    sc = bpy.context.scene; hi = join(HI) if len(HI) > 1 else HI[0]; A, B = only(ob, True, 'hewn'), only(ob, False, 'rest'); ob.hide_render = True
    os.makedirs(os.path.dirname(f'{OUT}/{name}'), exist_ok=True); mats = {m.name: m for o in (hi, A, B) for m in o.data.materials if m}.values(); sc.render.bake.margin = 0; sc.render.bake.use_clear = False
    for k, key in enumerate(('c', 'n', 'r')):
        got = []
        for tgt, src in ((A, hi), (B, None)):
            img = bpy.data.images.new(f'{name}_{key}', size, size, alpha=True, float_buffer=False); img.colorspace_settings.name = 'sRGB' if key == 'c' else 'Non-Color'; img.generated_color = (0, 0, 0, 0)
            for m in mats:
                t = m.node_tree; i = t.nodes[m['_i']]; i.image = img; t.nodes.active = i; out = t.nodes[m['_o']]
                if key == 'n': t.links.new(t.nodes[m['_b']].outputs[0], out.inputs[0])
                else: e = t.nodes[m['_e']]; t.links.new(t.nodes[m['_c' if key == 'c' else '_r']].outputs[0], e.inputs[0]); t.links.new(e.outputs[0], out.inputs[0])
            # shade between the two is wanted, but the coarse stone must not shadow its own fine self
            A.hide_render = True if src else False; hi.hide_render = src is None; B.hide_render = False
            if src: A.hide_render = False; A.visible_shadow = False
            bpy.ops.object.select_all(action='DESELECT'); tgt.select_set(True); bpy.context.view_layer.objects.active = tgt
            if src: src.select_set(True)
            sc.cycles.samples = samples[k]; sc.render.bake.use_selected_to_active = src is not None; sc.render.bake.cage_extrusion = reach; sc.render.bake.max_ray_distance = reach * 2.4
            bpy.ops.object.bake(type='NORMAL' if key == 'n' else 'EMIT', use_selected_to_active=src is not None, cage_extrusion=reach, max_ray_distance=reach * 2.4, margin=0, use_clear=False)
            a = np.empty(size * size * 4, dtype=np.float32); img.pixels.foreach_get(a); got.append(a.reshape(size, size, 4)[::-1]); bpy.data.images.remove(img)
        a, b = got; ma, mb = a[..., 3] > 0.5, b[..., 3] > 0.5
        if key == 'n': ma &= a[..., 2] > 0.3
        im = np.where(mb[..., None], b[..., :3], a[..., :3]); ok = ma | mb; ix = distance_transform_edt(~ok, return_distances=False, return_indices=True); im = im[ix[0], ix[1]]
        ls = paint_leaves(size, key, LEAFTONES); im[:len(ls)] = ls
        im = Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8))
        if key == 'r' and size > 512: im = im.resize((size // 2, size // 2), Image.LANCZOS)
        im.save(f'{OUT}/{name}_{key}.webp', quality=quality[k], method=6)
        im.resize((max(256, im.size[0] // 2), max(256, im.size[1] // 2)), Image.LANCZOS).save(f'{OUT}/{name}_{key}_m.webp', quality=quality[k] - 4, method=6); print('baked', key, flush=True)
    for o in (A, B, hi): bpy.data.objects.remove(o)
    ob.hide_render = False


def finish(name, extra=(), size=2048, meta=None, samples=(10, 6, 4), keep=False, skinned=True, angle=62, tris=None, low=None):
    """The whole last mile for one figure."""
    bones = bone_table(extra) if skinned else None
    names = []
    for o in PARTS:
        g = o.get('grp', 'body')
        if g not in names:
            names.append(g)
        me = o.data
        a = me.attributes.new('grp', 'INT', 'FACE')
        a.data.foreach_set('value', [names.index(g)] * len(me.polygons))
        if HI:
            me.attributes.new('hewn', 'INT', 'FACE').data.foreach_set('value', [int(o.get('hewn', 0))] * len(me.polygons))
            me.attributes.new('leafy', 'INT', 'FACE').data.foreach_set('value', [int(o.get('leafy', 0))] * len(me.polygons))
    ob = join(list(PARTS))
    PARTS.clear()
    ob.name = 'figure'
    if tris:
        thin(ob, tris)
    unwrap_hewn(ob) if HI else unwrap(ob, angle=angle)
    soften(ob.data)
    if size:
        bake_hi(ob, size, name, samples) if HI else bake(ob, size, name, samples)
    q = gather(ob, bones, names)
    c, m = pack_mesh(q, skinned)
    m['groups'] = names
    if skinned:
        ix = {b[0]: i for i, b in enumerate(bones)}
        m['bones'] = [[b[0], ix[b[1]] if b[1] else -1, round(b[2][0], 5), round(b[2][2], 5), round(-b[2][1], 5)] for b in bones]
    m.update(meta or {})
    write(f'{OUT}/{name}.bin', c, m)
    print(name, 'tris', m['tris'], 'verts', m['verts'], 'groups', names, flush=True)
    if low:
        k = {a: b for a, b in m.items() if a not in ('tris', 'verts')}
        thin(ob, low)
        c, m2 = pack_mesh(gather(ob, bones, names), skinned)
        m2.update({a: b for a, b in k.items() if a not in m2})
        write(f'{OUT}/{name}_l.bin', c, m2)
        print(name, 'low', m2['tris'], flush=True)
    return ob
