"""What the game needs besides the pictures: rough shapes to hang them on, every plant as a card, and where water and grass lie.
python export.py  ->  $OUTDIR/shape.npz + shape.json (gather.py packs them with the pictures)."""
from wk import *
import scene, place, flora, json
from mathutils.bvhtree import BVHTree
OUT = os.environ.get('OUTDIR', '/tmp/work/bake'); FACES = int(os.environ.get('FACES', 110))
P48 = math.radians(48); TOEYE = np.array([-math.cos(P48) * math.sqrt(.5), -math.cos(P48) * math.sqrt(.5), math.sin(P48)])


def whole_ones(V, F):
    """Without the crumbs."""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    m = len(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); _, l = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (m, m)), directed=False); c = np.bincount(l); return V, F[c[l[F[:, 0]]] > m * 0.04]


def slim(V, F, n):
    o = mesh('d', V, F, smooth=False); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / len(F); g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); g.calc_loop_triangles(); a = np.empty(len(g.vertices) * 3, np.float32); g.vertices.foreach_get('co', a); t = np.empty(len(g.loop_triangles) * 3, np.int32); g.loop_triangles.foreach_get('vertices', t); bpy.data.objects.remove(o); return a.reshape(-1, 3), t.reshape(-1, 3)


def rough(k, s, res=0.085):
    a = dict(scene.KIND[k]); size = a.pop('size'); V, F = march(rock_field(1000 * k + s * 7 + 3, size, freq=1.6, **{**a, 'cuts': 0, 'rough': 0, 'strata': 0}), (-0.9, -0.9, -0.95), (0.9, 0.9, 1.05), res); V[:, 2] += size[2] * 0.5; return V, F


def normals(V, F):
    n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, i], n) for i in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9), n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)


def build():
    """The land as squares and the trunks as bark-wound tubes; the rocks only as they throw shade."""
    reset(1); S = scene.shapes(); L = [q for q in place.rocks() if q['k'] != 4]; low = {}; rock = []
    for q in L:
        k = (q['k'], q['s'])
        if k not in low: Z = np.load('/tmp/work/w/great_%s.npz' % scene.great.NAMES[k[1]]) if k[0] == 5 else None; low[k] = slim(*whole_ones(*rough(*k)), 60) if Z is None else (Z['v'], Z['f'])
        V, F = low[k]; A = scene.pose(q); rock.append((V @ A[:, :3].T + A[:, 3], F, 1))
    r = 0.8; x0, x1, z0, z1 = -62, 62, -31, 31; w, h = int(round((x1 - x0) / r)) + 1, int(round((z1 - z0) / r)) + 1; X, Z = np.meshgrid(x0 + np.arange(w) * r, z0 + np.arange(h) * r); f = place.free_at(X, Z); Y = place.land(X, Z) + np.where(f < -0.1, 0.06, -0.05) - 0.26 * sstep(-0.1, 0.4, place.samp(place.WET, X.ravel(), Z.ravel()).reshape(X.shape)) * (place.land(X, Z) < 0.35); i = np.arange(w * h).reshape(h, w); c = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); c = c[f.ravel()[c].min(1) < -0.02]
    V = np.stack([X, -Z, Y], -1).reshape(-1, 3).astype(np.float32); u, inv = np.unique(c, return_inverse=True); c = inv.reshape(-1, 4)
    # a corner whose middle lies on the short way across keeps ridges sharp
    a, b = np.abs(V[u][c[:, 0], 2] - V[u][c[:, 2], 2]), np.abs(V[u][c[:, 1], 2] - V[u][c[:, 3], 2]); t = np.where((a <= b)[:, None], c[:, [0, 1, 2, 0, 2, 3]], c[:, [0, 1, 3, 1, 2, 3]]).reshape(-1, 3); land = (V[u], t, 0); say('land', len(t))
    P, T = place.plants(L, S); wood = []
    for q in T: q['land'] = lambda x, z: float(place.land(x, z)); v, t, uv = flora.bark(q, 9 if q['r'] > 0.3 else 7, 8); wood.append((v, t, uv))
    for i, (C, R) in enumerate(place.creep(L, S)): v, t, uv = flora.tube(np.stack([C[:, 0], -C[:, 2], C[:, 1]], 1), R, 6, i, 0.12, uv=True); wood.append((v, t, uv))
    say('trunks', len(T), sum(len(t) for _, t, _ in wood)); return land, rock, wood, P, L, S


def shade(L, S, P, wood):
    """For every spot: up to which height the rocks keep the sun off, up to which height leaves do, and how much sky it sees."""
    from scipy import ndimage as ndi
    R = place.RES; H = place.tops(L, S)[0]; X, Z = place.XX, place.ZZ; G = np.zeros_like(H); d = np.array([-0.85, -0.50]); tan = 1.18 / np.linalg.norm(d); d = d / np.linalg.norm(d)
    for q in P:
        sx, sy = place.SIZE[q['kind']]; tree = q['kind'] in ('crown', 'palm'); r = sx * q['s'] * (0.92 if tree else 0.7); i0, i1 = int((q['x'] - r - place.BX[0]) * R), int((q['x'] + r - place.BX[0]) * R) + 2; j0, j1 = int((q['z'] - r - place.BX[2]) * R), int((q['z'] + r - place.BX[2]) * R) + 2; sl = np.s_[max(0, j0):max(0, j1), max(0, i0):max(0, i1)]; e = np.hypot(X[sl] - q['x'], Z[sl] - q['z']) / r
        G[sl] = np.maximum(G[sl], np.where(e < 1, q['y'] + sy * q['s'] * (0.55 if tree else 0.75) * np.sqrt(np.maximum(0, 1 - e * e)), 0))
    def cast(A):
        o = np.zeros_like(A)
        for t in np.arange(0.35, 15, 0.25): o = np.maximum(o, place.samp(A, (X + d[0] * t).ravel(), (Z + d[1] * t).ravel()).reshape(A.shape) - t * tan)
        return ndi.gaussian_filter(np.maximum(0, o), 0.6)
    top = np.maximum(H, G * 0.8); land = place.land(X, Z); sky = np.zeros_like(H); n = 12
    for k in range(n):
        a = TAU * (k + .5) / n; hz = np.zeros_like(H)
        for t in (0.5, 1.0, 1.6, 2.4, 3.4, 4.8, 6.5): hz = np.maximum(hz, (place.samp(top, (X + math.cos(a) * t).ravel(), (Z + math.sin(a) * t).ravel()).reshape(H.shape) - np.maximum(0, land)) / t)
        sky += 1 / (1 + hz * hz) / n
    return cast(H), cast(G), np.clip(ndi.gaussian_filter(sky, 0.8), 0, 1), land


def lit(parts, P):
    """How much sun reaches the four corners of every card."""
    V = np.concatenate([v for v, f, k in parts]); o = np.cumsum([0] + [len(v) for v, f, k in parts]); F = np.concatenate([f + a for (v, f, k), a in zip(parts, o)]); B = BVHTree.FromPolygons(V.tolist(), F.tolist()); r = np.random.default_rng(4)
    R = np.array([math.sqrt(.5), -math.sqrt(.5), 0]); U = np.cross(R, -TOEYE); U *= np.sign(U[2]); C = np.array([(q['x'], -q['z'], q['y']) for q in P]); s = np.array([q['s'] for q in P]); ext = np.array([place.SIZE[q['kind']] for q in P]) * s[:, None]; mid = C + np.array([0, 0, 1.0]) * ext[:, 1:] * np.where(np.array([q['kind'] in ('crown', 'palm') for q in P]), 0.2, 0.42)[:, None]; rad = ext.mean(1) * 0.62; out = np.zeros((len(P), 4), np.float32); n = 7
    for i, q in enumerate(P):
        for c, (a, b) in enumerate(((-1, -1), (1, -1), (-1, 1), (1, 1))):
            v = 0
            for j in range(n):
                p = mid[i] + R * ext[i, 0] * (a * 0.45 + r.uniform(-.35, .35)) + U * ext[i, 1] * (b * 0.35 + r.uniform(-.25, .25)) + TOEYE * 0.25 + SUN * 0.15
                if p[2] < C[i][2] + 0.1: p[2] = C[i][2] + 0.1
                h = B.ray_cast(Vector(p), Vector(SUN))
                if h[0] is not None: continue
                d = mid - p; t = d @ SUN; e = np.sqrt(np.maximum(0, (d * d).sum(1) - t * t)); k = np.where((t > 0.35) & (np.arange(len(P)) != i), np.clip(1 - (e / rad) ** 2, 0, 1), 0); v += float(np.prod(1 - 0.8 * np.sqrt(k)))
            out[i, c] = v / n
    return out


if __name__ == '__main__':
    land, rock, wood, P, L, S = build(); vis = lit(rock + [land] + [(v, t, 2) for v, t, _ in wood], P); say('sun on cards', vis.mean())
    a, b, k, ld = shade(L, S, P, wood); say('shade', a.max(), b.max(), k.mean())
    kinds = sorted({(q['kind'], v) for q in P for v in range(place.VAR[q['kind']])}); ix = {k: i for i, k in enumerate(kinds)}
    C = np.array([(q['x'], q['y'], q['z'], q['s'], ix[q['kind'], q['v']], q['hue'], q['k']) for q in P], np.float32); g = np.random.default_rng(31)
    Q = np.array([(q['k'] * 10 + q['s'], q['x'], q['y'], q['z'], q['yaw'], q['sx'], q['sy'], q['sz'], q['lean'], g.normal(), max(0, float(place.land(q['x'], q['z'])))) for q in L], np.float32)
    up = lambda V: np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1).astype(np.float32); o = np.cumsum([0] + [len(v) for v, _, _ in wood]); WV = np.concatenate([v for v, _, _ in wood]); WF = np.concatenate([t + a for (_, t, _), a in zip(wood, o)]); WU = np.concatenate([u for _, _, u in wood])
    # smooth over the seam too
    fn = np.cross(WV[WF[:, 1]] - WV[WF[:, 0]], WV[WF[:, 2]] - WV[WF[:, 0]]); _, same = np.unique(np.round(WV * 500).astype(np.int64), axis=0, return_inverse=True); same = same.ravel(); N = np.zeros((same.max() + 1, 3)); [np.add.at(N, same[WF[:, i]], fn) for i in range(3)]; N = N[same]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    np.savez(OUT + '/shape.npz', V=up(land[0]), F=land[1].astype(np.uint32), C=C, vis=vis, Q=Q, WV=up(WV), WF=WF.astype(np.uint32), WU=WU, WN=up(N), sr=a.astype(np.float32), sl=b.astype(np.float32), sk=k.astype(np.float32)); json.dump(dict(kinds=kinds), open(OUT + '/shape.json', 'w')); say('land', len(land[1]), 'wood', len(WF), 'rocks', len(Q), 'cards', len(C))
