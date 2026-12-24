"""The guardians of the wild map. python tower.py tower|core
The tower is the Watcher, a great horned owl grown out of one standing stone, a crystal hanging over its brow. The heart is a crown of split stones round a bigger one."""
import os, sys, math, random
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.dirname(H)]
from mapkit import *
import kit, wk

what = sys.argv[1]; reset()
RT = lambda a, ax='Z': Matrix.Rotation(a, 4, ax)
TR = lambda *v: Matrix.Translation(v)
SC = lambda *v: Matrix.Diagonal((*v, 1))
bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0, 0.2))]
sig = plain('signal', '#e8f4ff', rgh=0.06, emi=1.0)
sg2 = plain('signalb', '#cfe0f0', rgh=0.10, emi=0.55)
m = stone('stone', '#66726f', '#28302f', moss=('#526f28', 0.52), rgh=0.80, scale=0.8, crack=0.7, wear=0.9, wearcol='#a9ab98')
m2 = stone('stone2', '#7b827a', '#262e2a', moss=('#4a6c22', 0.58), rgh=0.80, scale=0.9, crack=0.25, wear=1.2, wearcol='#cbc8ae', ao=0.90)
for q in m2.node_tree.nodes:
    if q.type == 'AMBIENT_OCCLUSION': q.inputs['Distance'].default_value = 0.30
cr = None
eg = plain('eyeg', '#d6e8f8', rgh=0.10, emi=0.30); egg = plain('egg', '#c2d8ee', rgh=0.10, emi=0.42)
bk = wood('bark', '#5a4530', '#241a11', rgh=0.88, scale=1.1, wear=0.55, wearcol='#94784f')
ms = plain('moss', '#4a6a22', rgh=0.95, wear=0.6, wearcol='#86a03c', ao=0.8); lf = plain('leaf', '#3f7a34', rgh=0.55, wear=0.5, wearcol='#94bf52', ao=0.8, top=0.3); lt = plain('leaft', '#2c6a58', rgh=0.55, wear=0.5, wearcol='#6fb08a', ao=0.8, top=0.3); dry = plain('leafdry', '#7a6230', rgh=0.8, wear=0.4, wearcol='#b89a55', ao=0.8); ld = plain('leafd', '#1c3418', rgh=0.85)


def slab(seed, size, at, yaw=0.0, lean=0.0, side=0.0, mat=None, sink=0.25, tris=900, **k):
    """A real split block: sculpted fine, then thinned; stands at `at`, leaning towards the middle by `lean`."""
    s = np.array(size); M = TR(*at) @ RT(yaw) @ RT(-lean, 'Y') @ RT(side, 'X') @ TR(0, 0, s[2] * 0.5 - sink)
    return hew(wk.rock_field(seed, size, cuts=1, cw=0.6, chip=0.0, **k), -s * 0.56 - 0.25, s * 0.56 + 0.25, max(size) / 34, max(size) / 75, tris, M, sd=seed, mat=mat or crd, chips=0.8)


def crag(name, warm='#9a937c', cool='#66757a', dark='#272d2c', scale=1.0, moss=0.60):
    """Weathered cliff stone for the sculpts: warm and cool beds, stains that ran down, pale worn edges, dark damp hollows, lichen, thick moss where it is flat, light in the carved veins."""
    def b(g, P, W):
        geo = g.n('NewGeometry'); nz = g.n('SeparateXYZ', _0=geo.outputs['Normal']).outputs[2]; pt = geo.outputs['Pointiness']
        a = g.noise(W, 1.5 * scale, 5, 0.6, 0.4); f = g.noise(W, 24 * scale, 6, 0.7); m_ = g.noise(W, 6 * scale, 5, 0.62)
        bed = g.noise(g.map(W, (0.5, 0.5, 9.0 * scale), rot=(0.10, 0.07, 0)), 1.0, 4, 0.6, 0.5); run = g.noise(g.map(W, (9 * scale, 9 * scale, 0.7)), 1.0, 4, 0.6)
        c = g.mix(g.rng(a, 0.40, 0.60), cool, warm); c = g.mix(g.rng(bed, 0.42, 0.34), c, g.mix(0.62, c, dark)); c = g.mix(g.rng(bed, 0.56, 0.66, 0, 0.55), c, g.lift(c, 1.45, 0.02))
        c = g.mix(g.rng(g.plus(g.mul(m_, 0.55), g.mul(f, 0.45)), 0.36, 0.62), g.mix(0.62, c, dark), c); c = g.mix(g.rng(run, 0.54, 0.68, 0, 0.42), c, g.mix(0.75, c, '#1d2422'))
        c = g.mix(g.rng(pt, 0.488, 0.440), c, '#1b211c'); c = g.mix(g.m2('MULTIPLY', g.rng(pt, 0.512, 0.565), g.rng(f, 0.34, 0.58), cl=True), c, '#d9d1b2')
        li = g.vor(g.map(W, 3.6 * scale), 1.0); lk = g.m2('MULTIPLY', g.rng(g.plus(li, g.mul(f, 0.35)), 0.40, 0.33), g.rng(a, 0.46, 0.58), cl=True); c = g.mix(g.mul(lk, 0.75), c, '#a9b48a')
        k = g.m2('MULTIPLY', g.rng(g.plus(g.plus(g.mul(nz, 0.85), g.mul(g.minus(m_, 0.5), 1.6)), g.mul(g.minus(0.5, pt), 2.2)), moss, moss + 0.16), 1, cl=True)
        n9 = g.noise(W, 52, 3, 0.7); mc = g.mix(g.rng(n9, 0.36, 0.64), '#1f3310', '#5f8a22'); mc = g.mix(g.rng(g.plus(g.mul(n9, 0.5), g.mul(a, 0.5)), 0.52, 0.64), mc, '#a5b83e'); c = g.mix(k, c, mc)
        v = g.n('Attribute', attribute_name='vein').outputs['Fac']; e = g.rng(v, 0.45, 0.8); c = g.mix(g.rng(v, 0.05, 0.4), c, '#141a1a'); c = g.mix(e, c, '#dfeef8')
        ht = g.plus(g.plus(g.mul(f, 0.9), g.mul(m_, 0.8)), g.mul(bed, 0.7)); ht = g.plus(ht, g.mul(k, g.plus(0.5, g.mul(n9, 1.9))))
        return dict(col=c, rgh=g.mix(k, 0.74, 0.95), h=ht, hs=0.030, emi=g.mul(e, 0.42))
    return surface(name, b, ao=0.80, aod=0.42, top=0.22, wear=0.0, grad=False)


VEINK = 1.0
def veins(P, sd, c=None, r=2.0, k=1.0):
    """Threads of light that wander through the stone, thickest near the crystal that feeds them."""
    from wk import vnoise, sstep
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; g = vnoise(x * 1.25 * k + z * 0.55, y * 1.25 * k - z * 0.80 * k + 3, sd) - 0.5; h = vnoise(y * 1.5 * k + 9, z * 1.3 * k + x * 0.7, sd + 3) - 0.5; j = vnoise(x * 5 + z * 3, y * 5 - z * 4, sd + 8) - 0.5
    a = np.minimum(np.abs(g + j * 0.06), np.abs(h + j * 0.06) * 1.15); w = 0.018
    if c is not None: q = np.sqrt(((P - np.array(c, np.float32)) ** 2).sum(-1)); w = 0.026 * np.clip(1.15 - q / r, 0, 1)
    return sstep(w + 1e-4, w * 0.25, a) * (w > 0.003)


def whole(V, F):
    """The one big body; crumbs that float off it go."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    nc, C = connected_components(coo_matrix((np.ones(len(F) * 2), (np.r_[F[:, 0], F[:, 1]], np.r_[F[:, 1], F[:, 2]])), (len(V), len(V))), directed=False); b = np.bincount(C).argmax(); k = C == b; ix = np.cumsum(k) - 1; return V[k], ix[F[k[F[:, 0]]]]


def hew(f, lo, hi, res, fine, tris, M=Matrix(), vein=None, sd=1, mat=None, chips=1.0):
    """One sculpt, twice: thinned for the game, and very fine for the painter to take its edges, cracks and shade from."""
    from wk import vnoise, fbm, sstep
    V, F = whole(*wk.march(f, lo, hi, res)); o = part([tuple(v) for v in V], [tuple(int(i) for i in f_[::-1]) for f_ in F], mat or cr, bone='body', angle=180, M=M); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1.0, tris / len(F)); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='d'); o['hewn'] = 1
    if os.environ.get('NOBAKE'): return o
    def g(P):
        P = np.asarray(P, np.float32); x, y, z = P[..., 0], P[..., 1], P[..., 2]; d = f(P); near = np.abs(d) < fine * 4; q = P[near]; X, Y, Z = q[:, 0], q[:, 1], q[:, 2]
        # small breaks, thin beds, pits, hair cracks
        n1 = fbm(X * 5.2 + Z * 3.1, Y * 5.2 - Z * 2.7, 1.0, 4, sd + 31) - 0.5; b = Z * 7.5 + (vnoise(X * 1.7 + 3, Y * 1.7 + Z * .4, sd + 41) - 0.5) * 2.4; fr = b - np.floor(b); bed = np.minimum(sstep(0, .16, fr), sstep(1, .80, fr)); ck = np.abs(vnoise(X * 2.3 + Z * 1.6, Y * 2.3 - Z * 1.9, sd + 51) - 0.5) + 0.05 * np.abs(n1); on = sstep(0.42, 0.62, vnoise(X * 0.9 + 5, Z * 0.9 + Y, sd + 61))
        e = -n1 * 0.050 + (1 - bed) * 0.018 + sstep(0.028, 0.0, ck) * on * 0.040
        if vein is not None: e = e + vein(q) * 0.030
        d = d.copy(); d[near] += e * chips; return d
    V, F = wk.march(g, lo, hi, fine); me = bpy.data.meshes.new('fine'); me.vertices.add(len(V)); at = me.attributes.new('vein', 'FLOAT', 'POINT'); at.data.foreach_set('value', (vein(V) if vein is not None else np.zeros(len(V), np.float32)).astype(np.float32))
    m4 = np.array(M); V2 = V @ m4[:3, :3].T + m4[:3, 3]; me.vertices.foreach_set('co', V2.astype(np.float32).reshape(-1)); F = F[:, ::-1]; me.loops.add(len(F) * 3); me.loops.foreach_set('vertex_index', F.reshape(-1).astype(np.int32)); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(len(F), dtype=np.int32) * 3); me.polygons.foreach_set('loop_total', np.full(len(F), 3, np.int32)); me.uv_layers.new(name='par'); me.update(calc_edges=True); me.validate()
    me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); me.materials.append(mat or cr); h = bpy.data.objects.new('fine', me); bpy.context.scene.collection.objects.link(h); kit.HI.append(h); print('fine', len(F), flush=True); return o


def crystal(c, r, h, bone, n=6, seed=1, mat=None, dirn=(0, 0, 1), team=1):
    """A grown crystal: uneven sides, one long point, a short broken one beneath."""
    rn = random.Random(seed); k = [rn.uniform(0.80, 1.16) for _ in range(n)]; a0 = rn.uniform(0, 6); da = [rn.uniform(-0.16, 0.16) for _ in range(n)]; V = [Vector((0, 0, -h * 0.42))]
    for z, s in ((-0.20, 0.80), (0.10, 1.0), (0.24, 0.78)):
        for i in range(n): a = a0 + TAU * i / n + da[i]; V.append(Vector((math.cos(a) * r * s * k[i], math.sin(a) * r * s * k[i], h * (z + (rn.uniform(-0.05, 0.05) if z > 0.2 else 0)))))
    V.append(Vector((r * 0.12, -r * 0.08, h * 0.58))); F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]
    for j in range(2):
        for i in range(n): a, b = 1 + j * n + i, 1 + j * n + (i + 1) % n; F.append((a, b, b + n, a + n))
    F += [(1 + 2 * n + i, 1 + 2 * n + (i + 1) % n, 1 + 3 * n) for i in range(n)]
    q = Vector((0, 0, 1)).rotation_difference(Vector(dirn).normalized()).to_matrix().to_4x4(); return part(V, F, mat or sig, bone=bone, team=team, flat=True, M=TR(*c) @ q, bevel=0.014)


def cluster(at, seed, n=5, r=0.10, h=0.5, spread=0.55, out=(0, 0)):
    rn = random.Random(seed)
    for i in range(n):
        a = rn.uniform(0, TAU); q = rn.uniform(0, 1); d = (math.cos(a) * spread * q + out[0], math.sin(a) * spread * q + out[1], 1.0); hh = h * (1.1 - 0.6 * q) * rn.uniform(0.8, 1.15)
        crystal((at[0] + math.cos(a) * r * 1.5 * q, at[1] + math.sin(a) * r * 1.5 * q, at[2] + hh * 0.32), r * (1.1 - 0.4 * q) * rn.uniform(0.8, 1.2), hh, 'body', n=5, seed=seed * 9 + i, mat=sg2 if i % 2 else sig, dirn=d)


def vine(pts, r0, r1, seed, steps=20, n=8):
    s = seed * 1.7; tube([Vector(p) for p in pts], lambda t: r0 + (r1 - r0) * t ** 0.8, bk, n=n, steps=steps, bone='body', fn=lambda a, t: 1 + 0.16 * math.sin(a * 3 + t * 14 + s) + 0.10 * math.sin(a * 5 - t * 23 + s * 2) + 0.10 * math.sin(t * 31 + s))


def around(n, fn, turn=0.0):
    for i in range(n):
        k = len(PARTS); fn(i); M = RT(turn + TAU * i / n)
        for o in PARTS[k:]: o.data.transform(M)


def leaves(L, seed):
    """Single leaves: L of (place, facing, way, length, width). Each a folded blade on the shared painted leaf."""
    rn = random.Random(seed); V, F, U = [], [], []
    for p, n, t, l, w in L:
        p, n, t = Vector(p), Vector(n).normalized(), Vector(t); t = (t - n * t.dot(n)).normalized(); b = n.cross(t); k = len(V); c = rn.randrange(kit.LEAFS); V += [p, p + t * l * 0.42 + b * w + n * l * 0.05, p + t * l - n * l * 0.16, p + t * l * 0.42 - b * w + n * l * 0.05, p + t * l * 0.45 - n * l * 0.03]; q = [(0, 0), (1, .42), (0, 1), (-1, .42), (0, .45)]
        for f in ((1, 0, 4), (2, 1, 4), (3, 2, 4), (0, 3, 4)): F.append(tuple(k + i for i in f)); U += [kit.cell(c, *q[i]) for i in f]
    o = part(V, F, lf, bone='body', par=U, angle=180); o['leafy'] = 1; return o


def tufts(L, seed):
    """Low crowns of leaves that spill over the stone."""
    rn = random.Random(seed); out = []
    for x, y, z, s in L:
        for i in range(int(16 + 26 * s)):
            a = i * 2.39996 + rn.uniform(-.3, .3); q = math.sqrt((i + 0.5) / (16 + 26 * s)); d = Vector((math.cos(a), math.sin(a), 0)); h = 0.62 * (1 - q * q) + 0.05; out.append((Vector((x, y, z)) + d * s * q * 0.75 + Vector((0, 0, s * h)), d * (0.25 + q) + Vector((0, 0, 1.0)), d + Vector((rn.uniform(-.5, .5), rn.uniform(-.5, .5), -0.25 - 0.5 * q)), (0.26 + 0.16 * s) * rn.uniform(.75, 1.25), (0.085 + 0.05 * s) * rn.uniform(.8, 1.2)))
    leaves(out, seed)


def ivy(L):
    """Strands of leaves that fall from the shoulders and lie on the stone."""
    rn = random.Random(5); out = []
    for i, (x, y, z, h) in enumerate(L):
        a = math.atan2(y, x); ox, oy = math.cos(a), math.sin(a); n = int(h / 0.115); q = [(x + ox * (0.10 + 0.22 * math.sin(min(1, t * 1.2) * 1.4)) - oy * 0.10 * math.sin(t * 5 + i), y + oy * (0.10 + 0.22 * math.sin(min(1, t * 1.2) * 1.4)) + ox * 0.10 * math.sin(t * 5 + i), z - h * t) for t in [k / 7 for k in range(8)]]
        tube([Vector(p) for p in q], lambda t: 0.022 * (1 - 0.6 * t), bk, n=4, steps=9, bone='body')
        for k in range(n):
            t = (k + 0.5) / n; f = t * 7; j = min(6, int(f)); p = Vector(q[j]).lerp(Vector(q[j + 1]), f - j); s = (0.30 - 0.11 * t) * rn.uniform(0.8, 1.2)
            for sd in (1, -1): b = Vector((-oy, ox, 0)) * sd; out.append((p, Vector((ox, oy, 0.35)) + b * rn.uniform(-.2, .3), b * rn.uniform(0.6, 1.1) + Vector((ox * 0.15, oy * 0.15, -rn.uniform(0.5, 1.0))), s, s * 0.34))
    leaves(out, 6)


def owl(M=Matrix(), res=0.040, tris=9200):
    """The Watcher: a great owl the forest grew out of one standing stone. Sculpted as one field, then thinned."""
    from wk import vnoise, fbm, sstep
    L = lambda q, c, r: (np.sqrt((((q - np.array(c, np.float32)) / np.array(r, np.float32)) ** 2).sum(-1)) - 1) * min(r)
    def sm(a, b, k): h = np.maximum(k - np.abs(a - b), 0) / k; return np.minimum(a, b) - h * h * k * 0.25
    def sx(a, b, k): return -sm(-a, -b, k)
    def rotx(P, a, c): q = P - np.array(c, np.float32); y, z = q[..., 1].copy(), q[..., 2].copy(); q = q.copy(); q[..., 1] = y * math.cos(a) + z * math.sin(a); q[..., 2] = -y * math.sin(a) + z * math.cos(a); return q
    def cone(q, pts, r):
        d = np.full(q.shape[:-1], 1e9, np.float32); n = len(pts) - 1; A = np.array(pts, np.float32)
        for i in range(n):
            ab = A[i + 1] - A[i]; t = np.clip(((q - A[i]) @ ab) / (ab @ ab), 0, 1); rr = r((i + t) / n); d = np.minimum(d, np.sqrt(((q - A[i] - t[..., None] * ab) ** 2).sum(-1)) - rr)
        return d
    HC = (0, -0.10, 3.02); HT = -0.30                                              # the head looks up a little, to meet the eye above
    def f(P):
        P = np.asarray(P, np.float32); x, y, z = P[..., 0], P[..., 1], P[..., 2]; ax = np.abs(x)
        w1 = vnoise(x * 1.1 + z * 0.8, y * 1.1 - z * 0.5, 3) - 0.5; w2 = vnoise(y * 1.7 - z, x * 1.6 + 7, 8) - 0.5
        # body: broad at the shoulders, heavy at the foot
        b = L(P, (0, 0.10, 1.55), (0.98, 0.86, 1.72)); b = sm(b, L(P, (0, 0.05, 0.40), (1.05, 0.98, 0.72)), 0.4)
        # chest: rows of stone feathers, each a rounded tile under the last
        rz = (z + 0.10 * ax * ax) / 0.27; k = np.floor(rz); u = x / 0.32 + 0.5 * (k % 2); fu = np.abs(u - np.floor(u) - 0.5) * 2; fz = rz - k; edge = fz - 0.55 * fu ** 2 - 0.05; tile = sstep(-0.10, 0.16, edge) * (1 - 0.75 * np.clip(fz, 0, 1)); fr = sstep(-0.18, -0.50, y) * sstep(0.95, 0.60, ax) * sstep(0.62, 0.9, z) * sstep(2.55, 2.3, z); b = b - fr * (0.120 * tile - 0.045)
        # wings: four long slabs folded over each other
        for i, (lo, out, yy, w) in enumerate(((0.74, 0.98, -0.34, 0.30), (0.46, 1.08, 0.04, 0.33), (0.24, 1.06, 0.44, 0.35), (0.50, 0.78, 0.80, 0.34))):
            t = np.clip((z - lo) / (2.62 - lo), 0, 1); cx = out + 0.20 * (1 - t) ** 1.4 - 0.16 * t ** 3 + w1 * 0.05; cy = yy + 0.16 * (1 - t) - 0.10 * t; ang = 0.42 * (yy - 0.10); dx = (ax - cx) * math.cos(ang) + (y - cy) * math.sin(ang); dy = -(ax - cx) * math.sin(ang) + (y - cy) * math.cos(ang)
            hw = w * np.sqrt(np.clip(np.minimum(1, (z - lo) / 0.50), 0, 1)) * (1 - 0.30 * t ** 4) + 0.02; q = np.stack([np.abs(dx) - 0.115 - 0.05 * t, np.abs(dy) - hw, np.maximum(lo - z, z - 2.70)], -1); s = np.minimum(q.max(-1), 0) + np.sqrt((np.maximum(q, 0) ** 2).sum(-1)) - 0.05
            s = s + (0.045 * sstep(0.05, 0.0, np.abs(dy)) + 0.050 * sstep(0.35, 0.8, np.abs(((z + np.abs(dy) * 1.1) / 0.20) % 1 - 0.5) * 2)) * (dx > 0); b = sm(b, s, 0.035)
        # shoulders
        sh = np.sqrt(((np.stack([ax - 0.80, y - 0.12, (z - 2.50) * 1.25], -1)) ** 2).sum(-1)) - 0.44; b = sm(b, sh, 0.12)
        # head
        q = rotx(P, HT, HC); qa = np.abs(q[..., 0]); h = L(q, (0, 0.02, 0.08), (0.98, 0.82, 0.72)); Q = np.stack([qa, q[..., 1], q[..., 2]], -1)
        # two round face plates with a raised rim and rings cut in them
        rr = np.sqrt((qa - 0.40) ** 2 + (q[..., 2] - 0.05) ** 2); front = sstep(-0.25, -0.5, q[..., 1]); plate = np.maximum(np.abs(q[..., 1] + 0.66) - 0.17, rr - 0.50); h = sm(h, plate, 0.05); h = np.maximum(h, -np.maximum(rr - 0.405 + 0.012 * np.cos(rr * 60), -(q[..., 1] + 0.745) - 0.30)); h = h + front * 0.018 * np.cos(rr * 58) * sstep(0.42, 0.36, rr) * sstep(0.16, 0.22, rr)
        # the brow sweeps from the beak out into two great horns
        h = sm(h, cone(Q, [(0.03, -0.92, 0.00), (0.36, -0.90, 0.50), (0.80, -0.66, 0.80), (1.16, -0.34, 1.16), (1.34, -0.06, 1.62)], lambda t: 0.150 + 0.13 * np.sin(np.clip(t * 1.10, 0, 1) * PI) - 0.115 * t), 0.09)
        # beak
        bz = q[..., 2] + 0.16; bk_ = np.maximum(np.abs(q[..., 0]) * 0.92 + np.maximum(0, -bz) * 0.30 - 0.155, np.maximum(-(q[..., 1] + 1.08) - 0.45 * bz * (bz < 0), np.abs(bz + 0.06) - 0.30)); bk_ = np.maximum(bk_, q[..., 1] + 0.5); h = sm(h, bk_, 0.05)
        # weather: a few broken faces, beds, cracks, grain
        for n, o in (((0.62, 0.62, 0.48), 1.98), ((-0.75, 0.50, 0.42), 1.93), ((0.30, 0.86, -0.1), 0.98), ((-0.35, 0.80, 0.48), 2.10)): n = np.array(n, np.float32); n /= np.linalg.norm(n); b = sx(b, P @ n - o + w2 * 0.10, 0.05)
        for n, o in (((0.80, 0.10, 0.55), 1.72), ((-0.35, 0.20, 0.92), 1.10), ((-0.9, 0.3, 0.40), 0.35)): n = np.array(n, np.float32); n /= np.linalg.norm(n); c = np.abs(P @ n - o + w2 * 0.30 + w1 * 0.25) - 0.030 * sstep(-0.2, 0.2, w1); b = np.maximum(b, np.minimum(-c, 0.055))
        d = sm(b, h, 0.10)
        # talons
        for i in range(3): c = 0.26 + 0.24 * i; d = sm(d, cone(np.stack([ax, y, z], -1), [(0.46 + (c - 0.5) * 0.4, -0.62, 0.42), (c, -1.06, 0.26), (c + (c - 0.5) * 0.15, -1.32, 0.02)], lambda t: 0.155 - 0.075 * t), 0.05)
        return d + (fbm(x * 2.2 + z * 1.4, y * 2.2 - z * 1.1, 1.0, 4, 17) - 0.5) * 0.060
    big = tris > 4000
    hew(f, (-1.85, -1.75, -0.25), (1.85, 1.55, 5.15), res, 0.021 if big else 0.035, tris, M, vein=(lambda P: veins(P, 12, (0, -0.95, 1.9), 2.6)) if big else None, sd=3)
    hm = M @ TR(*HC) @ RT(-HT, 'X'); big = tris > 4000
    for s in (1, -1): ball((0.40 * s, -0.56, 0.05), (0.265, 0.215, 0.265), eg, n=22 if big else 12, m=14 if big else 7, bone='body', team=1, M=hm); ball((0.40 * s, -0.725, 0.05), (0.115, 0.085, 0.135), plain('pupil', '#0b1210', rgh=0.2), n=14 if big else 8, m=9 if big else 5, bone='body', M=hm)


def blade_(at, a, L, w, mat):
    BL.append((Vector(at) - Vector((math.cos(a), math.sin(a), 0)) * L * 0.5, (0.22 * math.cos(a + 1), 0.22 * math.sin(a + 1), 1), (math.cos(a), math.sin(a), 0), L, w * 0.5))
BL = []


def horns(L):
    """Great curved stones that stand round the nest, bedded and chipped, one field for each."""
    from wk import vnoise, fbm, sstep
    for a, k, sd in L:
        A = np.array([(1.95, 0, -0.3), (2.42, 0, 0.55), (2.52, 0, 1.45), (2.25, 0, 2.35), (1.66, 0, 3.05), (1.12, 0, 3.42)], np.float32) * np.array([1, 1, k], np.float32)
        def f(P):
            P = np.asarray(P, np.float32); d = np.full(P.shape[:-1], 1e9, np.float32); T = np.zeros_like(d)
            for i in range(5):
                ab = A[i + 1] - A[i]; t = np.clip(((P - A[i]) @ ab) / (ab @ ab), 0, 1); u = (i + t) / 5; q = P - A[i] - t[..., None] * ab; nn = ab / np.linalg.norm(ab); sx_ = q @ np.array([nn[2], 0, -nn[0]], np.float32); sy_ = q[..., 1] * 0.74 + 0.10 * u * math.sin(sd); e = np.maximum.reduce([sx_ * math.cos(g_) + sy_ * math.sin(g_) for g_ in (0.25 + sd, 1.45 + sd, 2.62 + sd, 3.95 + sd, 5.10 + sd)]); e = np.maximum(e * 1.12, np.abs(q @ nn) - 0.30) - (0.47 - 0.41 * u ** 1.15); T = np.where(e < d, u, T); d = np.minimum(d, e)
            w = vnoise(P[..., 0] * 1.4 + P[..., 2], P[..., 1] * 1.5 - P[..., 2] * 0.6, sd) - 0.5; b = T * 8.5 + w * 0.9; fr = b - np.floor(b); d = d - 0.075 * (1 - T * 0.5) * (sstep(0, 0.10, fr) - fr)
            return d + (fbm(P[..., 0] * 2.4 + P[..., 2], P[..., 1] * 2.4 - P[..., 2], 1.0, 4, sd + 5) - 0.5) * 0.09
        hew(f, (0.8, -0.95, -0.4), (3.2, 0.95, 3.65), 0.050, 0.024, 1300, RT(a), vein=lambda P, s_=sd: veins(P, s_ + 20, (1.9, 0, 1.6), 2.4, 1.2), sd=sd)


cr = crag('crag'); crd = crag('cragd', warm='#857f6b', cool='#56666a', scale=1.2, moss=0.56)
if what == 'tower':
    bones += [('top', 'body', (0, 0, 4.72)), ('ring', 'body', (0, 0, 4.72))]
    owl()
    crystal((0, -0.80, 1.98), 0.20, 0.74, 'body', n=6, seed=4, dirn=(0, -0.10, 1))
    # broken boulders round the foot, and roots over them
    for sd, sz, at, yw in ((5, (0.95, 0.8, 0.85), (1.35, 0.62, 0), 0.7), (8, (0.85, 0.95, 0.66), (-1.28, 0.75, 0), 1.9), (9, (0.8, 0.7, 0.60), (1.30, -0.62, 0), 0.2), (15, (0.75, 0.7, 0.50), (-1.32, -0.55, 0), 2.4), (19, (0.9, 0.7, 0.62), (0.15, 1.35, 0), 1.1)): slab(sd, sz, at, yw, 0, 0.1, tris=230, sink=0.22)
    for k, (x, y, h) in enumerate(((1.62, 0.30, 1.15), (1.10, 1.25, 1.5), (-0.25, 1.62, 1.8), (-1.15, 1.20, 1.3), (-1.68, 0.05, 0.9), (1.45, -0.95, 0.5), (-1.42, -0.95, 0.45))):
        q = 0.62 + 0.05 * math.sin(k * 3); j = 0.18 * math.cos(k * 2.1); vine([(x * 1.35 - y * j, y * 1.35 + x * j, -0.07), (x * 1.08, y * 1.08, 0.10), (x * 0.86, y * 0.86, 0.24 + h * 0.2), (x * q + y * 0.10, y * q - x * 0.10, h * 0.66), (x * q * 0.94 - y * 0.08, y * q * 0.94 + x * 0.08, h)], 0.115, 0.03, k + 1, 14, 6)
    # moss on the crown and shoulders, ferns, hanging strands
    tufts([(0.0, 0.10, 3.70, .42), (0.34, 0.42, 3.55, .30), (-0.40, 0.36, 3.55, .30), (0.84, 0.24, 2.78, .28), (-0.86, 0.26, 2.78, .30), (1.30, .50, 2.05, .18), (-1.30, .46, 1.80, .18)], 40)
    ivy(((1.02, -0.02, 2.62, 1.5), (0.92, 0.55, 2.7, 1.9), (0.30, 0.98, 2.95, 2.2), (-0.45, 0.95, 2.9, 1.7), (-0.98, 0.42, 2.7, 1.4), (-1.04, -0.10, 2.55, 0.9), (0.72, -0.50, 2.55, 0.55)))
    tufts([(1.75, 0.35, .25, .34), (-1.62, -0.10, .22, .36), (0.55, 1.62, .22, .30), (-0.75, 1.45, .2, .30), (1.05, -1.25, .12, .24)], 60)
    cluster((1.62, 0.95, 0.30), 3, 4, 0.11, 0.62, out=(0.4, 0.3)); cluster((-1.70, 0.62, 0.25), 4, 4, 0.10, 0.52, out=(-0.4, 0.2))
    crystal((0, 0.05, 4.72), 0.36, 1.35, 'top', n=6, seed=2)
    for i in range(4): a = TAU * i / 4 + 0.4; crystal((math.cos(a) * 0.60, math.sin(a) * 0.60 + 0.05, 4.72 + 0.10 * (i % 2)), 0.070, 0.32, 'ring', n=5, seed=20 + i, mat=sg2)
    tr, lo = 15500, 7000
else:
    # the Nest: a stone mound, a ring of woven branches, the great egg the Watchers keep
    bones += [('top', 'body', (0, 0, 2.55)), ('ring', 'body', (0, 0, 2.3)), ('ring2', 'body', (0, 0, 3.3))]
    slab(71, (4.1, 3.9, 1.05), (0, 0, 0), 0.4, 0, 0, tris=700, sink=0.42)
    F0 = -PI / 2; horns([(PI / 2, 1.16, 3), (PI / 2 + 0.98, 1.02, 4), (PI / 2 - 0.98, 1.05, 6), (PI / 2 + 1.92, 0.80, 7), (PI / 2 - 1.92, 0.76, 9)])
    rn = random.Random(12)
    for i in range(54):
        a = TAU * i / 54 * 3 + rn.uniform(-0.2, 0.2); L = rn.uniform(0.9, 1.5); lv = i / 54; R0 = 1.42 + 0.26 * lv + rn.uniform(-0.10, 0.10); z0 = 0.62 + 0.72 * lv; dz = rn.uniform(-0.24, 0.24); w = rn.uniform(-0.16, 0.16)
        tube([(math.cos(a + (t - 0.5) * L) * (R0 + w * (t - 0.5) * 2 + (0.30 * max(0, t - 0.75) if i % 4 == 0 else 0)), math.sin(a + (t - 0.5) * L) * (R0 + w * (t - 0.5) * 2 + (0.30 * max(0, t - 0.75) if i % 4 == 0 else 0)), z0 + dz * (t - 0.5) * 2) for t in (0, 0.25, 0.5, 0.75, 1)], lambda t, q=rn.uniform(0.055, 0.10): q * (1.0 - 0.45 * abs(t - 0.4)), bk, n=5, steps=7, bone='body')
    ball((0, 0, 0.62), (1.42, 1.42, 0.26), ld, n=20, m=7, bone='body')
    for i in range(120):                                                          # the bed: last year's leaves, laid in rings
        q = math.sqrt((i + 0.5) / 120); a = i * 2.39996; h_ = 0.86 + 0.34 * q ** 3; blade_((math.cos(a) * 1.30 * q, math.sin(a) * 1.30 * q, h_), a + rn.uniform(-0.5, 0.5), 0.42, 0.20, (lf, dry, ld, ms, dry)[(i * 7) % 5])
    leaves(BL, 9)
    # the egg: cut like a crystal
    N = 9; V = [Vector((0, 0, -1.02))]
    for k, (z, q) in enumerate(((-0.78, 0.52), (-0.28, 0.86), (0.28, 0.80), (0.78, 0.50))):
        for i in range(N): a = TAU * (i + 0.5 * (k % 2)) / N; V.append(Vector((math.cos(a) * q, math.sin(a) * q, z)))
    V.append(Vector((0, 0, 1.18))); Fc = [(0, 1 + (i + 1) % N, 1 + i) for i in range(N)]
    for k in range(3):
        for i in range(N):
            A, B, C, D = 1 + k * N + i, 1 + k * N + (i + 1) % N, 1 + (k + 1) * N + i, 1 + (k + 1) * N + (i + 1) % N
            Fc += [(A, B, C), (B, D, C)] if k % 2 else [(A, B, D), (A, D, C)]
    Fc += [(1 + 3 * N + i, 1 + 3 * N + (i + 1) % N, 1 + 4 * N) for i in range(N)]
    part(V, Fc, egg, bone='top', team=1, flat=True, M=TR(0, 0, 2.12) @ SC(1.02, 1.02, 1.16), bevel=0.02)
    for i in range(6): a = TAU * i / 6; crystal((math.cos(a) * 1.28, math.sin(a) * 1.28, 2.2 + .22 * (i % 2)), 0.075, 0.36, 'ring', n=5, seed=50 + i, mat=sg2)
    for i in range(3): a = TAU * i / 3 + .7; crystal((math.cos(a) * .82, math.sin(a) * .82, 3.42), 0.06, 0.28, 'ring2', n=5, seed=70 + i, mat=sg2)
    # two young Watchers by the way in
    for s_ in (1, -1): slab(80 + s_, (1.0, 0.95, 0.85), (1.42 * s_, -1.95, 0), 0.5 * s_, 0, 0, tris=260, sink=0.25); owl(TR(1.42 * s_, -1.95, 0.52) @ RT(0.42 * s_) @ SC(0.34, 0.34, 0.34), 0.075, 1100)
    for k, a in enumerate((-2.75, -0.35, 0.95, 2.2, 3.0)): x, y = math.cos(a), math.sin(a); vine([(x * 3.1 - y * .3, y * 3.1 + x * .3, -0.07), (x * 2.5, y * 2.5, 0.16), (x * 1.95 + y * .15, y * 1.95 - x * .15, 0.55), (x * 1.66, y * 1.66, 1.05), (x * 1.55 - y * .4, y * 1.55 + x * .4, 1.35)], 0.17, 0.05, k + 7, 14, 6)
    for i in range(5): a = PI / 2 + (i - 2) * 1.02 + 0.5; cluster((math.cos(a) * 2.35, math.sin(a) * 2.35, 0.25), 30 + i, 3, 0.12, 0.66, out=(math.cos(a) * .5, math.sin(a) * .5))
    tufts([(math.cos(a) * 2.75, math.sin(a) * 2.75, .20, .38) for a in (0.0, 1.05, 2.1, 3.2, 4.2, 5.3)] + [(math.cos(a) * 1.72, math.sin(a) * 1.72, 1.32, .26) for a in (0.5, 1.9, 3.4, 4.5, 5.6)], 90)
    ivy([(math.cos(a) * 2.6, math.sin(a) * 2.6, 1.75, 1.2) for a in (PI / 2 - 0.1, PI / 2 + 0.9, PI / 2 - 1.05, PI / 2 + 1.85)])
    tr, lo = 16500, 7000

# a little bigger than life, so it stands over a fight
if 1:
    S = SC(1.12, 1.12, 1.12)
    for o in PARTS + kit.HI: o.data.transform(S)
    bones = [(n, p, tuple(c * 1.12 for c in q)) for n, p, q in bones]
kit.BASE_BONES.clear()
finish('maps/rootwild_' + what, bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='still'), tris=tr, low=lo)
