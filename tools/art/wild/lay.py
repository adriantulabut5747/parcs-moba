"""The shape of the wild map as smooth fields: how far to the nearest wall, where earth, stone, water and grass lie.
Game axes here: x along the lane, z across it (z < 0 is the far side of the picture). Blender: (x, -z, y)."""
import json, math, os
import numpy as np
from scipy import ndimage as ndi

MAP = json.load(open(os.environ.get('MAPJSON', '/tmp/work/map2.json')))
X0, X1, Z0, Z1 = -54.0, 54.0, -20.0, 20.0
CAMF = np.array([0.70710678, -0.70710678])  # away from the eye, on the ground (x, z)
CAMR = np.array([0.70710678, 0.70710678])
PITCH = math.radians(48)
rng = np.random.default_rng


def free_at(x, z):
    """Distance to the wall, the game's own sum, at any points. Positive inside."""
    x, z = np.asarray(x, np.float64), np.asarray(z, np.float64)
    d = np.full(np.broadcast(x, z).shape, 99.0)
    for a, b, c, e, r in MAP['walk']:
        dx, dy = c - a, e - b; l = dx * dx + dy * dy
        t = np.clip(((x - a) * dx + (z - b) * dy) / l, 0, 1) if l else 0
        q = np.hypot(x - a - dx * t, z - b - dy * t) - r
        h = np.clip(0.5 + 0.5 * (q - d) / 1.6, 0, 1)
        d = q + (d - q) * h - 1.6 * h * (1 - h)
    for a, b, r in MAP['rock']:
        d = np.maximum(d, r - np.hypot(x - a, z - b))
    return -d


def _hash(ix, iy, seed):
    n = (ix.astype(np.int64) * 374761393 + iy.astype(np.int64) * 668265263 + seed * 144269511) & 0xFFFFFFFF
    n = ((n ^ (n >> 13)) * 1274126177) & 0xFFFFFFFF
    n = (n ^ (n >> 16)) & 0xFFFFFFFF
    return n / 4294967295.0


def vnoise(x, y, seed=0):
    ix, iy = np.floor(x), np.floor(y); fx, fy = x - ix, y - iy
    u, v = fx * fx * fx * (fx * (fx * 6 - 15) + 10), fy * fy * fy * (fy * (fy * 6 - 15) + 10)
    a, b, c, d = _hash(ix, iy, seed), _hash(ix + 1, iy, seed), _hash(ix, iy + 1, seed), _hash(ix + 1, iy + 1, seed)
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v


def fbm(x, y, f=1.0, oct=4, seed=0, gain=0.5):
    s, a, t = 0.0, 1.0, 0.0
    ca, sa = math.cos(0.6), math.sin(0.6)
    for k in range(oct):
        s = s + a * vnoise(x * f + 17.3 * k, y * f - 9.1 * k, seed + k * 31); t += a; a *= gain; f *= 2.03; x, y = x * ca - y * sa, x * sa + y * ca
    return s / t


def sstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)


def seg(x, z, pts):
    """Distance to a bent line, and how far along it."""
    best = np.full(np.broadcast(x, z).shape, 1e9); at = np.zeros_like(best); L = 0
    for (ax, az), (bx, bz) in zip(pts[:-1], pts[1:]):
        dx, dz = bx - ax, bz - az; l = math.hypot(dx, dz)
        t = np.clip(((x - ax) * dx + (z - az) * dz) / (l * l), 0, 1); d = np.hypot(x - ax - dx * t, z - az - dz * t)
        k = d < best; best = np.where(k, d, best); at = np.where(k, L + t * l, at); L += l
    return best, at


TOWERS = [(-13.4, 0), (-26.6, 0), (13.4, 0), (26.6, 0)]
CORES = [(-40, 0), (40, 0)]
RIVER = [(1.5, -19), (0.6, -14), (-0.9, -8), (0.6, -3), (0.0, 0.5), (-0.7, 4), (0.8, 9), (0.0, 13), (-1.5, 19)]


class Fields:
    """Everything the painter needs, on one grid. res: grid steps a unit."""
    def __init__(s, res=20, box=(X0, X1, Z0, Z1)):
        s.res = res; s.box = box; x0, x1, z0, z1 = box
        s.w, s.h = int(round((x1 - x0) * res)), int(round((z1 - z0) * res))
        x = x0 + (np.arange(s.w) + 0.5) / res; z = z0 + (np.arange(s.h) + 0.5) / res
        X, Z = s.X, s.Z = np.meshgrid(x, z)
        F = s.free = free_at(X, Z)
        n1 = s.n1 = fbm(X, Z, 0.16, 5, 3); n2 = s.n2 = fbm(X, Z, 0.55, 5, 11); n3 = s.n3 = fbm(X, Z, 1.9, 4, 23)
        wob = (n2 - 0.5) * 2.6 + (n3 - 0.5) * 0.9
        # the worn way: down the lane, bending a little, and thinner ones into the pockets
        lane = np.abs(Z - 1.0 * np.sin(X * 0.17 + 0.6) - 0.5 * np.sin(X * 0.41)) - 2.55
        ways = [([(-20.6, 0), (-21.0, -6), (-21.5, -10.5)], 1.1), ([(-21, -11), (-11, -12.4), (-4, -12.8)], 0.8), ([(-31.8, -2), (-31.4, -10)], 1.0), ([(-23, 0), (-23.6, 6), (-24.4, 10.6)], 1.1), ([(-24, 11.4), (-13, 12.4), (-4, 12.8)], 0.8)]
        way = np.full(X.shape, 99.0)
        for p, r in ways:
            for sg in (1, -1): way = np.minimum(way, seg(X, Z, [(a * sg, b * sg) for a, b in p])[0] - r)
        rings = np.full(X.shape, 99.0)
        for a, b, r in [(*t, 2.7) for t in TOWERS] + [(*t, 5.2) for t in CORES]: rings = np.minimum(rings, np.hypot(X - a, Z - b) - r)
        s.rings = rings
        pock = np.full(X.shape, 99.0)
        for a, b, k in MAP['camps'] + MAP['pits']: pock = np.minimum(pock, np.hypot(X - a, (Z - b)) - {1: 2.5, 2: 2.5, 3: 1.9, 4: 2.2, 5: 2.9}[k])
        ed = np.minimum(np.minimum(lane, way), np.minimum(rings, pock)) + wob
        s.dirt = sstep(0.55, -0.55, ed) * sstep(0.0, 0.7, F + (n3 - 0.5) * 0.8)
        s.dirtd = ed
        # the stream, wide in the pits
        rd, _ = seg(X, Z, RIVER); rw = 1.9 + 0.5 * np.sin(Z * 0.9)
        pool = np.minimum(np.hypot(X - 0.4, (Z + 14.0)) - 3.9, np.hypot(X + 0.3, Z - 14.2) - 3.3)
        for a, b, r in ((3.15, -7.55, 1.15), (3.2, 8.75, 1.0)): pool = np.minimum(pool, np.hypot(X - a, Z - b) - r)   # where the little falls come down
        q = np.minimum(rd - rw, pool); q = q + (n2 - 0.5) * 1.3
        s.water = -q  # depth-ish: positive inside the stream, in units from the shore
        br = np.full(X.shape, 99.0)
        for a, b, c, e, r in MAP['brush']:
            br = np.minimum(br, seg(X, Z, [(a, b), (c + 1e-3, e)])[0] - r)
        s.brush = -br
        s.dirt *= sstep(0.0, 0.9, br + 0.2)


if __name__ == '__main__':
    from PIL import Image
    f = Fields(10)
    im = np.stack([f.dirt * 0.6 + 0.1, np.where(f.free > 0, 0.4, 0.05), sstep(0, 0.6, f.water) * 0.9], -1) + (f.brush > 0)[..., None] * np.array([0, 0.3, 0])
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save('/tmp/work/w/fields.png')
