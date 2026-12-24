"""The standing part of the wild map: rock walls, the hill behind, the cliff in front, moss, ferns, bushes, roots. python scene.py x z size [spp]"""
from wk import *
from lay import free_at
import place, flora, ground, great
from multiprocessing import Pool

KIND = [dict(size=(1.0, 1.05, 1.0), sides=6, tilt=0.20, top=0.36, cham=9, strata=0.055, cuts=1, rough=0.014, round_=0.022, cw=0.30), dict(size=(1.0, 1.0, 1.0), sides=6, tilt=0.15, top=0.24, cham=9, strata=0.04, cuts=1, rough=0.012, round_=0.028, cw=0.35),
        dict(size=(1.0, 1.0, 0.8), sides=7, tilt=0.14, top=0.12, cham=6, strata=0.02, cuts=1, rough=0.012, round_=0.04, cw=0.4), dict(size=(0.9, 0.95, 1.15), sides=6, tilt=0.15, top=0.65, cham=11, strata=0.07, cuts=1, rough=0.014, round_=0.02, cw=0.30),
        dict(size=(1.0, 1.0, 1.0), sides=6, tilt=0.2, top=0.3, cham=7, strata=0.0, cuts=0, rough=0.012, round_=0.05)]
NS = 10


def _shape(a):
    k, s, res = a; q = dict(KIND[k]); size = q.pop('size'); V, F = march(rock_field(1000 * k + s * 7 + 3, size, freq=1.6, **q), (-0.8, -0.8, -0.85), (0.8, 0.8, 0.95), res); V[:, 2] += size[2] * 0.5; return k, s, V, F


def shapes(res=0.022, cache='/tmp/work/w/shapes2_%s.npz'):
    p = cache % res
    if not os.path.exists(p):
        with Pool(4) as P: R = P.map(_shape, [(k, s, res if k < 4 else res * 2.2) for k in range(5) for s in range(NS)], chunksize=1)
        np.savez(p, **{'%d_%d_%s' % (k, s, n): a for k, s, V, F in R for n, a in (('v', V), ('f', F))}); say('shapes')
    Z = np.load(p); return {**{(k, s): (Z['%d_%d_v' % (k, s)], Z['%d_%d_f' % (k, s)]) for k in range(5) for s in range(NS)}, **great.fine()}


def pose(q):
    """Rock's own space (unit block standing on 0) to Blender's world. 3x4."""
    c, s = math.cos(-q['yaw']), math.sin(-q['yaw']); R = np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.0]]); S = np.diag([q['sx'], q['sy'], q['sz']]); K = np.eye(3); K[0, 2] = -q['lean'] * 1.0; M = np.zeros((3, 4)); M[:, :3] = R @ K @ S; M[:, 3] = (q['x'], -q['z'], q['y']); return M


def rockmat():
    t = NT('rock'); p = t.pos(); n = t.noise(0.55, 5, 0.6); m = t.noise(2.6, 5, 0.62); f = t.noise(11, 4, 0.6); pt = t.point(); sep = t.n('ShaderNodeSeparateXYZ'); t.put(sep.inputs[0], p); z = sep.outputs[2]
    c = t.mix(t.ramp(n, 0.35, 0.65), srgb('#56666a'), srgb('#7a7d72')); c = t.mix(t.ramp(m, 0.42, 0.7, 0, 0.6), c, srgb('#465358')); c = t.mix(t.ramp(f, 0.52, 0.72, 0, 0.35), c, srgb('#98998a'))
    # rain and age run down the faces
    vec = t.n('ShaderNodeMapping'); t.put(vec.inputs[0], p); vec.inputs['Scale'].default_value = (2.4, 2.4, 0.30); st = t.noise(1.0, 4, 0.6, vec=vec.outputs[0]); c = t.mix(t.ramp(st, 0.5, 0.68, 0, 0.5), c, srgb('#37454a'))
    c = t.mix(t.ramp(pt, 0.515, 0.57, 0, 0.85), c, srgb('#b3b29c')); c = t.mix(t.ramp(pt, 0.485, 0.44, 0, 0.8), c, srgb('#242e30'))
    # moss on what looks up, more low down and in the shade
    nz = t.nz(); mo = t.mul(t.ramp(t.add(nz, t.mul(t.sub(m, 0.5), 0.9)), 0.52, 0.80), t.ramp(t.add(t.noise(0.8, 3), t.mul(t.sub(f, 0.5), 0.25)), 0.36, 0.52)); g = t.mix(t.noise(1.3, 3), srgb('#33521f'), srgb('#7d9438')); c = t.mix(mo, c, g)
    foot = t.mul(t.ramp(t.add(z, t.mul(t.sub(m, 0.5), 0.8)), 0.55, 0.0), 0.75); c = t.mix(foot, c, srgb('#2c3d22'))
    v1 = t.vor(1.5, vec=t.warp(p, 0.5)); v2 = t.vor(4.2, vec=t.warp(p, 0.2)); chis = t.mul(t.sub(1.0, mo), t.add(t.mul(v1, 1.5), t.mul(v2, 0.55))); h = t.add(t.add(t.add(t.mul(m, 0.6), t.mul(f, 0.35)), t.mul(mo, 0.8)), chis); M = t.skin(c, t.mix_f(mo, 0.72, 0.95) if hasattr(t, 'mix_f') else 0.8, t.bump(h, 0.075), spec=0.4); return M


def landmat():
    t = NT('land'); n = t.noise(1.1, 4); f = t.noise(8, 4); nz = t.nz(True); c = t.mix(t.ramp(n, 0.35, 0.65), srgb('#2a3c1a'), srgb('#4a5a26')); c = t.mix(t.ramp(f, 0.5, 0.7, 0, 0.5), c, srgb('#54472c')); c = t.mix(t.ramp(nz, 0.75, 0.5), c, srgb('#4a4030')); return t.skin(c, 0.95, t.bump(t.add(n, t.mul(f, 0.5)), 0.08), spec=0.1)


def stand(box, M, L, pad=3.0, far=True):
    """Puts the rocks and the land into the scene. Returns the rocks used."""
    x0, x1, z0, z1 = box; S = shapes(); keep = [q for q in L if x0 - pad < q['x'] < x1 + pad and z0 - pad < q['z'] < z1 + pad]; me = {}
    for q in keep:
        k = (q['k'], q['s'])
        if k not in me: V, F = S[k]; me[k] = mesh('rk%d_%d' % k, V, F, M['rock'], link=False).data
        o = bpy.data.objects.new('rock', me[k]); P = np.eye(4); P[:3] = pose(q); o.matrix_world = Matrix(P.tolist()); bpy.context.scene.collection.objects.link(o)
    say('rocks', len(keep), len(me))
    # land
    r = 8; w, h = int((x1 - x0 + 2 * pad) * r), int((z1 - z0 + 2 * pad) * r); X, Z = np.meshgrid(x0 - pad + (np.arange(w) + 0.5) / r, z0 - pad + (np.arange(h) + 0.5) / r); Y = place.land(X, Z) + (fbm(X, Z, 1.7, 3, 8) - 0.5) * 0.12 * sstep(-0.1, -0.8, free_at(X, Z)); f = free_at(X, Z)
    i = np.arange(w * h).reshape(h, w); q = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1); ok = (np.minimum(np.minimum(f[:-1, :-1], f[1:, :-1]), np.minimum(f[1:, 1:], f[:-1, 1:])) < 0.02)
    mesh('land', np.stack([X, -Z, Y], -1).reshape(-1, 3), q[ok], M['land']); return keep


def sprout(box, M, L, seed=5, pad=2.0, dens=1.0, rocks=True):
    """Moss tufts, ferns, broad leaves and bushes on the rocks and on the land between them."""
    x0, x1, z0, z1 = box; r = np.random.default_rng(seed); fm = flora.leafmats(); S = shapes(); gm = bpy.data.materials.get('grass') or ground.mats()['grass']
    # points on rocks: look for the tops
    PP, NN = [], []
    for q in L:
        if q['k'] == 4 or not (x0 - pad < q['x'] < x1 + pad and z0 - pad < q['z'] < z1 + pad): continue
        V, F = S[(q['k'], q['s'])]; A = pose(q); a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; n = np.cross(b - a, c - a); W = np.linalg.inv(A[:, :3]).T; n = n @ W.T; ar = np.linalg.norm(n, axis=1) + 1e-12; n = n / ar[:, None]; k = n[:, 2] > 0.45; 
        if not k.any(): continue
        p = ar[k] / ar[k].sum(); m = int(q['sx'] * q['sy'] * 75 * dens); j = r.choice(np.nonzero(k)[0], m, p=p); u = r.random((m, 2)); u = np.where(u.sum(1, keepdims=True) > 1, 1 - u, u); P = a[j] + (b - a)[j] * u[:, :1] + (c - a)[j] * u[:, 1:]; PP.append(P @ A[:, :3].T + A[:, 3]); NN.append(n[j])
    P, N = (np.concatenate(PP), np.concatenate(NN)) if rocks and PP else (np.zeros((0, 3)), np.zeros((0, 3)))
    # and on the land
    G = place.pick((place.XX > x0 - pad) & (place.XX < x1 + pad) & (place.ZZ > z0 - pad) & (place.ZZ < z1 + pad) & (place.FREE < 0.1), 0.24, seed) if False else ground.spread((x0 - pad, x1 + pad, z0 - pad, z1 + pad), 0.13, seed); f = free_at(G[:, 0], G[:, 1]); G = G[(f < 0.05) & (r.random(len(G)) < dens)]; Y = place.land(G[:, 0], G[:, 1]); Q = np.stack([G[:, 0], -G[:, 1], Y - 0.02], 1)
    P = np.concatenate([P, Q]); N = np.concatenate([N, np.tile([0, 0, 1.0], (len(Q), 1))]); onrock = np.arange(len(P)) < len(N) - len(Q)
    n1 = fbm(P[:, 0], P[:, 1], 0.8, 3, 61); n2 = fbm(P[:, 0], P[:, 1], 2.2, 3, 62)
    def rots(k, tip=0.8): c = int(k.sum()); return np.stack([-N[k][:, 1] * tip + r.normal(0, .15, c), N[k][:, 0] * tip + r.normal(0, .15, c), r.uniform(0, TAU, c)], 1)
    tint = lambda c, a, b: np.stack([r.uniform(a, b, c) * r.uniform(0.85, 1.2, c), r.uniform(a, b, c), r.uniform(a, b, c) * r.uniform(0.75, 1.15, c)], 1)
    k = (np.where(onrock, n1 > 0.50, True)) & (r.random(len(P)) < np.where(onrock, 0.75, 0.95)); kinds = [ground.tuft('mt', gm, 70 + i, blades=18, L=(0.10, 0.24), w=0.014, r=0.10) for i in range(5)]; c = int(k.sum()); col = np.stack([r.uniform(0.6, 1.2, c)] * 3, 1) * np.where((n2[k] > 0.52)[:, None], srgb('#7f9a3a'), srgb('#4d7a35')); scatter('mt', P[k], kinds, r.integers(0, 5, c), rots(k), r.uniform(0.7, 1.35, c), col); say('moss tufts', c)
    k = r.random(len(P)) < np.where(onrock, 0.030, 0.045) * sstep(0.42, 0.6, n2) * 1.4; c = int(k.sum()); scatter('fe', P[k], [flora.fern(i, fm['fern'], n=7 + i % 3, L=0.36) for i in range(4)], r.integers(0, 4, c), rots(k, 0.7), r.uniform(0.6, 1.25, c), tint(c, 0.7, 1.15)); say('small ferns', c)


def grove(box, PL, TR, pad=4.0, shown=True):
    """Trees and the plants that stand on their own."""
    x0, x1, z0, z1 = box; fm = flora.leafmats(); O = flora.make(fm); r = np.random.default_rng(3); inside = lambda q: x0 - pad < q['x'] < x1 + pad and z0 - pad < q['z'] < z1 + pad
    PL = [q for q in PL if inside(q)]; TR = [q for q in TR if inside(q)]; keys = sorted(O); ix = {k: i for i, k in enumerate(keys)}
    if PL: scatter('grove', np.array([(q['x'], -q['z'], q['y']) for q in PL]), [O[k] for k in keys], np.array([ix[q['kind'], q['v']] for q in PL]), np.zeros((len(PL), 3)), np.array([q['s'] for q in PL]), np.array([tone(q) for q in PL]))
    for q in TR: q['land'] = lambda x, z: float(place.land(x, z)); (V, F), _ = flora.trunk(q); mesh('trunk', V, F, bpy.data.materials['root'])
    say('grove', len(PL), len(TR)); return O


def tone(q):
    h = q['hue'] * 0.10; return np.array([1 + h * 1.3, 1 + h * 0.4, 1 - h * 0.9]) * (0.92 + 0.10 * math.sin(q['x'] * 3.1 + q['z'] * 1.7))


def mats(): M = ground.mats(); M['rock'] = rockmat(); M['land'] = landmat(); return M


def whole(box, res=12):
    M = mats(); F = ground.Fields(res, box); ground.terrain(F, M); ground.slabs(F, M); ground.rings(F, M); ground.grass(F, M); ground.litter(F, M); ground.roots(F, M); L = place.rocks(); return M, F, L


if __name__ == '__main__':
    x, z, s = (float(v) for v in sys.argv[1:4]); spp = int(sys.argv[4]) if len(sys.argv) > 4 else 32; k = float(os.environ.get('K', 1)); box = (x - s, x + s, max(-27, z - s), min(27, z + s))
    reset(spp); M, F, L = whole(box); stand(box, M, L); sprout(box, M, L); grove(box, *place.plants(L, shapes())); sky(k=0.9); sun(3.2); print(game_eye(x, z, int(1280 * k), int(592 * k))); shoot('/tmp/work/w/%s.png' % os.environ.get('OUT', 's')); say('shot')
