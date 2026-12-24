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
    reset(1); S = scene.shapes(); L = [q for q in place.rocks() if q['k'] != 4]; low = {}; parts = []
    for q in L:
        k = (q['k'], q['s'])
        if k not in low: low[k] = slim(*whole_ones(*rough(*k)), FACES if q['k'] != 2 else FACES * 0.7)
        V, F = low[k]; A = scene.pose(q); W = V @ A[:, :3].T + A[:, 3]; N, n = normals(W, F); W = W + N * 0.13
        # below the land or turned away for good: nobody ever sees it
        g = place.land(W[:, 0], -W[:, 1]); f = place.free_at(W[:, 0], -W[:, 1]); under = W[:, 2] < np.where(f < 0, g - 0.25, -0.02); keep = (n @ TOEYE > -0.42) & ~under[F].all(1); parts.append((W, F[keep], 1))
    say('rocks', len(L), sum(len(f) for _, f, _ in parts))
    # the land, as squares
    r = 1.0; x0, x1, z0, z1 = -62, 62, -36, 28; w, h = int((x1 - x0) / r) + 1, int((z1 - z0) / r) + 1; X, Z = np.meshgrid(x0 + np.arange(w) * r, z0 + np.arange(h) * r); f = place.free_at(X, Z); Y = place.land(X, Z) + np.where(f < -0.1, 0.10, -0.05); i = np.arange(w * h).reshape(h, w); c = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4); ok = (f.ravel()[c].min(1) < -0.02); c = c[ok]
    V = np.stack([X, -Z, Y], -1).reshape(-1, 3).astype(np.float32); u, inv = np.unique(c, return_inverse=True); c = inv.reshape(-1, 4); parts.append((V[u], np.concatenate([c[:, [0, 1, 2]], c[:, [0, 2, 3]]]), 0)); say('land', len(c) * 2)
    P, T = place.plants(L, S); m = 0
    for q in T:
        q['land'] = lambda x, z: float(place.land(x, z)); _, (V, F) = flora.trunk(q); V = np.array(V, np.float32); t = np.array([(p[0], p[a], p[a + 1]) for p in F for a in range(1, len(p) - 1)], np.int32); N, n = normals(V, t); V = V + N * 0.05; keep = n @ TOEYE > -0.42; parts.append((V, t[keep], 2)); m += keep.sum()
    say('trunks', len(T), m)
    return parts, P, L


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
    parts, P, L = build(); vis = lit(parts, P); say('sun on cards', vis.mean())
    V = np.concatenate([v for v, f, k in parts]); o = np.cumsum([0] + [len(v) for v, f, k in parts]); F = np.concatenate([f + a for (v, f, k), a in zip(parts, o)]); u, inv = np.unique(F, return_inverse=True); V = V[u]; F = inv.reshape(-1, 3)
    kinds = sorted({(q['kind'], v) for q in P for v in range(place.VAR[q['kind']])}); ix = {k: i for i, k in enumerate(kinds)}
    C = np.array([(q['x'], q['y'], q['z'], q['s'], ix[q['kind'], q['v']], q['hue'], q['k']) for q in P], np.float32)
    B = place.MAP['brush'] if hasattr(place, 'MAP') else []
    np.savez(OUT + '/shape.npz', V=np.stack([V[:, 0], V[:, 2], -V[:, 1]], 1).astype(np.float32), F=F.astype(np.uint32), C=C, vis=vis); json.dump(dict(kinds=kinds), open(OUT + '/shape.json', 'w')); say('verts', len(V), 'tris', len(F), 'cards', len(C))
