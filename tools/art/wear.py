# Things heroes share: coats, capes, belts, pouches, blades, ropes. Built on kit.py.
from kit import *


def straw(name, col='#5b4a32', dark='#241a10', wearcol='#c9a566'):
    """Plaited straw: flat strips over and under in rings."""
    def b(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs
        u, v = g.mul(s[0], 34), g.mul(s[1], 62)
        fv = g.m2('FRACT', v)
        row = g.m2('FLOOR', v)
        fu = g.m2('FRACT', g.plus(u, g.mul(row, 0.5)))
        a = g.m2('SINE', g.mul(fu, PI))
        b_ = g.m2('SINE', g.mul(fv, PI))
        lump = g.mul(g.m2('POWER', a, 0.45), g.m2('POWER', b_, 0.5))
        fib = g.noise(g.map(P, (60, 420, 1)), 1, 3)
        big = g.noise(W, 6, 4)
        c = g.mix(g.mul(g.rng(lump, 0.15, 0.9), g.rng(big, 0.25, 0.7, 0.6, 1)), dark, col)
        c = g.mix(g.mul(g.rng(fib, 0.5, 0.75), 0.4), c, wearcol)
        return dict(col=c, rgh=0.72, h=g.plus(g.mul(lump, 1.6), g.mul(fib, 0.3)), hs=0.004)
    return surface(name, b, wear=0.5, wearcol=wearcol, ao=0.7)


def skirt(mat, z0, z1, r0, r1, arc=(0, TAU), chains=(), nu=36, nv=8, solid=0.012, ragged=0.0, wav=0.02, waves=7, seed=1, hip='hips', legw=0.0, team=0, c=(0, 0), pw=2.2, curve=1.0, grp='body', **k):
    """The hanging part of a coat, robe or dress. chains: [(name, angle, segs)] springy bones it hangs from, side by side round the body."""
    rnd = random.Random(seed)
    tear = [rnd.random() for _ in range(200)]
    full = abs(arc[1] - arc[0]) > TAU - 0.01

    def f(u, v):
        a = lerp(arc[0], arc[1], u)
        t = v
        if ragged and v > 0.55:
            q = u * nu
            j = int(q) % 200
            t = v - ragged * tear[j] * smooth((v - 0.55) / 0.45)
        r = [lerp(r0[i], r1[i], t ** curve) for i in (0, 1)]
        w = 1 + wav * math.sin(a * waves + seed) * t / max(0.12, r[0])
        ca, sa = math.cos(a), math.sin(a)
        e = 2 / pw
        ca = math.copysign(abs(ca) ** e, ca)
        sa = math.copysign(abs(sa) ** e, sa)
        return Vector((c[0] + ca * r[0] * w, c[1] + sa * r[1] * w, lerp(z0, z1, t)))

    def bw(vv, u, v):
        a = lerp(arc[0], arc[1], u)
        if not chains:
            return [(hip, 1.0)]
        # the two nearest chains share a point
        ds = []
        for nm, an, seg in chains:
            d = abs((a - an + PI) % TAU - PI)
            ds.append((d, nm, seg))
        ds.sort()
        if len(ds) == 1:
            q = [(1.0, ds[0][1], ds[0][2])]
        else:
            tot = ds[0][0] + ds[1][0] + 1e-6
            k0 = smooth(1 - ds[0][0] / tot)
            q = [(k0, ds[0][1], ds[0][2]), (1 - k0, ds[1][1], ds[1][2])]
        out = {}
        top = smooth((0.22 - v) / 0.22)
        out[hip] = top
        for w, nm, seg in q:
            x = v * seg - 0.0
            i = min(int(x), seg - 1)
            fr = x - i
            nx = smooth((fr - 0.5) / 0.5) if i < seg - 1 else 0
            out[f'sp_{nm}_{i}'] = out.get(f'sp_{nm}_{i}', 0) + w * (1 - nx) * (1 - top)
            if nx:
                out[f'sp_{nm}_{i + 1}'] = out.get(f'sp_{nm}_{i + 1}', 0) + w * nx * (1 - top)
        return list(out.items())
    return sheet(f, nu, nv, mat, bone=bw, su=abs(arc[1] - arc[0]) * r1[0], sv=abs(z1 - z0), solid=solid, team=team, flip=True, grp=grp, offset=1, name='skirt', weld=1e-5 if full else 0, **k)


def chain_bones(chains, z0, z1, r0, r1, hip='hips', c=(0, 0)):
    out = []
    for nm, an, seg in chains:
        par = hip
        for i in range(seg):
            t = i / seg
            out.append((f'sp_{nm}_{i}', par, (c[0] + math.cos(an) * lerp(r0[0], r1[0], t), c[1] + math.sin(an) * lerp(r0[1], r1[1], t), lerp(z0, z1, t))))
            par = f'sp_{nm}_{i}'
    return out


def tips(chains, z1, r1, c=(0, 0)):
    """Where each chain ends, in the game's axes."""
    return {f'sp_{nm}': [round(c[0] + math.cos(an) * r1[0], 4), round(z1, 4), round(-(c[1] + math.sin(an) * r1[1]), 4)] for nm, an, seg in chains}


def strip(pts, w, th, mat, bone, n=12, up=(0, 1, 0), end=None, ragged=0, **k):
    """A ribbon through points. bone(v, t)."""
    f = (lambda t: w * (1 if not end else end(t)))
    return tube(pts, lambda t: (f(t) / 2, th / 2), mat, n=8, steps=n, up=up, pw=5, bone=bone, **k)


def chain_w(nm, seg, base='chest', hold=0.12):
    def f(v, t):
        k = smooth((hold - t) / hold) if hold else 0
        x = t * seg
        i = min(int(x), seg - 1)
        fr = x - i
        nx = smooth((fr - 0.5) / 0.5) if i < seg - 1 else 0
        o = [(base, k), (f'sp_{nm}_{i}', (1 - k) * (1 - nx))]
        if nx:
            o.append((f'sp_{nm}_{i + 1}', (1 - k) * nx))
        return o
    return f


def path_bones(nm, pts, seg, base):
    """Spring bones along a curve; returns bones and its tip."""
    P = bez(pts, seg * 8 + 1)
    out = []
    par = base
    for i in range(seg):
        out.append((f'sp_{nm}_{i}', par, tuple(P[i * 8])))
        par = f'sp_{nm}_{i}'
    e = P[-1]
    return out, {f'sp_{nm}': [round(e.x, 4), round(e.z, 4), round(-e.y, 4)]}


def scarf(mat, z=0.965, r=(0.155, 0.15), fat=0.055, turns=3, bone='chest', seed=3, **k):
    """A thick wrap round the neck."""
    rnd = random.Random(seed)
    for i in range(turns):
        zz = z + (i - (turns - 1) / 2) * fat * 0.8
        k0 = 1 - 0.07 * i
        pts = []
        t0 = rnd.random() * 6
        for j in range(17):
            a = TAU * j / 16
            pts.append((math.cos(a) * r[0] * k0, math.sin(a) * r[1] * k0 - 0.008, zz + 0.013 * math.sin(a * 2 + t0) - 0.018 * math.cos(a - 1.5 * PI)))
        tube(pts, lambda t: (fat * (0.62 + 0.08 * math.sin(t * 23 + i)), fat * 0.52), mat, n=9, steps=26, up=(0, 0, 1), bone=bone, cap=(0, 0), **k)


def buckle(M, w, h, mat, bone, th=0.012, hole=True, pin=True):
    o = 0.22
    for x, z, a, b in ((0, h / 2, w, h * o), (0, -h / 2, w, h * o), (-w / 2, 0, w * o * 0.8, h * 1.1), (w / 2, 0, w * o * 0.8, h * 1.1)):
        box((x, -th / 2, z), (a, th, b), mat, bone, bevel=0.003, seg=1, M=M)
    if pin:
        box((w * 0.1, -th * 0.8, 0), (w * 0.85, th * 0.7, h * 0.13), mat, bone, bevel=0.002, seg=1, M=M)


def pouch(M, s, mat, bone, clasp=None, flap=0.5):
    w, d, h = s
    box((0, -d / 2, 0), (w, d, h), mat, bone, bevel=min(d, w) * 0.3, seg=2, M=M)
    box((0, -d / 2 - 0.004, h * (0.5 - flap / 2) + 0.004), (w * 1.07, d * 1.08, h * flap), mat, bone, bevel=min(d, w) * 0.26, seg=2, M=M)
    if clasp:
        ball((0, -d * 1.06 - 0.006, h * (0.5 - flap) + 0.012), 0.0095, clasp, n=8, m=5, bone=bone, M=M)


def rivets(target, pts, r, mat, bone):
    for p in pts:
        ball((0, 0, 0), (r, r * 0.6, r), mat, n=7, m=4, bone=bone, M=stick(target, p, r * 0.15))


def katana(M, bone, steel, wrap, fit, L=0.86, w=0.034, curve=0.05, grip=0.2, flip=False, edge=None):
    """Blade along local -Y from the grip's front, edge down (-Z)."""
    V, F = [], []
    n = 16
    for i in range(n + 1):
        t = i / n
        y = -0.045 - t * L
        up = curve * t * t * 1.0
        ww = w * (1 - 0.22 * t)
        if t > 0.93:
            q = (t - 0.93) / 0.07
            edge_z = lerp(-ww * 0.5, ww * 0.5 - 0.002, q)
        else:
            edge_z = -ww * 0.5
        th = 0.0075 * (1 - 0.3 * t)
        V += [(0, y, up + ww * 0.5), (th, y, up + ww * 0.16), (0, y, up + edge_z), (-th, y, up + ww * 0.16)]
    for i in range(n):
        a, b = i * 4, i * 4 + 4
        for j in range(4):
            F.append((a + j, b + j, b + (j + 1) % 4, a + (j + 1) % 4))
    F += [(0, 1, 2, 3), (n * 4 + 3, n * 4 + 2, n * 4 + 1, n * 4)]
    part(V, F, steel, bone, M=M, angle=20, name='blade', flip=flip)
    # guard: a pierced disc
    pr = [(0.0, -0.045), (0.044, -0.045), (0.049, -0.041), (0.049, -0.035), (0.044, -0.031), (0.0, -0.031)]
    R = Matrix.Rotation(PI / 2, 4, 'X')
    lathe([(r, z) for r, z in [(0.001, -0.007), (0.043, -0.007), (0.05, -0.003), (0.05, 0.003), (0.043, 0.007), (0.001, 0.007)]], fit, n=20, bone=bone, M=M @ Matrix.Translation((0, -0.04, 0)) @ R, fn=lambda a, t: 1 + 0.05 * math.cos(a * 4))
    tube([(0, -0.035, 0), (0, grip * 0.5, -0.003), (0, grip, -0.012)], (0.0165, 0.021), wrap, n=10, steps=8, up=(0, 0, 1), bone=bone, M=M)
    for i in range(7):
        t = (i + 0.5) / 7
        y = lerp(-0.02, grip * 0.94, t)
        for q in (1, -1):
            tube([(0.0185 * q, y - 0.012, 0.012), (0.0205 * q, y, -0.002), (0.0185 * q, y + 0.012, -0.016)], 0.0045, wrap, n=5, steps=4, bone=bone, M=M)
    lathe([(0.001, 0), (0.021, 0), (0.024, 0.006), (0.022, 0.024), (0.012, 0.03), (0.001, 0.031)], fit, n=14, bone=bone, M=M @ Matrix.Translation((0, grip - 0.006, -0.012)) @ Matrix.Rotation(-PI / 2, 4, 'X'))


def rope_mat(name, col, dark):
    def b(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs
        t = g.m2('SINE', g.plus(g.mul(s[1], 330), g.mul(s[0], 170)))
        f = g.noise(W, 120, 3)
        c = g.mix(g.rng(t, -0.7, 0.6), dark, col)
        c = g.mix(g.mul(g.rng(f, 0.5, 0.8), 0.4), c, dark)
        return dict(col=c, rgh=0.85, h=g.plus(g.mul(t, 0.6), g.mul(f, 0.5)), hs=0.004)
    return surface(name, b, ao=0.7)


def links(pts, r, wire, mat, bone, n=None, every=1.55, **k):
    """A chain of rings along a curve."""
    P = bez(pts, 60)
    L = sum((P[i + 1] - P[i]).length for i in range(59))
    n = n or max(2, int(L / (r * every)))
    acc, seg = 0, 0
    for i in range(n):
        d = (i + 0.5) / n * L
        while seg < 58 and acc + (P[seg + 1] - P[seg]).length < d:
            acc += (P[seg + 1] - P[seg]).length
            seg += 1
        p = P[seg].lerp(P[seg + 1], (d - acc) / max(1e-6, (P[seg + 1] - P[seg]).length))
        t = (P[seg + 1] - P[seg]).normalized()
        f = frame(t, (0, 1, 0) if i % 2 else (1, 0.2, 0))
        ring = [p + f @ Vector((0, math.cos(TAU * j / 8) * r * 0.62, math.sin(TAU * j / 8) * r)) for j in range(9)]
        tube(ring, wire, mat, n=5, steps=9, bone=bone if not callable(bone) else (lambda v, q, _t=(i + .5) / n: bone(v, _t)), cap=(0, 0), **k)


def pauldron(s, mat, n=3, r=0.108, trim=None, studs=None, span=(-38, 92), wide=62, over=0.012, gap=4, th=0.012, dy=1.12, bone=None, flare=0.0):
    """Lapped plates over a shoulder, each a slice of an egg, the lower ones riding on the arm."""
    L = 'L' if s > 0 else 'R'
    M = armM(s)
    a0, a1 = span
    step = (a1 - a0) / n
    for i in reversed(range(n)):
        p0, p1 = math.radians(a0 + i * step), math.radians(a0 + (i + 1) * step + gap)
        rr = r + (n - 1 - i) * over
        w = math.radians(wide - i * 5)
        def f(u, v, p0=p0, p1=p1, rr=rr, w=w):
            y = (u - 0.5) * 2 * w
            p = lerp(p0, p1, v)
            k = rr * (1 + flare * v * v)
            d = Vector((math.sin(p) * math.cos(y), math.sin(y) * dy, math.cos(p) * math.cos(y)))
            return d * k + Vector((-0.005, 0, -0.012))
        b = bone or ((lambda v, a, b_, L=L: [('chest', 0.55), ('arm' + L, 0.45)]) if i == 0 else 'arm' + L)
        sheet(f, 12, 4, mat, bone=b, su=rr * w * 2, sv=rr * (p1 - p0), solid=th, M=M, flip=s < 0, offset=1, bevel=0.0035, seg=1, name='pauldron')
        if trim:
            tube([f(u / 14, 1) * 1.02 for u in range(15)], 0.0075, trim, n=6, steps=20, bone=b if not callable(b) else (lambda v, t, L=L: [('chest', 0.55), ('arm' + L, 0.45)]), M=M, flip=s < 0)
        if studs:
            for u in (0.14, 0.86):
                ball(f(u, 0.72) * (1 + th / rr), 0.0095, studs, n=8, m=5, bone='chest' if i == 0 else 'arm' + L, M=M)


def brows(mat, w=0.085, h=0.026, z=1.405, x=0.13, tilt=0.12, d=0.02, n=7):
    """Short thick brows sitting on the face."""
    for s in (1, -1):
        pts = []
        for i in range(5):
            t = i / 4 - 0.5
            xx = x + t * w
            zz = z + t * tilt * w * 2 - t * t * 0.03
            dx, dz = xx / HEAD_R[0], (zz - HEAD_C.z) / HEAD_R[2]
            pts.append((xx * s, -HEAD_R[1] * math.sqrt(max(0.02, 1 - dx * dx - dz * dz)) - d * 0.35, zz))
        tube(pts, lambda t: (h * (0.25 + 0.95 * math.sin(clamp(t * 0.86 + 0.14) * PI) ** 0.7), d * (0.5 + 0.5 * math.sin(clamp(t * 0.86 + 0.14) * PI))), mat, n=12, steps=14, up=(0, -1, 0), bone='head', flip=False)


def feather(M, L, w, mat, bone, th=0.006, bend=0.12, quill=None, notch=0.0, n=7, team=0):
    """A long vane from the origin along -Z, its face to -Y, tip curling back."""
    def f(u, v):
        prof = math.sin(min(1, v * 1.35 + 0.12) * PI / 2) * (1 - smooth((v - 0.72) / 0.28) * 0.97)
        x = (u - 0.5) * w * prof
        z = -v * L + abs(u - 0.5) * w * 0.9
        y = bend * L * v * v - 0.012 * (1 - abs(u - 0.5) * 2)
        if notch and v > 0.3 and (u < 0.01 or u > 0.99):
            x *= 1 - notch * (0.5 + 0.5 * math.sin(v * 40))
        return Vector((x, y, z))
    sheet(f, 4, n, mat, bone=bone, su=w, sv=L, solid=th, M=M, flip=False, team=team)
    if quill:
        tube([(0, -0.016, 0.0), (0, bend * L * 0.25 - 0.016, -L * 0.5), (0, bend * L * 0.72 - 0.014, -L * 0.85)], lambda t: 0.0042 * (1 - 0.7 * t), quill, n=5, steps=6, bone=bone, M=M)


def plume(M, L, w, mat, bone, bend, quill, k=17, seed=4):
    """A real feather: a quill and its barbs, a few of them parted."""
    rnd = random.Random(seed); mid = lambda v: Vector((0.012 * math.sin(v * 3.0), bend * L * v * v, -v * L))
    for s in (-1, 1):
        for i in range(k):
            v = 0.10 + 0.86 * i / (k - 1); wd = w * 0.62 * math.sin(min(1.0, (v - 0.04) * 1.9) * PI / 2) * (1 - 0.72 * smooth((v - 0.62) / 0.38)) * (0.90 if s < 0 else 1.0) * rnd.uniform(0.92, 1.06)
            gap = 0.05 if rnd.random() < 0.18 else 0.0; a = 0.62 + 0.55 * v + rnd.uniform(-0.05, 0.05)
            def f(p, q, v=v, wd=wd, a=a, s=s, gap=gap):
                o = mid(min(1.0, v + 0.0)); up = L * 0.86 / (k - 1) * 1.55; t = (1 - q ** 2.2 * 0.75)
                x = s * wd * (q * math.sin(a * 0.9) / math.sin(0.9)); z = -(wd * q * math.cos(a) * 1.25 + (p - 0.5) * up * t) + gap * q * 0.25 * s * 0
                return o + Vector((x, -0.018 * math.sin(q * PI * 0.55) + bend * 0.10 * q * v + (i % 2) * 0.0012, z))
            sheet(f, 2, 4, mat, bone=bone, su=w * 0.2, sv=w, solid=0.0035, M=M, flip=s > 0)
    tube([mid(-0.12) + Vector((0, -0.006, 0)), mid(0.25) + Vector((0, -0.006, 0)), mid(0.6) + Vector((0, -0.006, 0)), mid(0.99) + Vector((0, -0.004, 0))], lambda t: 0.0058 * (1 - 0.72 * t), quill, n=6, steps=9, bone=bone, M=M)


def coil(c, R, r, mat, bone, turns=4, M=None, sq=0.5, jit=0.01, seed=2):
    """A coil of rope hanging."""
    rnd = random.Random(seed)
    for i in range(turns):
        rr = R * (1 - 0.05 * rnd.random())
        o = Vector((rnd.uniform(-jit, jit), (i - (turns - 1) / 2) * r * 1.5, rnd.uniform(-jit, jit)))
        ph = rnd.random() * 6
        tube([Vector(c) + o + Vector((math.cos(TAU * j / 18) * rr, 0.006 * math.sin(j * 1.1 + ph), math.sin(TAU * j / 18) * rr)) for j in range(19)], r, mat, n=7, steps=30, bone=bone, M=M, cap=(0, 0))
    tube([Vector(c) + Vector((-0.012, -r * turns * 0.9, R * 0.75)), Vector(c) + Vector((0, -r * turns * 1.1, R)), Vector(c) + Vector((0.01, r * turns * 0.9, R * 1.12)), Vector(c) + Vector((0, r * turns, R * 0.7))], r, mat, n=7, steps=10, bone=bone, M=M)


def fringe(target_r, pts, mat, bone, n, L=0.06, w=0.012, th=0.004, out=(0, -1, 0), bones=None, seed=1, team=0):
    """Hide fringe hanging along a line."""
    rnd = random.Random(seed)
    P = bez(pts, n)
    for i, p in enumerate(P):
        l = L * (0.8 + 0.4 * rnd.random())
        o = Vector(out(p) if callable(out) else out).normalized()
        q = Vector((rnd.uniform(-1, 1) * 0.006, 0, 0))
        tube([p, p + o * 0.008 + q + Vector((0, 0, -l * 0.5)), p + o * 0.003 + q * 2 + Vector((0, 0, -l))], lambda t: (w / 2 * (1 - 0.35 * t), th / 2), mat, n=5, steps=4, up=o, pw=4, bone=bone if not callable(bone) else bone, team=team)


def mushroom(M, h, r, stem, capm, spot, bone):
    lathe([(0.0, 0), (r * 0.36, 0), (r * 0.28, h * 0.4), (r * 0.25, h * 0.8), (0.0, h * 0.85)], stem, n=10, bone=bone, M=M)
    lathe([(0.0, h * 0.72), (r * 0.6, h * 0.70), (r, h * 0.66), (r * 1.02, h * 0.74), (r * 0.82, h * 0.98), (r * 0.45, h * 1.14), (0.0, h * 1.19)], capm, n=16, bone=bone, M=M)
    if spot:
        for a, k in ((0.3, 0.5), (1.7, 0.62), (2.9, 0.4), (4.1, 0.66), (5.3, 0.55)):
            ball((math.cos(a) * r * k, math.sin(a) * r * k, h * (1.17 - 0.3 * k * k)), (r * 0.13, r * 0.13, r * 0.06), spot, n=7, m=4, bone=bone, M=M)


def flask(M, r, h, glass, cork, bone, ring=None):
    lathe([(0.0, 0), (r * 0.9, 0.0), (r, h * 0.12), (r, h * 0.55), (r * 0.5, h * 0.74), (r * 0.42, h * 0.86), (r * 0.5, h * 0.9), (0.0, h * 0.9)], glass, n=12, bone=bone, M=M)
    lathe([(0.0, h * 0.86), (r * 0.36, h * 0.86), (r * 0.42, h * 1.06), (0.0, h * 1.07)], cork, n=8, bone=bone, M=M)
    if ring:
        band((0, 0, h * 0.42), (r * 1.0, r * 1.0), h * 0.12, 0.004, ring, bone=bone, n=12, M=M)


def tassel(p, L, r, mat, bone, knot=None):
    lathe([(0.0, -L), (r, -L), (r * 0.8, -L * 0.45), (r * 0.42, -L * 0.1), (0.0, 0)], mat, n=10, bone=bone, c=p, fn=lambda a, t: 1 + 0.1 * math.sin(a * 5))
    if knot:
        ball(p, r * 0.8, knot, n=10, m=6, bone=bone)


def bow_knot(M, w, h, mat, bone, team=0, d=0.05):
    """A tied ribbon: two loops, a knot, no tails."""
    for s in (1, -1):
        def f(u, v, s=s):
            a = u * TAU
            t = v
            x = s * (0.01 + t * w / 2)
            open_ = math.sin(min(1, t * 1.1) * PI * 0.62)
            return Vector((x, math.cos(a) * d * 0.5 * (0.35 + 0.65 * open_), math.sin(a) * h / 2 * (0.25 + 0.85 * open_) + 0.012 * t))
        sheet(f, 14, 7, mat, bone=bone, su=w * 0.5, sv=w * 0.5, solid=0.008, M=M, flip=s < 0, team=team)
    ball((0, -d * 0.25, 0), (w * 0.09, d * 0.42, h * 0.24), mat, n=10, m=7, bone=bone, M=M, team=team)


def leaf(M, L, w, mat, bone, bend=0.4, n=5):
    def f(u, v):
        pr = math.sin(v ** 0.8 * PI) ** 0.8 + 0.03
        a = bend * v
        return Vector(((u - 0.5) * w * pr, -L * v * math.sin(a) , L * v * math.cos(a) - abs(u - 0.5) * w * 0.15 * pr))
    sheet(f, 2, n, mat, bone=bone, su=w, sv=L, solid=0.003, M=M)


def fern(M, L, w, mat, bone, n=7, bend=0.9):
    """A frond: a curved stem with leaflets each side."""
    P = [Vector((0, -L * math.sin(bend * t) * t, L * math.cos(bend * t * 0.9) * t)) for t in [i / (n + 1) for i in range(n + 2)]]
    tube(P, lambda t: 0.004 * (1 - 0.6 * t), mat, n=4, steps=8, bone=bone, M=M)
    for i in range(1, n + 1):
        t = i / (n + 1)
        l = w * math.sin((t * 0.8 + 0.16) * PI)
        d = (P[i + 1] - P[i - 1]).normalized()
        nrm = d.cross(Vector((1, 0, 0))).normalized()
        for s in (1, -1):
            a, b = P[i], P[i] + Vector((s * l, 0, 0)) + d * l * 0.45 - nrm * l * 0.12
            m = (a + b) / 2 + nrm * 0.004
            e = d * l * 0.17
            part([a - e * 0.4, m - e, b, m + e, a + e * 0.4], [(0, 1, 2, 3, 4)], mat, bone, M=M, solid=0.003, name='leaflet')


def axe_head(M, w, h, th, steel, bone, beard=0.0, back=0.35, edge=None, eye=0.03):
    """An axe bit cutting toward -Y, eye at the origin, height along Z."""
    pts = [(back * w * 0.4, h * 0.16), (0.0, h * 0.2), (-w * 0.45, h * 0.27), (-w * 0.86, h * 0.5), (-w * 0.97, h * 0.28), (-w, 0.0), (-w * 0.97, -h * 0.30), (-w * 0.84, -h * (0.55 + beard)), (-w * 0.42, -h * 0.26), (0.0, -h * 0.2), (back * w * 0.4, -h * 0.16)]
    n = len(pts)
    V, F = [], []
    # thick at the eye, thin at the edge
    def tk(y):
        return max(0.0012, th * (1 - clamp(-y / w) ** 1.3))
    for y, z in pts:
        V.append((tk(y) / 2, y, z))
    for y, z in pts:
        V.append((-tk(y) / 2, y, z))
    c = (-w * 0.3, 0)
    V += [(tk(c[0]) / 2 * 1.02, c[0], 0), (-tk(c[0]) / 2 * 1.02, c[0], 0)]
    for i in range(n):
        j = (i + 1) % n
        F.append((j, i, 2 * n))
        F.append((n + i, n + j, 2 * n + 1))
        F.append((i, j, n + j, n + i))
    ob = part(V, F, steel, bone, M=M, angle=28, bevel=0.003, seg=1, name='axe')
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()
    box((0, back * w * 0.2, 0), (th * 1.35, eye * 1.8, h * 0.42), steel, bone, bevel=0.005, M=M)


def weap(s, dx=0, dy=0, dz=0, k=1.0):
    """Where a weapon sits in a fist: local -Y is forward when the arm hangs."""
    return hand_m(s) @ Matrix.Translation((-0.005 + dx, dy, -0.018 + dz)) @ Matrix.Scale(k, 4)


def weap_bone(s):
    L = 'L' if s > 0 else 'R'
    return ('weap' + L, 'hand' + L, tuple(hand_m(s) @ Vector((-0.005, 0, -0.018))))


def done(name, extra, tip, **k):
    if os.environ.get('NOBAKE'):
        size = 0
    else:
        size = int(os.environ.get('SIZE', 2048))
    q = {a: k.pop(a) for a in ('tris', 'low') if a in k}
    q.setdefault('low', 15000)
    finish('heroes/' + name, extra, size=size, meta=dict(tips=tip, **k), **q)


def face_mask(mat, th0=0.612, wrap=0.55, nose=0.05, solid=0.014, wr=0.007, seed=0):
    """Cloth over nose and jaw. wrap: how far past the ears (PI/2 closes it behind)."""
    def mk(u, v):
        a = lerp(PI - wrap, TAU + wrap, u)
        mid = max(0, math.cos((u - 0.5) * (PI + 2 * wrap)))
        th = lerp(th0, 0.985, v)
        d = Vector((math.sin(th * PI) * math.cos(a), math.sin(th * PI) * math.sin(a), math.cos(th * PI)))
        s = 1.032 + nose * mid ** 6 * math.exp(-((v - 0.2) / 0.2) ** 2) + wr * math.sin(v * 26 + u * 7 + seed)
        return HEAD_C + Vector((d.x * HEAD_R[0] * s, d.y * HEAD_R[1] * s, d.z * HEAD_R[2] * s))
    return sheet(mk, 36, 10, mat, bone='head', su=1.6, sv=0.5, solid=solid, flip=True, weld=1e-5)


def nape(mat, lo=20, hi=160, n=9, z=(1.38, 1.22, 1.07), w=0.075, out=0.42, step=0.03, d=0.035, r0=0.37):
    """Locks down the back of the neck."""
    for i in range(n):
        a = math.radians(lerp(lo, hi, i / (n - 1)))
        x, y = math.cos(a), math.sin(a)
        lock([(x * r0, y * (r0 - 0.01), z[0]), (x * out, y * out, z[1]), (x * (out - 0.06), y * (out - 0.05), z[2] - step * (i % 2))], w, d, mat, up=(x, y, 0), steps=8)


def sleeve(s, mat, prof, fn=None, n=16, inner=True, **k):
    """prof [(down, r)...] from the shoulder. The top is rounded off for you; the open end is lined."""
    L = 'L' if s > 0 else 'R'
    r0 = prof[0][1]
    rr = [dict(p=(0, 0, prof[0][0] * -1 + r0 * 0.78), r=r0 * 0.24), dict(p=(0, 0, -prof[0][0] + r0 * 0.66), r=r0 * 0.6), dict(p=(0, 0, -prof[0][0] + r0 * 0.36), r=r0 * 0.88)]
    rr += [dict(p=(0, 0, -d), r=r) for d, r in prof]
    if inner:
        d, r = prof[-1]
        rr += [dict(p=(0, 0, -d - 0.002), r=r - 0.012), dict(p=(0, 0, -d + 0.05), r=r - 0.022)]
    return loft(rr, mat, n=n, bone=arm_w(L), M=armM(s), flip=s < 0, cap=(1, 1), fn=fn, name='sleeve', **k)


def yoke(mat, z0=0.965, z1=0.845, r0=(0.15, 0.142), r1=(0.285, 0.205), nu=36, nv=6, solid=0.014, arc=(0, TAU), wav=0.0, waves=8, team=0, rag=0.0, **k):
    """A short cape over both shoulders that rides with the arms."""
    full = abs(arc[1] - arc[0]) > TAU - 0.01
    def f(u, v):
        a = lerp(arc[0], arc[1], u)
        ca, sa = math.cos(a), math.sin(a)
        t = v
        w = 1 + wav * math.sin(a * waves) * v
        drop = 0.03 * (abs(sa)) * v
        if rag:
            t = v * (1 - rag * (0.5 + 0.5 * math.sin(a * 17 + math.sin(a * 5) * 3)) * smooth((v - 0.5) * 2))
        return Vector((ca * lerp(r0[0], r1[0], math.sin(t * PI / 2)) * w, sa * lerp(r0[1], r1[1], math.sin(t * PI / 2)) * w, lerp(z0, z1, t ** 1.6) - drop))
    def bw(v, a, b):
        k = smooth((abs(v.x) - 0.13) / 0.13) * 0.62
        L = 'L' if v.x > 0 else 'R'
        return [('chest', 1 - k), ('arm' + L, k)]
    f.__dict__['bw'] = bw
    sheet(f, nu, nv, mat, bone=bw, su=1.5, sv=0.2, solid=solid, flip=True, weld=1e-5 if full else 0, team=team, name='yoke', **k)
    return f


def spike(p, d, L, w, th, mat, bone='head', curl=(0, 0, 0), steps=7):
    """One tuft of hair from p, going d and bending by curl: broad at the root, sharp at the tip."""
    p, d, c = Vector(p), Vector(d).normalized(), Vector(curl)
    out = (p - HEAD_C).normalized()
    lock([p - d * 0.05, p + d * L * 0.5 + c * L * 0.25, p + d * L + c * L], w, th, mat, bone=bone, up=tuple(out), steps=steps, n=8, shape=lambda t: max(0.03, (1 - t) ** 0.75 * (0.78 + 0.5 * math.sin(min(1, t * 2.2) * PI))))


def lantern(M, bone, frame_, glass, cap_, k=1.0):
    """A storm lantern hanging from the origin."""
    q = M @ Matrix.Scale(k, 4)
    tube([(-0.05, 0, -0.045), (-0.045, 0, -0.012), (0, 0, 0.004), (0.045, 0, -0.012), (0.05, 0, -0.045)], 0.0065, frame_, n=6, steps=12, bone=bone, M=q)
    lathe([(0.0, -0.205), (0.05, -0.205), (0.056, -0.195), (0.056, -0.175), (0.045, -0.165), (0.0, -0.165)], cap_, n=18, bone=bone, M=q)
    lathe([(0.0, -0.166), (0.036, -0.166), (0.05, -0.14), (0.052, -0.115), (0.044, -0.085), (0.034, -0.078), (0.0, -0.078)], glass, n=16, bone=bone, M=q)
    lathe([(0.0, -0.08), (0.054, -0.08), (0.057, -0.07), (0.04, -0.052), (0.03, -0.045), (0.028, -0.03), (0.035, -0.027), (0.02, -0.014), (0.0, -0.012)], cap_, n=18, bone=bone, M=q)
    for i in range(6):
        a = TAU * i / 6
        tube([(math.cos(a) * 0.052, math.sin(a) * 0.052, -0.176), (math.cos(a) * 0.063, math.sin(a) * 0.063, -0.125), (math.cos(a) * 0.052, math.sin(a) * 0.052, -0.072)], 0.0042, frame_, n=5, steps=7, bone=bone, M=q)
    band((0, 0, -0.125), (0.060, 0.060), 0.007, 0.004, frame_, bone=bone, n=18, M=q)


def fishhook(M, r, w, mat, bone):
    tube([(0, 0, 0), (0, 0, -r * 1.4), (0, -r * 0.2, -r * 2.2), (0, -r * 1.0, -r * 2.55), (0, -r * 1.7, -r * 2.0), (0, -r * 1.75, -r * 1.35)], lambda t: w * (1 - 0.75 * smooth((t - 0.75) / 0.25)), mat, n=7, steps=16, bone=bone, M=M)
