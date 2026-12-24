"""Pieces the three maps share: leaves, rubble, ground patterns."""
import math, random
import numpy as np
import bpy
from mathutils import Vector, Matrix
from kit import *
from wear import *


def ss(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def leafage(c, r, n, size, mat, seed=1, up=0.35, sway=1, wide=0.55, low=-0.55, core=None, lift=0.0, droop=0.0, bone='hips'):
    """A crown of leaves: single leaves laid over a lump, all facing out."""
    rn = random.Random(seed)
    r = r if isinstance(r, tuple) else (r, r, r)
    if core:
        ball(c, tuple(q * 0.86 for q in r), core, n=12, m=8, bone=bone, team=sway, fn=lambda d: 1 + 0.10 * math.sin(d.x * 7 + seed) * math.sin(d.y * 6 + d.z * 5))
    V, F, UV = [], [], []
    k = 0
    for i in range(n):
        z = 1 - 2 * (i + 0.5) / n
        if z < low:
            continue
        a = i * 2.399963 + rn.uniform(-0.3, 0.3)
        s = math.sqrt(max(0, 1 - z * z))
        d = Vector((s * math.cos(a), s * math.sin(a), z))
        lump = 1 + 0.10 * math.sin(d.x * 7 + seed) * math.sin(d.y * 6 + d.z * 5) + rn.uniform(-0.07, 0.10)
        p = Vector(c) + Vector((d.x * r[0], d.y * r[1], d.z * r[2])) * lump
        nn = (Vector((d.x / r[0], d.y / r[1], d.z / r[2])).normalized() + Vector((rn.uniform(-0.45, 0.45), rn.uniform(-0.45, 0.45), rn.uniform(-0.2, 0.5) + up))).normalized()
        t = nn.cross(Vector((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-0.2, 0.2)))).normalized()
        if droop:
            t = (t + Vector((0, 0, -droop))).normalized(); nn = t.cross(nn.cross(t)).normalized()
        b = nn.cross(t)
        L = size * rn.uniform(0.7, 1.25); w = L * wide * 0.5
        q = [p - t * L * 0.5, p - t * L * 0.08 + b * w - nn * L * 0.05, p + t * L * 0.5 - nn * L * 0.12, p - t * L * 0.08 - b * w - nn * L * 0.05, p + nn * L * 0.05 - t * L * 0.05]
        V += q
        F += [(k, k + 4, k + 1), (k + 1, k + 4, k + 2), (k + 2, k + 4, k + 3), (k + 3, k + 4, k)]
        k += 5
    ob = part([v + Vector((0, 0, lift)) for v in V], [f[::-1] for f in F], mat, bone=bone, team=sway, angle=180)
    return ob


def shard(c, r, mat, seed=1, n=9, m=6, sq=(1, 1, 1), rot=None, flat=True):
    """A broken piece of stone."""
    rn = random.Random(seed)
    pl = [(Vector((rn.gauss(0, 1), rn.gauss(0, 1), rn.gauss(0, 1))).normalized(), rn.uniform(0.55, 0.85)) for _ in range(9)]
    def fn(d):
        k = 1.0
        for p, h in pl:
            q = d.dot(p)
            if q > h * 0.8:
                k = min(k, h * 0.85 / q)
        return k
    M = Matrix.Translation(c) @ (rot.to_4x4() if rot else Matrix())
    return ball((0, 0, 0), (r * sq[0], r * sq[1], r * sq[2]), mat, n=n, m=m, bone='hips', fn=fn, M=M, angle=28)


def hexp(*a):
    return a


# ---------------------------------------------- patterns in the floor (distance: positive inside the line)
def line(d, w):
    return w - np.abs(d)


def ring(x, y, r, w):
    return w - np.abs(np.sqrt(x * x + y * y) - r)


def star(x, y, n, r0, r1, turn=0.0):
    """Filled star with n points."""
    a = np.arctan2(y, x) + turn
    l = np.sqrt(x * x + y * y)
    s = np.pi / n
    a = np.abs((a + s) % (2 * s) - s)
    px, py = l * np.cos(a), l * np.sin(a)
    ax, ay = r1, 0.0
    bx, by = r0 * math.cos(s), r0 * math.sin(s)
    ex, ey = bx - ax, by - ay
    k = (ex * (py - ay) - ey * (px - ax)) / math.hypot(ex, ey)
    return k


def ringrow(x, y, r, n, s):
    """n discs round a circle."""
    a = np.arctan2(y, x)
    k = 2 * np.pi / n
    a = (a + k / 2) % k - k / 2
    l = np.sqrt(x * x + y * y)
    return s - np.sqrt((l * np.cos(a) - r) ** 2 + (l * np.sin(a)) ** 2)


def mx(*a):
    r = a[0]
    for q in a[1:]:
        r = np.maximum(r, q)
    return r


def lanefield(X, Y, half=5.6, base=8.9):
    """How far inside the lane or either base."""
    return mx(np.where(np.abs(X) < 40, half - np.abs(Y), -9), base - np.sqrt((np.abs(X) - 39) ** 2 + Y ** 2))


def poly(u, v, pts, period=None, closed=False):
    """Distance to a drawn line; with a period it repeats along u."""
    if period:
        u = np.mod(u, period)
    best = np.full(np.shape(u), 99.0, np.float32)
    P_ = list(pts) + ([pts[0]] if closed else [])
    for o in ((-period, 0, period) if period else (0,)):
        for (x1, y1), (x2, y2) in zip(P_[:-1], P_[1:]):
            dx, dy = x2 - x1, y2 - y1; l = dx * dx + dy * dy + 1e-12
            t = np.clip(((u - o - x1) * dx + (v - y1) * dy) / l, 0, 1)
            best = np.minimum(best, np.hypot(u - o - x1 - dx * t, v - y1 - dy * t))
    return best


def border(X, Y, x0, x1, v0, h, period, lines, stroke=0.045, rail=0.05):
    """A band of repeated drawing along both sides of the lane, between two rails. v runs from the lane's edge inward."""
    AX = np.abs(X); v = v0 - np.abs(Y); on = (AX > x0) & (AX < x1) & (v > -0.3) & (v < h + 0.3)
    s = np.full(X.shape, -9, np.float32)
    if on.any():
        a, b = (AX[on] - x0) * np.where(Y[on] > 0, 1, 1), v[on]
        k = np.maximum(rail - np.abs(b), rail * 0.7 - np.abs(b - h))
        for pts, st in lines:
            k = np.maximum(k, st - poly(a, b, pts, period))
        s[on] = np.maximum(k, -0.4)
        # both ends are closed
        s[on] = np.maximum(s[on], np.where((b > -rail) & (b < h + rail * 0.7), 0.05 - np.minimum(np.abs(AX[on] - x0 - 0.06), np.abs(AX[on] - x1 + 0.06)), -9))
    return s


KEY = [([(0.10, 0.0), (0.10, 0.50), (0.74, 0.50), (0.74, 0.17), (0.34, 0.17), (0.34, 0.33), (0.54, 0.33)], 0.036)]


def curl(cx, cy, r, turns=1.35, n=22, a0=-1.2, s=1):
    return [(cx + math.cos(a0 + s * turns * TAU * i / n) * r * (1 - 0.86 * i / n), cy + math.sin(a0 + s * turns * TAU * i / n) * r * (1 - 0.86 * i / n)) for i in range(n + 1)]


WAVE = [([(0.0, 0.05), (0.18, 0.10), (0.34, 0.24)] + curl(0.56, 0.29, 0.20, 1.2, 20, 2.9, -1), 0.034), ([(0.50, 0.02), (0.70, 0.06), (0.92, 0.05)], 0.026)]
