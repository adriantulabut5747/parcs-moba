"""The wild map's workshop: sculpted rock, grass, leaves, their surfaces, and the eye that paints them.
Blender axes: X along the lane, Y = -z of the game, Z up."""
import bpy, math, os, sys, random, time
import numpy as np
from mathutils import Vector, Matrix, Euler
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lay
from lay import vnoise, fbm, sstep
from theme import TH, KEY, hexed

PI, TAU = math.pi, math.pi * 2
T0 = time.time()
def say(*a): print('[%6.1f]' % (time.time() - T0), *a, flush=True)


def srgb(h):
    h = hexed(h).lstrip('#'); c = np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def to_srgb(c):
    c = np.clip(c, 0, 1); return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def reset(samples=32, denoise=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; c = sc.cycles; c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03
    c.use_denoising = denoise
    if denoise: c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    c.max_bounces = 4; c.diffuse_bounces = 3; c.glossy_bounces = 1; c.transmission_bounces = 2; c.transparent_max_bounces = 6; c.caustics_reflective = c.caustics_refractive = False
    sc.render.use_persistent_data = True; sc.view_settings.view_transform = 'Standard'; sc.render.threads_mode = 'AUTO'; sc.render.film_transparent = False
    return sc


# ---------------------------------------------------------------- meshes from arrays
def mesh(name, V, F, mat=None, attrs=None, smooth=True, link=True, corner=None):
    """V (n,3), F (m,3|4) or list of polygons; attrs {name: (n,) or (n,3|4)} on the points."""
    me = bpy.data.meshes.new(name); V = np.asarray(V, np.float32)
    if isinstance(F, np.ndarray) and F.ndim == 2:
        k = F.shape[1]; me.vertices.add(len(V)); me.vertices.foreach_set('co', V.ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.astype(np.int32).ravel()); me.polygons.add(len(F))
        me.polygons.foreach_set('loop_start', np.arange(0, F.size, k, dtype=np.int32)); me.polygons.foreach_set('loop_total', np.full(len(F), k, np.int32)); me.update(calc_edges=True)
    else: me.from_pydata(V.tolist(), [], [tuple(int(i) for i in f) for f in F]); me.update()
    for n, a in (attrs or {}).items(): attr(me, n, a)
    if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
    me.validate(); o = bpy.data.objects.new(name, me)
    if mat: me.materials.append(mat)
    if link: bpy.context.scene.collection.objects.link(o)
    return o


def attr(me, n, a):
    a = np.asarray(a)
    if a.dtype.kind in 'iub': q = me.attributes.new(n, 'INT', 'POINT'); q.data.foreach_set('value', a.astype(np.int32))
    elif a.ndim == 1: q = me.attributes.new(n, 'FLOAT', 'POINT'); q.data.foreach_set('value', a.astype(np.float32))
    elif a.shape[1] == 3 and n.startswith('v_'): q = me.attributes.new(n, 'FLOAT_VECTOR', 'POINT'); q.data.foreach_set('vector', a.astype(np.float32).ravel())
    else:
        if a.shape[1] == 3: a = np.concatenate([a, np.ones((len(a), 1))], 1)
        q = me.attributes.new(n, 'FLOAT_COLOR', 'POINT'); q.data.foreach_set('color', a.astype(np.float32).ravel())


def scatter(name, P, kinds, idx, rot, scl, col, shadow=True):
    """Thousands of copies on points: kinds are objects, idx says which, rot euler, scl (n,) or (n,3), col linear rgb."""
    coll = bpy.data.collections.get(name + '_k') or bpy.data.collections.new(name + '_k')
    for i, o in enumerate(kinds):
        o.name = '%s_%03d' % (name, i)
        for c in list(o.users_collection): c.objects.unlink(o)
        coll.objects.link(o)
    scl = np.asarray(scl, np.float32); scl = np.repeat(scl[:, None], 3, 1) if scl.ndim == 1 else scl
    o = mesh(name, P, np.zeros((0, 3), np.int32), attrs={'v_rot': rot, 'v_scl': scl, 'kind': np.asarray(idx, np.int32), 'tintc': col}, smooth=False)
    g = bpy.data.node_groups.new(name, 'GeometryNodeTree'); g.interface.new_socket('Geometry', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    N = g.nodes; a, b = N.new('NodeGroupInput'), N.new('NodeGroupOutput'); inst = N.new('GeometryNodeInstanceOnPoints'); ci = N.new('GeometryNodeCollectionInfo'); ci.inputs[0].default_value = coll; ci.inputs[1].default_value = True; ci.inputs[2].default_value = True
    def na(n, t):
        q = N.new('GeometryNodeInputNamedAttribute'); q.data_type = t; q.inputs[0].default_value = n; return q.outputs[0]
    L = g.links; L.new(a.outputs[0], inst.inputs['Points']); L.new(ci.outputs[0], inst.inputs['Instance']); inst.inputs['Pick Instance'].default_value = True
    L.new(na('kind', 'INT'), inst.inputs['Instance Index']); L.new(na('v_rot', 'FLOAT_VECTOR'), inst.inputs['Rotation']); L.new(na('v_scl', 'FLOAT_VECTOR'), inst.inputs['Scale']); L.new(inst.outputs[0], b.inputs[0])
    m = o.modifiers.new('i', 'NODES'); m.node_group = g; o.visible_shadow = shadow; return o


# ---------------------------------------------------------------- surfaces
class NT:
    """Short hand for node sums."""
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.t = s.m.node_tree; s.t.nodes.clear(); s.out = s.n('ShaderNodeOutputMaterial')
    def n(s, k, **a):
        q = s.t.nodes.new(k)
        for x, v in a.items(): setattr(q, x, v)
        return q
    def put(s, sock, v):
        if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, sock)
        elif isinstance(v, np.ndarray) or isinstance(v, (tuple, list)):
            v = [float(q) for q in v]
            if len(sock.default_value) == 4 and len(v) == 3: v = v + [1.0]
            sock.default_value = v
        elif v is not None: sock.default_value = float(v)
    def math(s, op, a, b=0.0, c=None, clamp=False):
        q = s.n('ShaderNodeMath', operation=op, use_clamp=clamp); s.put(q.inputs[0], a); s.put(q.inputs[1], b)
        if c is not None: s.put(q.inputs[2], c)
        return q.outputs[0]
    def mul(s, a, b): return s.math('MULTIPLY', a, b)
    def add(s, a, b): return s.math('ADD', a, b)
    def sub(s, a, b): return s.math('SUBTRACT', a, b)
    def pos(s): return s.n('ShaderNodeNewGeometry').outputs['Position']
    def nor(s): return s.n('ShaderNodeSeparateXYZ', ), 0
    def nz(s, true=False):
        g = s.n('ShaderNodeNewGeometry'); q = s.n('ShaderNodeSeparateXYZ'); s.t.links.new(g.outputs['True Normal' if true else 'Normal'], q.inputs[0]); return q.outputs[2]
    def noise(s, sc=1.0, det=4, rough=0.55, vec=None, out=0, dist=0.0):
        q = s.n('ShaderNodeTexNoise'); s.put(q.inputs['Vector'], vec if vec is not None else s.pos()); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; q.inputs['Roughness'].default_value = rough; q.inputs['Distortion'].default_value = dist; return q.outputs[out]
    def vor(s, sc=1.0, feat='F1', vec=None, out=0):
        q = s.n('ShaderNodeTexVoronoi', feature=feat); s.put(q.inputs['Vector'], vec if vec is not None else s.pos()); q.inputs['Scale'].default_value = sc; return q.outputs[out]
    def warp(s, p, k=0.3, sc=1.3): q = s.n('ShaderNodeVectorMath', operation='MULTIPLY_ADD'); s.put(q.inputs[0], s.noise(sc, 3, out=1)); s.put(q.inputs[1], (k,) * 3); s.put(q.inputs[2], p); return q.outputs[0]
    def at(s, name, kind='GEOMETRY', out='Color'): q = s.n('ShaderNodeAttribute', attribute_type=kind, attribute_name=name); return q.outputs[out]
    def ramp(s, v, a, b, x=0.0, y=1.0, smooth=True):
        q = s.n('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP' if smooth else 'LINEAR', clamp=True); s.put(q.inputs[0], v)
        for i, k in enumerate((a, b, x, y)): s.put(q.inputs[1 + i], k)
        return q.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        q = s.n('ShaderNodeMix', data_type='RGBA', blend_type=mode); s.put(q.inputs[0], f); s.put(q.inputs[6], a); s.put(q.inputs[7], b); return q.outputs[2]
    def ao(s, d=0.3, inside=False): q = s.n('ShaderNodeAmbientOcclusion', inside=inside, samples=6); q.inputs['Distance'].default_value = d; return q.outputs['AO']
    def point(s): return s.n('ShaderNodeNewGeometry').outputs['Pointiness']
    def bump(s, h, d=0.02, st=1.0): q = s.n('ShaderNodeBump'); q.inputs['Distance'].default_value = d; q.inputs['Strength'].default_value = st; s.put(q.inputs['Height'], h); return q.outputs[0]
    def skin(s, col, rough=0.8, nor=None, trans=0.0, tcol=None, spec=0.3, emit=None):
        p = s.n('ShaderNodeBsdfPrincipled'); s.put(p.inputs['Base Color'], col); s.put(p.inputs['Roughness'], rough); s.put(p.inputs['Specular IOR Level'], spec)
        if nor is not None: s.put(p.inputs['Normal'], nor)
        if emit is not None: s.put(p.inputs['Emission Color'], emit[0]); s.put(p.inputs['Emission Strength'], emit[1])
        o = p.outputs[0]
        if trans:
            t = s.n('ShaderNodeBsdfTranslucent'); s.put(t.inputs[0], tcol if tcol is not None else col); q = s.n('ShaderNodeMixShader'); s.put(q.inputs[0], trans); s.t.links.new(o, q.inputs[1]); s.t.links.new(t.outputs[0], q.inputs[2]); o = q.outputs[0]
        s.t.links.new(o, s.out.inputs[0]); return s.m


# ---------------------------------------------------------------- plants (small, for the painted ground)
def blade(L, w, bend, a, lean, n=4, base=(0, 0), fold=0.25):
    """One blade: (V, F, t). It starts upright and bows over towards a."""
    d = np.array([math.cos(a), math.sin(a)]); s = np.array([-d[1], d[0]]); V, F, T = [], [], []
    x, z, th = 0.0, 0.0, PI / 2 - lean
    for i in range(n + 1):
        t = i / n; ww = w * (1 - t ** 1.8) * (0.75 + 0.6 * min(1, t * 2.2)) if i < n else 0
        c = np.array([base[0] + d[0] * x, base[1] + d[1] * x, z])
        if i == n: V.append(c); T.append(1.0)
        else: V += [c + np.array([s[0] * ww, s[1] * ww, fold * ww]), c - np.array([0, 0, 0.0]), c + np.array([-s[0] * ww, -s[1] * ww, fold * ww])]; T += [t] * 3
        x += math.cos(th) * L / n; z += math.sin(th) * L / n; th -= bend / n
    for i in range(n - 1):
        k = i * 3; F += [(k, k + 1, k + 4, k + 3), (k + 1, k + 2, k + 5, k + 4)]
    k = (n - 1) * 3; F += [(k, k + 1, k + 3), (k + 1, k + 2, k + 3)]
    return V, F, T


def gather(L):
    V, F, T, k = [], [], [], 0
    for v, f, t in L: V += list(v); F += [tuple(i + k for i in q) for q in f]; T += list(t); k += len(v)
    return np.array(V, np.float32), F, np.array(T, np.float32)


def tuft(name, mat, seed, blades=16, L=(0.10, 0.2), w=0.012, r=0.09, lean=(0.1, 0.8), bend=(0.4, 1.4), n=4, lie=None):
    rn = random.Random(seed); B = []
    for _ in range(blades):
        a = rn.uniform(0, TAU); q = r * math.sqrt(rn.random()); aa = a + rn.uniform(-0.7, 0.7)
        if lie is not None and rn.random() < 0.6: aa = lie + rn.gauss(0, 0.5)
        B.append(blade(rn.uniform(*L), w * rn.uniform(0.7, 1.3), rn.uniform(*bend), aa, rn.uniform(*lean), n, (math.cos(a) * q, math.sin(a) * q)))
    V, F, T = gather(B); return mesh(name, V, F, mat, {'t': T})


def leaflet(L, w, seed=0, curl=0.3, nseg=5, tip=1.4, fold=0.3, wav=0.0):
    """A flat-lying or rising leaf along +X, stem at the origin: (V, F, t across? , t along)."""
    V, F, T = [], [], []; rn = random.Random(seed); ph = rn.uniform(0, 6)
    for i in range(nseg + 1):
        t = i / nseg; k = math.sin(PI * min(1, (t ** (1 / tip)) * 0.985 + 0.012)); ww = w * max(0.0, k) + 0.002
        z = math.sin(t * PI * 0.5) * L * 0.0 - curl * L * t * t
        for s in (-1, -0.5, 0, 0.5, 1): V.append((L * t, ww * s, z + abs(s) * ww * fold + wav * ww * math.sin(t * 9 + ph + s * 2) * abs(s))); T.append(abs(s))
    for i in range(nseg):
        for j in range(4): a = i * 5 + j; F.append((a, a + 5, a + 6, a + 1))
    return np.array(V, np.float32), F, np.array(T, np.float32)


def turn(V, rx=0, ry=0, rz=0, s=1.0, at=(0, 0, 0)):
    M = np.array(Euler((rx, ry, rz)).to_matrix()); return (np.asarray(V) * s) @ M.T + np.array(at)


# ---------------------------------------------------------------- rock
def rock_field(seed, size, sides=7, tilt=0.18, top=0.25, cham=7, strata=0.05, chip=0.0, lean=(0, 0), round_=0.05, rough=0.03, cuts=2, freq=1.0, cw=1.0):
    """A block split from a cliff: a few big faces, broken corners, layers, one or two cracks. Returns f(P)->distance."""
    r = np.random.default_rng(seed); hx, hy, hz = np.array(size) * 0.5; pl = []
    a0 = r.uniform(0, TAU)
    for i in range(sides):
        a = a0 + TAU * (i + r.uniform(-0.28, 0.28)) / sides; el = r.normal(tilt * 0.4, tilt); n = np.array([math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)])
        off = 1.0 / math.sqrt((math.cos(a) / hx) ** 2 + (math.sin(a) / hy) ** 2) * r.uniform(0.80, 1.04); pl.append((n, off * math.cos(el) + 0.0))
    for k in range(2):
        a = r.uniform(0, TAU); el = PI / 2 - abs(r.normal(top, top * 0.5)) * (1 if k == 0 else 1.9); n = np.array([math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)]); pl.append((n, hz * r.uniform(0.86, 0.98) + (0.10 * hz if k else 0)))
    for i in range(cham):
        a = r.uniform(0, TAU); el = r.uniform(0.35, 1.05); n = np.array([math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)])
        # sits just under the corner it breaks off
        sup = abs(n[0]) * hx * 0.80 + abs(n[1]) * hy * 0.80 + n[2] * hz; pl.append((n, sup * r.uniform(0.80, 0.93)))
    pl.append((np.array([0, 0, -1.0]), hz))
    crk = []
    for _ in range(cuts):
        a = r.uniform(0, TAU); el = r.normal(0, 0.35); n = np.array([math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)]); crk.append((n, r.uniform(-0.45, 0.45) * min(hx, hy), r.uniform(0.02, 0.045) * cw))
    sn = np.array([r.normal(0, 0.10), r.normal(0, 0.10), 1.0]); sn /= np.linalg.norm(sn); sk = r.uniform(1.6, 2.6) / max(0.35, min(hz, 1.2)); so = r.uniform(0, 9); lx, ly = lean; s0 = int(r.integers(1e6)); m = min(hx, hy, hz)

    def f(P):
        P = np.asarray(P, np.float32); q = P.copy(); q[..., 0] -= lx * P[..., 2]; q[..., 1] -= ly * P[..., 2]
        # big slow bends so no face is a plane
        w1 = vnoise(q[..., 0] * 0.9 * freq + q[..., 2] * 0.7, q[..., 1] * 0.9 * freq - q[..., 2] * 0.5, s0) - 0.5; w2 = vnoise(q[..., 1] * 1.3 * freq - q[..., 2] * 0.9, q[..., 0] * 1.2 * freq + 7, s0 + 5) - 0.5
        d = np.full(P.shape[:-1], -1e9, np.float32); k = round_ * (0.6 + m)
        for i, (n, o) in enumerate(pl):
            e = q @ n.astype(np.float32) - o + (w1 if i % 2 else w2) * 0.16 * min(1.0, m * 1.4)
            if abs(n[2]) < 0.75:
                h = q @ sn.astype(np.float32) * sk + so + w1 * 0.9; fr = h - np.floor(h); lev = vnoise(np.floor(h) * 1.7 + i * 3.1, np.full_like(h, 0.5), s0 + 9) - 0.5
                e = e + strata * (lev * 1.7 + sstep(0.0, 0.16, fr) * -0.35 + sstep(0.80, 1.0, fr) * 0.35) * min(1.0, m * 1.6)
            h = np.maximum(k - np.abs(d - e), 0) / k; d = np.maximum(d, e) + h * h * k * 0.25
        for n, o, w in crk:
            c = np.abs(q @ n.astype(np.float32) - o + w2 * 0.35 + w1 * 0.2) - w * (0.5 + 1.4 * sstep(-0.1, 0.3, w1 + 0.1)); d = np.maximum(d, np.minimum(-c, (0.05 + 0.10 * m) * (0.35 + 0.65 * cw)))
        fn = fbm(q[..., 0] * 1.0 + q[..., 2] * 0.8, q[..., 1] * 1.0 - q[..., 2] * 0.6, 3.1, 3, s0 + 3) - 0.5
        return d + fn * rough * 2.0
    return f


def march(f, lo, hi, res):
    from skimage.measure import marching_cubes
    lo, hi = np.array(lo, np.float32), np.array(hi, np.float32); n = np.ceil((hi - lo) / res).astype(int) + 1; ax = [lo[i] + np.arange(n[i], dtype=np.float32) * res for i in range(3)]
    G = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D = f(G)
    if not (D.min() < 0 < D.max()): return None
    V, F, _, _ = marching_cubes(D, 0.0, spacing=(res,) * 3); return V.astype(np.float32) + lo, F[:, ::-1].astype(np.int32)


def bent(V, F):
    """How far each point stands out of (+) or sinks into (-) the smoothed rock, at two breadths. About -1..1."""
    from scipy.sparse import coo_matrix, diags
    n = len(V); i = np.concatenate([F[:, 0], F[:, 1], F[:, 2]]); j = np.concatenate([F[:, 1], F[:, 2], F[:, 0]]); A = coo_matrix((np.ones(len(i)), (i, j)), (n, n)).tocsr(); A = ((A + A.T) > 0).astype(np.float32); A = diags(1 / np.maximum(1, np.asarray(A.sum(1)).ravel())) @ A
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, k], fn) for k in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; q = V.astype(np.float32); out = 0
    for k in range(1, 61):
        q = A @ q
        if k in (8, 60): d = ((V - q) * N).sum(1); [d := A @ d for _ in range(3)]; out = out + (d / 0.045 * 0.7 if k == 8 else (d - 0.05) / 0.14 * 0.45)
    return np.clip(out, -1.5, 1.5)


def rock(seed, size, res=None, mat=None, name='rock', M=None, **k):
    res = res or max(size) / 46; s = np.array(size); lx, ly = k.get('lean', (0, 0)); pad = np.array([abs(lx) * s[2] * 0.5, abs(ly) * s[2] * 0.5, 0]) + 0.22 * s.min() + res * 3
    V, F = march(rock_field(seed, size, **k), -s * 0.56 - pad, s * 0.56 + pad, res)
    if M is not None: M = np.array(M); V = V @ M[:3, :3].T + M[:3, 3]
    return mesh(name, V, F, mat)


# ---------------------------------------------------------------- light and the eye
def sky(top=(0.42, 0.62, 0.72), mid=(0.55, 0.66, 0.55), low=(0.10, 0.15, 0.08), k=1.0):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputWorld'); b = t.nodes.new('ShaderNodeBackground'); t.links.new(b.outputs[0], o.inputs[0])
    c = t.nodes.new('ShaderNodeTexCoord'); s = t.nodes.new('ShaderNodeSeparateXYZ'); t.links.new(c.outputs['Generated'], s.inputs[0]); r = t.nodes.new('ShaderNodeValToRGB'); m = t.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value = -1; m.inputs[2].default_value = 1; t.links.new(s.outputs[2], m.inputs[0]); t.links.new(m.outputs[0], r.inputs[0])
    e = r.color_ramp.elements; e[0].position = 0.35; e[0].color = (*low, 1); e[1].position = 0.95; e[1].color = (*top, 1); q = e.new(0.55); q.color = (*mid, 1); t.links.new(r.outputs[0], b.inputs[0]); b.inputs[1].default_value = k; return b


SUN = np.array([-0.85, 0.50, 1.18]); SUN = SUN / np.linalg.norm(SUN)  # Blender axes: to the sun
def sun(k=3.0, col=(1.0, 0.86, 0.62), size=2.0, d=SUN):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = k; l.color = col; l.angle = math.radians(size); o = bpy.data.objects.new('sun', l); o.rotation_euler = Vector(d).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o


def eye(cx, cy, wu, hu, ppu, pitch=48, yaw=45, far=60):
    """Square-on eye from the game's side, seeing a wu x hu piece of the ground's plane (hu along the way it looks)."""
    sc = bpy.context.scene; c = bpy.data.objects.get('eye')
    if not c: cd = bpy.data.cameras.new('eye'); cd.type = 'ORTHO'; c = bpy.data.objects.new('eye', cd); sc.collection.objects.link(c); sc.camera = c
    p, a = math.radians(pitch), math.radians(yaw); f = Vector((math.cos(a), math.sin(a), 0)); d = Vector((f.x * math.cos(p), f.y * math.cos(p), -math.sin(p)))
    c.location = Vector((cx, cy, 0)) - d * far; c.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); cd = c.data; cd.clip_end = far * 3
    rx, ry = int(round(wu * ppu)), int(round(hu * math.sin(p) * ppu)); sc.render.resolution_x, sc.render.resolution_y = rx, ry; sc.render.resolution_percentage = 100; cd.sensor_fit = 'HORIZONTAL'; cd.ortho_scale = wu; return rx, ry


def game_eye(x, z, W=1280, H=592, fov=28, D=26.7, pitch=48, yaw=45):
    """The eye exactly as the game has it, for a look at the whole."""
    sc = bpy.context.scene; c = bpy.data.objects.get('geye')
    if not c: cd = bpy.data.cameras.new('geye'); c = bpy.data.objects.new('geye', cd); sc.collection.objects.link(c)
    sc.camera = c; p, a = math.radians(pitch), math.radians(yaw); f = Vector((math.cos(a), math.sin(a), 0)); d = Vector((f.x * math.cos(p), f.y * math.cos(p), -math.sin(p))); c.location = Vector((x, -z, 0.6)) - d * D
    c.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); c.data.sensor_fit = 'VERTICAL'; c.data.angle_y = math.radians(fov); c.data.clip_end = 300; sc.render.resolution_x, sc.render.resolution_y = W, H; return W, H


def shoot(path, float_=False):
    sc = bpy.context.scene; s = sc.render.image_settings
    if float_: s.file_format = 'OPEN_EXR'; s.color_depth = '16'
    else: s.file_format = 'PNG'; s.color_mode = 'RGB'
    sc.render.filepath = path; bpy.ops.render.render(write_still=True)


def pixels(path):
    im = bpy.data.images.load(path); w, h = im.size; a = np.empty(w * h * im.channels, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, im.channels)[::-1].copy(); bpy.data.images.remove(im); return a
