"""Ground you can walk on, made from nothing: every slab, crack, plank, leaf and blade is placed by this script.
python tiles.py crownfall|lanterndeep|rootwild  ->  assets/maps/<map>_t<0-3>_{c,n}.webp  (n: normal x, normal y, roughness)"""
import sys, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ND

N = int(os.environ.get('SIZE', 1024))
U = 8.0  # units a tile covers
PX = N / U
OUT = os.environ.get('ART_OUT', '/home/claude/parcs-moba/assets') + '/maps'
Y, X = np.mgrid[0:N, 0:N].astype(np.float32)
RX, RY = X / PX, Y / PX


def hexc(h):
    h = h.lstrip('#')
    return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], np.float32)


def noise(seed, beta=2.0, lo=1, hi=None, sx=1, sy=1):
    """Repeats at the edges on its own. beta: how much the big shapes rule."""
    r = np.random.default_rng(seed)
    f = np.fft.rfft2(r.standard_normal((N, N)))
    ky = np.fft.fftfreq(N)[:, None] * N * sy
    kx = np.fft.rfftfreq(N)[None] * N * sx
    k = np.sqrt(kx * kx + ky * ky)
    k[0, 0] = 1
    a = k ** (-beta / 2 - 0.5)
    a[k < lo] = 0
    if hi:
        a *= np.exp(-(k / hi) ** 2)
    a[0, 0] = 0
    q = np.fft.irfft2(f * a, s=(N, N)).astype(np.float32)
    return (q - q.mean()) / (q.std() + 1e-9)


def ss(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    if np.ndim(t) == 2 and (np.ndim(a) == 3 or np.ndim(b) == 3 or np.ndim(a) == 1):
        t = t[..., None]
    return a * (1 - t) + b * t


def warp(f, dx, dy):
    o = 0 if f.dtype.kind in 'iu' else 1
    return ND.map_coordinates(f, [Y + dy * PX, X + dx * PX], order=o, mode='grid-wrap').astype(f.dtype)


def blur(f, s):
    return ND.gaussian_filter(f, s * PX, mode='wrap')


def slabs(rects, gap=0.03, rnd=0.06, rag=None):
    """rects: x, y, w, h in units. Distance to the slab's edge (inside positive) and its number."""
    d = np.full((N, N), -9.0, np.float32)
    ident = np.zeros((N, N), np.int32)
    px, py = RX + (rag[0] if rag else 0), RY + (rag[1] if rag else 0)
    for i, (x, y, w, h) in enumerate(rects):
        cx, cy = x + w / 2, y + h / 2
        qx = np.abs((px - cx + U / 2) % U - U / 2) - (w / 2 - gap - rnd)
        qy = np.abs((py - cy + U / 2) % U - U / 2) - (h / 2 - gap - rnd)
        s = -(np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qy, 0) ** 2) + np.minimum(np.maximum(qx, qy), 0) - rnd)
        m = s > d
        d = np.where(m, s, d)
        ident[m] = i
        LOC[0][m] = ((px - cx + U / 2) % U - U / 2)[m]
        LOC[1][m] = ((py - cy + U / 2) % U - U / 2)[m]
    return d, ident


LOC = [np.zeros((N, N), np.float32), np.zeros((N, N), np.float32)]  # where in its own slab a point is


def voronoi(cells, seed, jit=0.9, px=None, py=None, sq=1.0):
    """Paving or cracks: nearest, how far to the shared edge, and which."""
    r = np.random.default_rng(seed)
    p = r.uniform(0.5 - jit / 2, 0.5 + jit / 2, (cells, cells, 2)).astype(np.float32)
    s = cells / U
    gx, gy = (RX if px is None else px) * s, (RY if py is None else py) * s
    ix, iy = np.floor(gx).astype(int), np.floor(gy).astype(int)
    best = np.full((N, N), 99.0, np.float32)
    bx = np.zeros((N, N), np.float32); by = np.zeros((N, N), np.float32)
    ident = np.zeros((N, N), np.int32)
    for j in range(-2, 3):
        for i in range(-2, 3):
            a, b = (ix + i) % cells, (iy + j) % cells
            dx, dy = ix + i + p[b, a, 0] - gx, iy + j + p[b, a, 1] - gy
            q = dx * dx + dy * dy
            m = q < best
            best = np.where(m, q, best); bx = np.where(m, dx, bx); by = np.where(m, dy, by)
            ident = np.where(m, b * cells + a, ident)
    edge = np.full((N, N), 99.0, np.float32)
    for j in range(-2, 3):
        for i in range(-2, 3):
            a, b = (ix + i) % cells, (iy + j) % cells
            dx, dy = ix + i + p[b, a, 0] - gx, iy + j + p[b, a, 1] - gy
            ox, oy = dx - bx, dy - by
            l = np.sqrt(ox * ox + oy * oy)
            m = l > 1e-4
            e = np.where(m, (0.5 * (dx + bx) * ox + 0.5 * (dy + by) * oy) / np.maximum(l, 1e-4), 99)
            edge = np.minimum(edge, e)
    return np.sqrt(best) / s, edge / s, ident


def per(ident, seed, lo=0.0, hi=1.0):
    r = np.random.default_rng(seed)
    return r.uniform(lo, hi, 4096).astype(np.float32)[ident % 4096]


def normal(h, k=1.0):
    """h in units of the world."""
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * PX / 2 * k
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * PX / 2 * k
    n = np.stack([-gx, -gy, np.ones_like(gx)], -1)
    return n / np.linalg.norm(n, axis=-1, keepdims=True)


def ao(h, k=1.0):
    o = np.zeros_like(h)
    for s, w in ((0.02, 1.0), (0.05, 0.9), (0.12, 0.7), (0.3, 0.45)):
        o += np.clip((blur(h, s) - h) / s, 0, 1.2) * w
    return np.clip(1 - o * 0.55 * k, 0.12, 1)


def wrapped(draw, x, y, r, fn):
    for ox in (0, N, -N):
        for oy in (0, N, -N):
            if -r < x + ox < N + r and -r < y + oy < N + r:
                fn(x + ox, y + oy)


def blades(seed, n, L, wd, cols, hts=(0.02, 0.10), mask=None, curve=0.5):
    """Grass laid down blade by blade, dark ones first. Returns colour, height and where there is any."""
    r = np.random.default_rng(seed)
    S = 2
    im = Image.new('RGB', (N * S, N * S)); hm = Image.new('L', (N * S, N * S)); cv = Image.new('L', (N * S, N * S))
    a, b, c = ImageDraw.Draw(im), ImageDraw.Draw(hm), ImageDraw.Draw(cv)
    flow = noise(seed + 5, 3.0, 1, 6)
    pal = [hexc(q) for q in cols]
    for i in range(n):
        t = i / n
        x, y = r.uniform(0, N), r.uniform(0, N)
        if mask is not None and mask[int(y), int(x)] < r.uniform(0, 1):
            continue
        an = flow[int(y), int(x)] * 0.9 + r.normal(0, 0.8)
        l = L * PX * r.uniform(0.55, 1.2)
        w = wd * PX * r.uniform(0.7, 1.3)
        k = r.normal(0, curve)
        pts = []
        for s in range(5):
            u = s / 4
            pts.append((x + math.cos(an + k * u) * l * u, y + math.sin(an + k * u) * l * u))
        q = np.clip(t * (len(pal) - 1) + r.normal(0, 0.45), 0, len(pal) - 1.001)
        co = pal[int(q)] * (1 - q % 1) + pal[int(q) + 1] * (q % 1)
        hh = hts[0] + (hts[1] - hts[0]) * t
        for s in range(4):
            u = (s + 0.5) / 4
            ww = max(1, w * S * (1 - u ** 2) + 0.6)
            sh = 0.62 + 0.5 * u
            cc = tuple(int(255 * min(1, max(0, v * sh))) for v in co)
            for ox in (0, N, -N):
                for oy in (0, N, -N):
                    p0, p1 = pts[s], pts[s + 1]
                    if -l < p0[0] + ox < N + l and -l < p0[1] + oy < N + l:
                        g = [((p0[0] + ox) * S, (p0[1] + oy) * S), ((p1[0] + ox) * S, (p1[1] + oy) * S)]
                        a.line(g, fill=cc, width=int(round(ww)))
                        b.line(g, fill=int(255 * min(1, hh / 0.16 * (0.55 + 0.45 * u))), width=int(round(ww)))
                        c.line(g, fill=255, width=int(round(ww)))
    dn = lambda q: np.asarray(q.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255
    return dn(im), dn(hm) * 0.16, dn(cv)


def leaves(seed, n, size, cols, mask=None, hts=0.03):
    r = np.random.default_rng(seed)
    S = 2
    im = Image.new('RGB', (N * S, N * S)); hm = Image.new('L', (N * S, N * S)); cv = Image.new('L', (N * S, N * S))
    a, b, c = ImageDraw.Draw(im), ImageDraw.Draw(hm), ImageDraw.Draw(cv)
    for i in range(n):
        x, y = r.uniform(0, N), r.uniform(0, N)
        if mask is not None and mask[int(y), int(x)] < r.uniform(0, 1):
            continue
        an = r.uniform(0, 6.283); l = size * PX * r.uniform(0.6, 1.2); w = l * r.uniform(0.32, 0.5)
        co = hexc(cols[r.integers(len(cols))]) * r.uniform(0.75, 1.15)
        ca, sa = math.cos(an), math.sin(an)
        up, dn_ = [], []
        for s in range(7):
            u = s / 6
            ww = w * math.sin(math.pi * u ** 0.8) ** 0.9
            up.append((l * (u - 0.5), ww * 0.5)); dn_.append((l * (u - 0.5), -ww * 0.5))
        tr = lambda q, ox, oy: [((x + ox + px * ca - py * sa) * S, (y + oy + px * sa + py * ca) * S) for px, py in q]
        for ox in (0, N, -N):
            for oy in (0, N, -N):
                if not (-l < x + ox < N + l and -l < y + oy < N + l):
                    continue
                for half, k in ((up, 1.08), (dn_, 0.82)):
                    pg = tr(half + [(l * 0.5, 0), (-l * 0.5, 0)], ox, oy)
                    a.polygon(pg, fill=tuple(int(255 * min(1, v * k)) for v in co))
                    b.polygon(pg, fill=int(120 + 120 * i / n * (1 if k > 1 else 0.86)))
                    c.polygon(pg, fill=255)
                a.line(tr([(-l * 0.62, 0), (l * 0.5, 0)], ox, oy), fill=tuple(int(255 * min(1, v * 0.62)) for v in co), width=max(1, int(S * l * 0.035)))
    dn = lambda q: np.asarray(q.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255
    return dn(im), dn(hm) * hts, dn(cv)


def save(name, i, col, h, rgh, k=1.0, aok=1.0):
    col = np.clip(col, 0, 1) * (0.28 + 0.72 * ao(h, aok))[..., None]
    n = normal(h, k)
    os.makedirs(OUT, exist_ok=True)
    c = Image.fromarray((np.clip(col, 0, 1) * 255 + 0.5).astype(np.uint8))
    q = np.stack([n[..., 0] * 0.5 + 0.5, -n[..., 1] * 0.5 + 0.5, np.clip(rgh, 0.03, 1)], -1)
    q = Image.fromarray((np.clip(q, 0, 1) * 255 + 0.5).astype(np.uint8))
    c.save(f'{OUT}/{name}_t{i}_c.webp', quality=88, method=6)
    q.save(f'{OUT}/{name}_t{i}_n.webp', quality=90, method=6)
    print(name, i, 'colour', np.round(np.asarray(c).mean((0, 1))).tolist(), flush=True)


def crack_lines(seed, cells=3, w=0.02, wob=0.16, keep=0.45):
    """Long wandering cracks: only some of the edges between cells."""
    a, b = noise(seed, 2.6, 2, 60) * wob, noise(seed + 1, 2.6, 2, 60) * wob
    _, e, ident = voronoi(cells, seed + 2, 1.0, RX + a, RY + b)
    m = ss(0.15, 0.6, blur(noise(seed + 3, 3, 1, 5), 0.05) + (keep - 0.5) * 2)
    return (1 - ss(0, w, e)) * m, e, m


BOND = lambda: [(x, y, w, 2) for y, row in ((0, ((0, 2), (2, 3), (5, 1.5), (6.5, 1.5))), (2, ((-0.7, 2.7), (2, 2), (4, 2), (6, 1.3))), (4, ((0.6, 1.4), (2, 2), (4, 3), (7, 1.6))), (6, ((-0.4, 2.4), (2, 1.5), (3.5, 2.5), (6, 1.6)))) for x, w in row]


def marble(seed, base, vein, warmth, ident=None, veins=1.0):
    """Polished stone with long veins running one way in each slab."""
    q = noise(seed, 2.2, 1)
    a, b = noise(seed + 1, 2.5, 1, 40), noise(seed + 2, 2.5, 1, 40)
    if ident is not None:
        ox, oy = per(ident, seed + 3, 0, U), per(ident, seed + 4, 0, U)
        q = warp(q, ox, oy); a = warp(a, ox, oy); b = warp(b, ox, oy)
    v1 = np.exp(-np.abs(a + 0.35 * b) * 9) * ss(-0.6, 0.9, b)
    v2 = np.exp(-np.abs(b - 0.4 * a + 0.3) * 20) * ss(-0.4, 1.0, a)
    c = mix(hexc(base), hexc(base) * 0.90, ss(-1.4, 1.4, q))
    c = mix(c, hexc(warmth), ss(0.2, 2.0, a) * 0.5)
    c = mix(c, hexc(vein), np.clip(v1 * 0.55 + v2 * 0.6, 0, 1) * 0.75 * veins)
    return c


def crownfall():
    # ---- 0: palace paving. Big slabs of pale marble, worn by feet, some mended with gold
    rag = [noise(11, 2.0, 6, 160) * 0.006, noise(12, 2.0, 6, 160) * 0.006]
    d, i = slabs(BOND(), 0.026, 0.05, rag)
    chip = noise(13, 1.6, 8, 200)
    d2 = d - ss(0.6, 2.2, chip) * 0.10 * np.exp(-np.maximum(d, 0) / 0.08)
    e = ss(0.0, 0.055, d2)
    tilt = (per(i, 14, -1, 1) * LOC[0] + per(i, 15, -1, 1) * LOC[1]) * 0.006
    lines, _, _ = crack_lines(21, 4, 0.022, 0.10, 0.42)
    goldc = lines * (per(i, 16) > 0.52)
    dark = lines * (per(i, 16) <= 0.52)
    fine = noise(17, 1.4, 20)
    broad = noise(18, 2.6, 1, 20)
    h = e * 0.055 + per(i, 19, -0.010, 0.012) + tilt * e + broad * 0.003 + fine * 0.0010 - dark * 0.022 + goldc * 0.004
    h = np.where(e < 0.5, h + noise(20, 1.2, 10) * 0.004, h)
    c = marble(30, '#e6dccb', '#9b8f80', '#ead2a6', i)
    c = c * (per(i, 31, 0.86, 1.06))[..., None]
    c = mix(c, hexc('#d8bf98') * 0.95, ss(0.2, 1.6, noise(32, 2.2, 1, 40)) * 0.45)  # dust in the hollows
    joint = mix(hexc('#5d5140'), hexc('#6f6a3a'), ss(-0.2, 0.8, noise(33, 2, 3)))
    c = mix(joint, c, ss(0.25, 0.7, e))
    c = mix(c, hexc('#4b4136'), np.clip(dark * 1.2, 0, 1) * 0.85)
    c = mix(c, hexc('#e2a63a'), np.clip(goldc * 1.6, 0, 1))
    r = 0.34 + 0.10 * ss(-1, 1.5, noise(34, 2.0, 2)) + 0.05 * fine
    r = np.where(goldc > 0.3, 0.24, r)
    r = mix(r, 0.92, 1 - ss(0.25, 0.7, e))
    save('crownfall', 0, c, h, r)
    # ---- 1: the garden courts. Broken flagstones, grass come up between them
    a, b = noise(41, 2.2, 3, 90) * 0.05, noise(42, 2.2, 3, 90) * 0.05
    _, e1, i1 = voronoi(9, 43, 0.86, RX + a, RY + b)
    gone = per(i1, 44) > 0.86
    e2 = ss(0.03, 0.085, e1 + noise(45, 1.6, 8, 200) * 0.010)
    e2 = np.where(gone, 0, e2)
    st = e2 * 0.06 + per(i1, 46, -0.014, 0.014) * e2 + noise(47, 1.6, 6) * 0.0035
    st -= crack_lines(48, 6, 0.018, 0.12, 0.5)[0] * 0.018
    c = mix(hexc('#cdb893'), hexc('#a99676'), ss(-1, 1, noise(49, 2, 2)))
    c = c * per(i1, 50, 0.80, 1.12)[..., None]
    c = mix(c, hexc('#bfb7a6'), (per(i1, 51) > 0.6) * 0.6)
    c = mix(c, hexc('#8d8a4c'), ss(0.4, 1.6, noise(52, 2.0, 3)) * 0.35)
    soil = mix(hexc('#5f4c33'), hexc('#7b6847'), ss(-1, 1, noise(53, 1.5, 4)))
    c = mix(soil, c, e2)
    gc, gh, gm = blades(54, 9000, 0.34, 0.030, ['#3d4a1d', '#5c7029', '#7f9438', '#a9b655'], (0.03, 0.09), np.clip(1.15 - e2 * 1.6 + ss(1.2, 2.2, noise(55, 2.4, 2, 12)) * 0.5, 0, 1))
    c = mix(c, gc, gm); h = np.maximum(st, gh * gm)
    save('crownfall', 1, c, h, mix(0.66 + 0.1 * noise(56, 1.6, 4), 0.72, gm))
    # ---- 2: the palace lawns
    c = mix(hexc('#3c4a1e'), hexc('#4d5a26'), ss(-1, 1, noise(61, 2, 2)))
    gc, gh, gm = blades(62, 26000, 0.42, 0.034, ['#37461b', '#4c6123', '#6b8230', '#8fa543', '#b9bf62'], (0.02, 0.15))
    c = mix(c, gc, gm); h = gh * gm
    fc, fh, fm = leaves(63, 260, 0.13, ['#fff4dc', '#ffd98a', '#f7c4a0', '#ffffff'], ss(0.2, 1.4, noise(64, 2.6, 2, 14)), 0.17)
    c = mix(c, fc * 1.05, fm); h = np.maximum(h, fh * fm)
    save('crownfall', 2, c, h, 0.74 + 0.06 * noise(65, 1.6, 6), 0.8, 0.8)
    # ---- 3: mosaic. Small glass and stone pieces laid in fans
    R = 1.0
    best = np.full((N, N), -1, np.float32); rr = np.zeros((N, N), np.float32); an = np.zeros((N, N), np.float32); idn = np.zeros((N, N), np.int32)
    rows = int(U / (R * 0.5))
    for q in range(rows + 3, -4, -1):  # nearer fans lie over the ones behind
        cy = q * R * 0.5
        for p in range(-1, int(U / (2 * R)) + 2):
            cx = p * 2 * R + (R if q % 2 else 0)
            dx, dy = RX - cx, RY - cy
            l = np.sqrt(dx * dx + dy * dy)
            m = (l < R) & (dy < 0.02 + R)
            rr = np.where(m, l, rr); an = np.where(m, np.arctan2(dy, dx), an); idn = np.where(m, (q % rows) * 64 + (p % int(U / (2 * R))), idn); best = np.where(m, 1, best)
    ring = np.floor(rr / 0.125)
    fr = np.abs(rr / 0.125 - ring - 0.5) * 0.125
    cnt = np.maximum(3, np.round((ring + 0.5) * 0.125 * 2 * math.pi / 0.13))
    sa = an / (2 * math.pi) * cnt + (ring % 2) * 0.5
    cell = np.floor(sa); fa = np.abs(sa - cell - 0.5) * 0.125
    dd = 0.0625 - np.maximum(fr, fa) + noise(71, 1.8, 10, 200) * 0.0025
    e = ss(0.004, 0.016, dd)
    idt = (ring * 131 + cell * 17 + idn * 7).astype(np.int32)
    tone = per(idt, 72)
    gold = ring == 7
    blue = (ring == 5) | (ring < 2)
    c = mix(hexc('#efe4cc'), hexc('#d3c2a0'), tone)
    c = np.where(gold[..., None], mix(hexc('#c08a35'), hexc('#dcb163'), tone), c)
    c = np.where(blue[..., None], mix(hexc('#56707f'), hexc('#8aa3ab'), tone), c)
    lost = (per(idt, 73) > 0.955)
    e = np.where(lost, e * 0.12, e)
    c = mix(hexc('#6e5f4a'), c, e * (~lost))
    h = e * 0.030 + per(idt, 74, -0.006, 0.006) * e + noise(75, 2.6, 1, 14) * 0.004
    save('crownfall', 3, c, h, np.where(gold, 0.28, 0.30 + 0.25 * tone) * e + 0.9 * (1 - e))


def lanterndeep():
    # ---- 0: causeway stone, dark and wet, cut to fit
    rag = [noise(111, 2.0, 5, 120) * 0.010, noise(112, 2.0, 5, 120) * 0.010]
    R = [(x, y, w, h) for x, y, w, h in ((0, 0, 1.8, 1.4), (1.8, 0, 2.4, 1.4), (4.2, 0, 1.5, 1.4), (5.7, 0, 2.3, 1.4), (0.7, 1.4, 2.1, 1.8), (2.8, 1.4, 1.7, 1.8), (4.5, 1.4, 2.6, 1.8), (7.1, 1.4, 1.6, 1.8), (0, 3.2, 2.3, 1.3), (2.3, 3.2, 1.6, 1.3), (3.9, 3.2, 2.2, 1.3), (6.1, 3.2, 1.9, 1.3), (0.5, 4.5, 1.6, 1.9), (2.1, 4.5, 2.5, 1.9), (4.6, 4.5, 1.8, 1.9), (6.4, 4.5, 2.1, 1.9), (-0.2, 6.4, 2.2, 1.6), (2.0, 6.4, 1.6, 1.6), (3.6, 6.4, 2.4, 1.6), (6.0, 6.4, 1.8, 1.6))]
    d, i = slabs(R, 0.030, 0.10, rag)
    d2 = d - ss(0.5, 2.2, noise(113, 1.6, 6, 160)) * 0.12 * np.exp(-np.maximum(d, 0) / 0.1)
    e = ss(0.0, 0.085, d2)
    bump = noise(114, 2.0, 2)
    lines, _, _ = crack_lines(115, 5, 0.022, 0.14, 0.45)
    h = e * 0.075 + per(i, 116, -0.016, 0.018) * e + bump * 0.0055 + noise(117, 1.3, 16) * 0.0016 - lines * 0.026
    h = h + (per(i, 118, -1, 1) * LOC[0] + per(i, 119, -1, 1) * LOC[1]) * 0.010 * e
    c = mix(hexc('#4a5560'), hexc('#677480'), ss(-1.3, 1.3, bump * 0.7 + noise(120, 1.6, 8) * 0.5))
    c = c * per(i, 121, 0.78, 1.16)[..., None]
    c = mix(c, hexc('#5b6a5a'), (per(i, 122) > 0.66) * 0.45)
    alg = ss(0.1, 1.3, noise(123, 2.2, 2) + (1 - e) * 1.2)
    c = mix(c, mix(hexc('#2f4a3d'), hexc('#4d6b4a'), ss(-1, 1, noise(124, 1.4, 10))), alg * 0.6)
    c = mix(hexc('#1d2422'), c, ss(0.15, 0.7, e))
    c = mix(c, hexc('#1b2024'), np.clip(lines, 0, 1) * 0.8)
    pud = ss(-0.004, -0.014, blur(h, 0.10) - 0.062 + noise(125, 3.0, 1, 8) * 0.008)
    wet = ss(0.2, 1.2, noise(126, 2.8, 1, 10))
    r = mix(0.46, 0.20, wet) + 0.05 * noise(127, 1.4, 12)
    r = mix(r, 0.05, pud); h2 = np.where(pud > 0.5, np.maximum(h, 0.052), h)
    c = mix(c, c * 0.55, np.maximum(wet * 0.45, pud))
    save('lanterndeep', 0, c, h2, r)
    # ---- 1: the boardwalks. Planks, pegs, wear along the middle
    pl = 1.0 / 1.0
    row = np.floor(RX / 0.8); fx = RX - row * 0.8
    off = per(row.astype(np.int32) + 7, 131, 0, 8)
    sy = (RY + off) % 8
    seg = np.floor(sy / 4.0); fy = sy - seg * 4.0
    idp = (row * 9 + seg).astype(np.int32)
    ex = np.minimum(fx, 0.8 - fx) + noise(132, 2.2, 3, 60) * 0.008
    ey = np.minimum(fy, 4 - fy)
    e = ss(0.006, 0.05, ex) * ss(0.004, 0.03, ey)
    g = noise(133, 1.8, 2, None, 1.0, 14.0)
    g = warp(g, per(idp, 134, 0, 8), per(idp, 135, 0, 8) + noise(136, 2.8, 1, 10) * 0.05)
    knots = np.zeros((N, N), np.float32)
    h = e * 0.06 + g * 0.0045 + per(idp, 137, -0.012, 0.012) * e + np.cos(fx / 0.8 * math.pi * 2) * -0.006
    c = mix(hexc('#3f3026'), hexc('#7a5d45'), ss(-1.4, 1.6, g + per(idp, 138, -0.8, 0.8)))
    c = mix(c, hexc('#7d7a72'), ss(0.3, 1.6, noise(139, 2.4, 2)) * 0.45)
    c = mix(c, hexc('#3f5a43'), ss(0.7, 1.8, noise(140, 2.2, 2)) * 0.6)
    c = mix(hexc('#14110f'), c, ss(0.1, 0.8, e))
    for yy in (0.18, 3.82):
        for xx in (0.2, 0.6):
            q = np.sqrt((fx - xx) ** 2 + (fy - yy) ** 2)
            k = 1 - ss(0.030, 0.042, q)
            c = mix(c, hexc('#8a6a3a'), k); h = h + k * 0.012
    save('lanterndeep', 1, c, h, 0.50 + 0.12 * noise(141, 1.8, 3) - ss(0.3, 1.4, noise(142, 2.8, 1, 8)) * 0.28)
    # ---- 2: moss and shallow mud with lily pads' small cousins
    m = noise(151, 2.2, 1); f = noise(152, 1.2, 16)
    c = mix(hexc('#24382c'), hexc('#3d5a3c'), ss(-1.2, 1.2, m)); c = mix(c, hexc('#6a8a4e'), ss(0.4, 1.8, f * 0.6 + m * 0.6) * 0.6)
    gc, gh, gm = blades(153, 13000, 0.26, 0.030, ['#1f3a2c', '#34583c', '#517a4a', '#7fa060'], (0.02, 0.12), ss(-0.5, 0.9, noise(154, 2.4, 2, 20)))
    h = m * 0.018 + f * 0.006
    c = mix(c, gc, gm); h = np.maximum(h, gh * gm)
    lc, lh, lm = leaves(155, 420, 0.20, ['#6fa08a', '#8fbf9a', '#4f7f6a', '#c7d9a4'], None, 0.15)
    c = mix(c, lc, lm); h = np.maximum(h, lh * lm)
    save('lanterndeep', 2, c, h, 0.55 + 0.15 * m * 0.5, 0.9, 0.9)
    # ---- 3: temple tiles, waves cut into them, brass between
    R = 1.0
    rr = np.zeros((N, N), np.float32); rows = int(U / (R * 0.5)); idn = np.zeros((N, N), np.int32)
    for q in range(rows + 3, -4, -1):
        for p in range(-1, 6):
            cx = p * 2 * R + (R if q % 2 else 0)
            l = np.sqrt((RX - cx) ** 2 + (RY - q * R * 0.5) ** 2)
            mm = l < R
            rr = np.where(mm, l, rr); idn = np.where(mm, (q % rows) * 8 + p % 4, idn)
    wv = np.abs(((rr / 0.2) % 1) - 0.5) * 2
    groove = ss(0.16, 0.42, wv) * ss(0.0, 0.05, R - rr)
    rim = 1 - ss(0.020, 0.050, np.abs(R - 0.045 - rr))
    nn = noise(161, 2, 2)
    h = groove * 0.030 + nn * 0.004 + noise(162, 1.3, 14) * 0.0018 + rim * 0.012 - crack_lines(163, 4, 0.02, 0.1, 0.4)[0] * 0.02
    c = mix(hexc('#2c5560'), hexc('#4f8a8c'), ss(-1.3, 1.3, nn + per(idn, 164, -0.8, 0.8))); c = mix(c * 0.5, c, groove)
    c = mix(c, hexc('#b8863c'), rim)
    save('lanterndeep', 3, c, h, mix(0.26 + 0.10 * nn, 0.34, rim))


def rootwild():
    # ---- 0: fortress flagstones, five hundred years of rain
    rag = [noise(211, 2.0, 3, 80) * 0.022, noise(212, 2.0, 3, 80) * 0.022]
    R = [(0, 0, 2.6, 1.9), (2.6, 0, 1.6, 1.9), (4.2, 0, 2.2, 1.9), (6.4, 0, 1.6, 1.9), (0.8, 1.9, 1.7, 2.2), (2.5, 1.9, 2.4, 2.2), (4.9, 1.9, 1.9, 2.2), (6.8, 1.9, 2.0, 2.2), (-0.5, 4.1, 2.3, 1.7), (1.8, 4.1, 2.0, 1.7), (3.8, 4.1, 1.7, 1.7), (5.5, 4.1, 2.0, 1.7), (0.3, 5.8, 1.9, 2.2), (2.2, 5.8, 2.6, 2.2), (4.8, 5.8, 1.5, 2.2), (6.3, 5.8, 2.0, 2.2)]
    d, i = slabs(R, 0.05, 0.16, rag)
    d2 = d - ss(0.2, 2.2, noise(213, 1.8, 4, 120)) * 0.17 * np.exp(-np.maximum(d, 0) / 0.12)
    e = ss(0.0, 0.12, d2)
    b = noise(214, 2.0, 2)
    ln, _, _ = crack_lines(215, 5, 0.028, 0.16, 0.6)
    h = e * 0.10 + per(i, 216, -0.022, 0.024) * e + b * 0.009 + noise(217, 1.3, 14) * 0.0024 - ln * 0.035
    h += (per(i, 218, -1, 1) * LOC[0] + per(i, 219, -1, 1) * LOC[1]) * 0.014 * e
    c = mix(hexc('#6d6c5e'), hexc('#93907c'), ss(-1.4, 1.4, b * 0.7 + noise(220, 1.5, 8) * 0.5)) * per(i, 221, 0.80, 1.14)[..., None]
    c = mix(hexc('#2d2a1f'), c, ss(0.1, 0.6, e)); c = mix(c, hexc('#2b2a22'), np.clip(ln, 0, 1) * 0.8)
    mk = ss(0.05, 0.75, noise(222, 2.4, 2) * 0.55 + (1 - e) * 1.15 - 0.15)
    mt = noise(223, 1.0, 20)
    mc = mix(hexc('#33471d'), hexc('#6f8a35'), ss(-1.3, 1.5, mt + noise(224, 2, 3) * 0.6))
    c = mix(c, mc, mk); h = h + mk * (0.022 + mt * 0.005)
    r = mix(0.52 - ss(0.2, 1.4, noise(225, 2.8, 1, 8)) * 0.30, 0.86, mk)
    save('rootwild', 0, c, h, r)
    # ---- 1: the forest floor. Mud, roots under it, fallen leaves
    b = noise(231, 2.4, 1); f = noise(232, 1.3, 12)
    c = mix(hexc('#3a2b1c'), hexc('#6a5236'), ss(-1.4, 1.4, b * 0.6 + f * 0.6))
    h = b * 0.022 + f * 0.0045
    pv, pe, pi_ = voronoi(26, 233, 1.0)
    peb = (per(pi_, 234) > 0.80) * (1 - ss(0.45, 0.95, pv / 0.17 + noise(238, 2, 8, 90) * 0.1))
    c = mix(c, mix(hexc('#7d7464'), hexc('#a59a86'), per(pi_, 235)), ss(0.1, 0.35, peb)); h = h + np.sqrt(np.clip(peb, 0, 1)) * 0.05
    lc, lh, lm = leaves(236, 1500, 0.27, ['#7a4a1e', '#9a6426', '#5d4a1f', '#8a7a30', '#5f6a28', '#b3762c'], ss(-0.6, 0.9, noise(237, 2.4, 2, 14)), 0.075)
    c = mix(c, lc, lm); h = np.maximum(h, h * 0.3 + lh * lm)
    wet = ss(0.4, 1.5, noise(239, 2.8, 1, 8))
    save('rootwild', 1, c * (1 - 0.3 * wet)[..., None], h, 0.80 - 0.45 * wet + 0.05 * f)
    # ---- 2: moss and fern carpet
    m = noise(241, 2.2, 1); f = noise(242, 0.9, 22)
    c = mix(hexc('#22350f'), hexc('#4b6a22'), ss(-1.4, 1.4, m + f * 0.5)); h = m * 0.03 + f * 0.006
    gc, gh, gm = blades(243, 15000, 0.36, 0.042, ['#1f3610', '#355419', '#547a25', '#86a83a'], (0.02, 0.15), ss(-0.7, 0.9, noise(244, 2.4, 2, 16)))
    c = mix(c, gc, gm); h = np.maximum(h, gh * gm)
    lc, lh, lm = leaves(245, 900, 0.17, ['#5f8a2c', '#7fa53a', '#3f6a20', '#a5bf52'], None, 0.17)
    c = mix(c, lc, lm); h = np.maximum(h, lh * lm)
    save('rootwild', 2, c, h, 0.70 + 0.08 * f * 0.5, 0.85, 0.85)
    # ---- 3: carved stone, spirals the old builders left
    gx, gy = RX % 2 - 1, RY % 2 - 1
    q = (np.floor(RX / 2) + np.floor(RY / 2) * 4).astype(np.int32)
    l = np.sqrt(gx * gx + gy * gy); an = np.arctan2(gy, gx) * np.where(q % 2 == (q // 4) % 2, 1, -1)
    sp = np.abs(((l / 0.19 - an / (2 * math.pi)) % 1) - 0.5) * 2
    cut = ss(0.30, 0.60, sp) + ss(0.80, 0.84, l) - ss(0.92, 0.96, l)
    cut = np.where(l > 0.80, 1 - (ss(0.80, 0.84, l) - ss(0.90, 0.94, l)), ss(0.28, 0.58, sp))
    ed = ss(0.0, 0.09, np.minimum(1 - np.abs(gx), 1 - np.abs(gy)) - 0.02 + noise(251, 2, 4, 90) * 0.015)
    b = noise(252, 2, 2)
    h = (cut * 0.04 + 0.03) * ed + b * 0.008 + noise(253, 1.3, 14) * 0.002 + per(q, 254, -0.015, 0.015) - crack_lines(255, 4, 0.026, 0.14, 0.5)[0] * 0.03
    c = mix(hexc('#77745f'), hexc('#a29c82'), ss(-1.4, 1.4, b + noise(256, 1.5, 8) * 0.4)); c = mix(c * 0.42, c, cut * ed)
    mk = ss(0.3, 1.0, noise(257, 2.3, 2) * 0.7 + (1 - cut * ed) * 0.7)
    mt = noise(258, 1.0, 20)
    c = mix(c, mix(hexc('#3a4f1f'), hexc('#74903a'), ss(-1.3, 1.5, mt)), mk * 0.9); h = h + mk * (0.014 + mt * 0.004)
    save('rootwild', 3, c, h, mix(0.55, 0.86, mk))


def rockface(seed, y0, lay=1.0, col=('#8a7d6b', '#c2b295'), dark='#3d352b'):
    """A cliff below y0: beds of stone, upright splits, blocks fallen out."""
    wx, wy = noise(seed, 2.4, 2, 50), noise(seed + 1, 2.4, 1, 40)
    v = (RY + wy * 0.16) / lay
    bed = np.floor(v * 1.6); fb = v * 1.6 - bed
    big = noise(seed + 2, 2.2, 1)
    _, e, i = voronoi(10, seed + 3, 1.0, RX * 1.0 + wx * 0.10, (RY * 0.55) % U + wy * 0.08)
    _, e2, i2 = voronoi(24, seed + 4, 1.0, RX + wx * 0.05, RY + wy * 0.05)
    h = big * 0.05 + per(i, seed + 5, -0.10, 0.10) + per(i2, seed + 6, -0.03, 0.03) + ss(0, 0.16, e) * 0.10 + ss(0, 0.05, e2) * 0.03 + ss(0, 0.2, fb) * 0.04 + noise(seed + 7, 1.6, 6) * 0.010
    c = mix(hexc(col[0]), hexc(col[1]), np.clip(per(i, seed + 8) * 0.6 + big * 0.18 + 0.2, 0, 1))
    c = mix(c, c * 0.8, (bed % 2 == 0) * 0.5)
    c = mix(hexc(dark), c, ss(0.0, 0.10, e) * 0.75 + ss(0.0, 0.05, e2) * 0.25)
    return c, h


def crownfall_wall():
    # the edge of the palace: a cornice, a gold string, cut blocks, then the bare rock it was built on
    c, h = rockface(301, 1.7, 1.0, ('#8d7f6e', '#cdbb9b'))
    d, i = slabs([(x + (0.6 if r % 2 else 0), 0.42 + r * 0.44, 1.2, 0.44) for r in range(3) for x in np.arange(0, U, 1.25)][:21] + [], 0.012, 0.03, [noise(311, 2, 6, 120) * 0.005] * 2)
    d, i = slabs([(k * 1.0 + (0.5 if r % 2 else 0), 0.46 + r * 0.42, 1.0, 0.42) for r in range(3) for k in range(8)], 0.012, 0.035, [noise(311, 2, 6, 120) * 0.006, noise(312, 2, 6, 120) * 0.006])
    e = ss(0, 0.05, d - ss(0.4, 2, noise(313, 1.6, 6, 160)) * 0.08 * np.exp(-np.maximum(d, 0) / 0.08))
    mc = marble(320, '#ddd2be', '#9b8f80', '#dcc190', i) * per(i, 321, 0.84, 1.06)[..., None]
    mc = mix(hexc('#54483a'), mc, ss(0.2, 0.7, e))
    mh = 0.16 + e * 0.05 + per(i, 322, -0.02, 0.02) * e
    edge = 1.70 + noise(323, 2.0, 2, 60) * 0.10
    k = 1 - ss(edge - 0.02, edge + 0.02, RY)
    c = mix(c, mc, k); h = mix(h, mh, k)
    # cornice
    y = RY
    k = (y < 0.46)
    pr = np.select([y < 0.14, y < 0.20, y < 0.34, y < 0.40], [0.30, 0.22, 0.26 - ((y - 0.27) / 0.07) ** 2 * 0.05, 0.20], 0.17)
    den = (np.abs(((RX / 0.16) % 1) - 0.5) < 0.30) & (y > 0.40) & (y < 0.46)
    pr = np.where(den, 0.22, pr)
    cc = marble(330, '#e4dac8', '#9b8f80', '#ead2a6')
    au = (y > 0.205) & (y < 0.335)
    cc = np.where(au[..., None], hexc('#d29a3a') * (0.9 + 0.12 * noise(331, 1.6, 4))[..., None], cc)
    c = np.where(k[..., None], cc, c); h = np.where(k, pr + noise(332, 1.6, 6) * 0.003, h)
    r = np.where(k & au, 0.30, np.where(RY < edge, 0.45, 0.86))
    gc, gh, gm = blades(340, 2600, 0.42, 0.034, ['#4a5a22', '#6d8432', '#97ad4c'], (0.05, 0.12), np.clip(np.exp(-np.abs(RY - edge - 0.1) / 0.12) * 1.2, 0, 1) * ss(-0.2, 1, noise(341, 2.4, 1, 10)))
    c = mix(c, gc, gm); h = np.maximum(h, (h + gh) * gm)
    save('crownfall', 4, c, h, r, 0.8)


def lanterndeep_wall():
    # causeway sides: big blocks going down into the water, green at the waterline
    rows = [(0.34, 0.60), (0.94, 0.66), (1.60, 0.70), (2.30, 0.80), (3.10, 0.9), (4.0, 1.0), (5.0, 1.0), (6.0, 1.0), (7.0, 1.0)]
    d, i = slabs([(k * 1.33 + (0.66 if n % 2 else 0), y, 1.33, h) for n, (y, h) in enumerate(rows) for k in range(6)], 0.02, 0.06, [noise(411, 2, 5, 100) * 0.012, noise(412, 2, 5, 100) * 0.012])
    e = ss(0, 0.08, d - ss(0.4, 2, noise(413, 1.6, 6, 160)) * 0.12 * np.exp(-np.maximum(d, 0) / 0.1))
    b = noise(414, 2, 2)
    c = mix(hexc('#465058'), hexc('#6a7680'), ss(-1.3, 1.3, b)) * per(i, 415, 0.75, 1.15)[..., None]
    h = e * 0.09 + per(i, 416, -0.03, 0.03) * e + b * 0.01 + noise(417, 1.4, 10) * 0.003
    wl = ss(0.25, 1.1, RY + noise(418, 2.2, 1, 20) * 0.18)
    gr = mix(hexc('#1d3a30'), hexc('#3f6b48'), ss(-1, 1, noise(419, 1.4, 8)))
    c = mix(c, gr, wl * 0.75); c = mix(hexc('#10181a'), c, ss(0.1, 0.7, e))
    k = RY < 0.34
    cc = mix(hexc('#59646c'), hexc('#7a868e'), ss(-1.3, 1.3, noise(420, 2, 2)))
    au = (RY > 0.20) & (RY < 0.27)
    cc = np.where(au[..., None], hexc('#9a7434') * (0.9 + 0.15 * noise(421, 1.6, 4))[..., None], cc)
    c = np.where(k[..., None], cc, c); h = np.where(k, np.where(RY < 0.17, 0.20, np.where(au, 0.18, 0.13)) + noise(422, 1.6, 4) * 0.004, h)
    save('lanterndeep', 4, c, h, np.where(au & k, 0.34, 0.34 + 0.1 * b - wl * 0.12), 0.8)


def rootwild_wall():
    # earth and old wall, held together by roots
    c, h = rockface(501, 0.3, 1.1, ('#4a3f2e', '#766a50'), '#1f1a12')
    mk = ss(0.0, 1.0, noise(511, 2.3, 1) * 0.8 + (1.4 - RY) * 0.5)
    mt = noise(512, 1.0, 20)
    c = mix(c, mix(hexc('#2f4419'), hexc('#6a8a35'), ss(-1.3, 1.5, mt)), mk); h = h + mk * (0.03 + mt * 0.008)
    r_ = np.random.default_rng(520)
    rh = np.zeros((N, N), np.float32); rc = np.zeros((N, N), np.float32)
    for q in range(34):
        x0 = r_.uniform(0, U); w = r_.uniform(0.05, 0.17); ln = r_.uniform(3, 8); a = r_.uniform(0.1, 0.35); f = r_.uniform(0.5, 1.4); p = r_.uniform(0, 6.3)
        cx = x0 + a * np.sin(RY * f + p) + 0.05 * np.sin(RY * 5 + p * 2) + (RY / 8) ** 2 * r_.uniform(-1.4, 1.4)
        ww = w * np.clip(1.15 - RY / ln, 0, 1)
        dx = (RX - cx + U / 2) % U - U / 2
        t = np.clip(1 - np.abs(dx) / np.maximum(ww, 1e-3), 0, 1) * (ww > 0.008)
        hh = np.sqrt(1 - (1 - t) ** 2) * ww * 1.5 * (t > 0)
        m = hh > rh
        rh = np.where(m, hh, rh); rc = np.where(m, per(np.full((N, N), q, np.int32), 521), rc)
    bark = noise(522, 1.8, 3, None, 12.0, 1.0)
    bc = mix(hexc('#3b2a1a'), hexc('#7d6140'), ss(-1.3, 1.5, bark + rc - 0.5))
    k = ss(0.004, 0.03, rh)
    c = mix(c, mix(bc, mix(hexc('#3a5220'), hexc('#6a8a35'), ss(-1, 1, mt)), ss(0.6, 1.4, noise(523, 2.2, 2)) * 0.6), k); h = np.where(k > 0.5, np.maximum(h, 0.10) + rh + bark * 0.004, h)
    save('rootwild', 4, c, h, mix(0.85, 0.62, k), 0.7)


if __name__ == '__main__':
    n = sys.argv[1]
    only = sys.argv[2] if len(sys.argv) > 2 else ''
    if only != 'wall':
        globals()[n]()
    globals()[n + '_wall']()
    # one picture to look at
    sh = Image.new('RGB', (512 * 5, 512 * 2))
    for i in range(5):
        sh.paste(Image.open(f'{OUT}/{n}_t{i}_c.webp').resize((512, 512)), (i * 512, 0))
        sh.paste(Image.open(f'{OUT}/{n}_t{i}_n.webp').resize((512, 512)), (i * 512, 512))
    sh.save(f'/tmp/work/tiles_{n}.png')
