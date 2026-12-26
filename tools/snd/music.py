# The music: an orchestra worked out from numbers, and the pieces it plays. Every map has a piece in three layers that lock together:
# a calm one that always plays, one with the drive of a walk to war, and one for the fight itself. The game fades them by how tense it is.
import sys, os, json, subprocess
from concurrent.futures import ProcessPoolExecutor
from synth import *
import scipy.io.wavfile as wv
from sfx import flap, growl
# ------------------------------------------------------------------ the players
def body(f, pk): return 1 + sum(g * np.exp(-.5 * (np.log2(np.maximum(f, 20) / c) / w) ** 2) for c, w, g in pk)
def sp_bow(k, f, b): q = k * f; return k ** -(1.02 - .12 * b) * (.25 + np.abs(np.sin(np.pi * k * .11))) * body(q, [(285, .16, 1.0), (455, .14, 1.3), (700, .2, .5), (1150, .2, .3), (2500, .35, 1.2)]) / (1 + (q / (2300 + 2400 * b)) ** 3)
def sp_low(k, f, b): q = k * f; return k ** -(1.05 - .1 * b) * (.3 + np.abs(np.sin(np.pi * k * .13))) * body(q, [(110, .3, .8), (230, .2, 1.1), (420, .2, .8), (900, .3, .5), (1700, .3, .5)]) / (1 + (q / (1300 + 1700 * b)) ** 3)
def sp_horn(k, f, b): q = k * f; return np.exp(-(q / (620 + 1500 * b)) ** 1.15) * body(q, [(440, .3, 1.2), (900, .3, .3)]) * (.55 + .45 * (k > 1))
def sp_brass(k, f, b): q = k * f; return np.exp(-(q / (1000 + 3400 * b)) ** 1.1) * body(q, [(600, .35, .8), (1250, .3, 1.), (2300, .3, .5)]) * (.5 + .5 * (k > 1))
def sp_ah(k, f, b): q = k * f; return k ** -1.25 * body(q, [(730, .13, 7), (1120, .12, 5), (2700, .1, 3), (3500, .1, 1.6)]) / (1 + (q / 4200) ** 4)
def sp_oo(k, f, b): q = k * f; return k ** -1.5 * body(q, [(340, .2, 5), (820, .16, 2.4), (2350, .1, .8)]) / (1 + (q / 2600) ** 3)
def sp_flute(k, f, b): return np.select([k == 1, k == 2, k == 3, k == 4, k == 5], [1, .36 + .3 * b, .22 * b + .05, .07 * b, .03 * b], .008 * b / k)
def sp_pan(k, f, b): return np.select([k == 1, k == 2, k == 3, k == 4, k == 5], [1, .06, .24 * b + .05, .02, .07 * b], .003)
def sp_reed(k, f, b): q = k * f; return k ** -.75 * (1 - .55 * (k % 2 == 0)) * body(q, [(1050, .3, 1.6), (2700, .25, .8)]) / (1 + (q / 3400) ** 3)
_tb = {}
def table(sp, f, b):
    key = (sp.__name__, round(f, 2), b)
    if key not in _tb:
        K = int(min(90, 15500 / f)) or 1; k = np.arange(1, K + 1); a = sp(k.astype(float), f, b); q = np.zeros(1025, complex); g = np.random.default_rng(int(f * 7) % 9999); q[1:K + 1] = a * np.exp(1j * (g.uniform(0, TAU, K) if K > 1 else 0)); w = np.fft.irfft(q, 2048); w /= np.sqrt((w ** 2).mean()); _tb[key] = np.append(w, w[0])
    return _tb[key]
def look(w, p): p = (p % 1) * 2048; i = p.astype(int); f = p - i; return w[i] * (1 - f) + w[i + 1] * f
def play(sp, f, d, v=.7, n=5, det=7, vib=(5.4, 11, .25), a=.09, r=.22, wide=.5, br=(.25, .8), scoop=0., bow=0., swell=.15, trem=0.):
    m = N(d + r); t = np.arange(m) / SR; o = np.zeros((2, m)); s0, s1 = table(sp, f, br[0]), table(sp, f, br[1])
    for i in range(n):
        dl = rr(0, .028) if n > 1 else 0; at = a * rr(.8, 1.25); e = np.clip((t - dl) / at, 0, 1); e = e * e * (3 - 2 * e); e *= np.clip((d + r - t) / r, 0, 1) ** 1.4; sw = 1 - swell + swell * np.sin(np.pi * np.clip(t / d, 0, 1))
        c = rr(-det, det) + 5 * np.interp(t, np.linspace(0, d + r, 6), [rr(-.7, .7) for _ in range(6)]); vd = np.clip((t - vib[2]) / .35, 0, 1) * vib[1] * rr(.75, 1.25); c = c + vd * np.sin(TAU * vib[0] * rr(.92, 1.08) * t + rr(0, TAU)) - scoop * np.exp(-t / .05)
        p = np.cumsum(f * 2 ** (c / 1200)) / SR + rr(0, 1); b = np.clip(v * 1.1 * e * sw, 0, 1); x = (look(s0, p) * (1 - b) + look(s1, p) * b) * e * sw
        if trem: x *= .55 + .45 * np.abs(np.sin(np.pi * trem * rr(.97, 1.03) * t + rr(0, 3)))
        q = .5 + wide * ((i + .5) / n - .5) if n > 1 else .5; o[0] += x * np.cos(q * np.pi / 2); o[1] += x * np.sin(q * np.pi / 2)
    if bow: o += air(m / SR, np.full(m, min(5200, f * 6)), .8)[:m] * bow * np.clip(t / (a * .5), 0, 1) * np.exp(-t * 3)
    return o / np.sqrt(n) * v ** 1.3 * .3
def violins(f, d, v=.7, **k): return play(sp_bow, f, d, v, **{'n': 8, 'det': 9, 'a': .11, 'r': .26, 'bow': .05, **k})
def cellos(f, d, v=.7, **k): return play(sp_low, f, d, v, **{'n': 6, 'det': 8, 'vib': (5, 9, .3), 'a': .12, 'r': .28, 'bow': .04, **k})
def solo(f, d, v=.7, **k): return play(sp_bow, f, d, v, **{'n': 1, 'det': 1, 'vib': (5.6, 17, .22), 'a': .07, 'r': .18, 'scoop': 25, 'bow': .12, **k})
def horns(f, d, v=.7, **k): return play(sp_horn, f, d, v, **{'n': 3, 'det': 5, 'vib': (4.6, 4, .5), 'a': .07, 'r': .2, 'scoop': 38, 'swell': .3, 'wide': .3, **k})
def brass(f, d, v=.8, **k): return play(sp_brass, f, d, v, **{'n': 4, 'det': 5, 'vib': (4.8, 5, .5), 'a': .035, 'r': .14, 'scoop': 45, 'swell': .25, 'wide': .5, 'br': (.15, 1.), **k})
def choir(f, d, v=.7, oo=0, **k): x = play(sp_oo if oo else sp_ah, f, d, v, **{'n': 7, 'det': 13, 'vib': (5.2, 20, .3), 'a': .2, 'r': .4, 'wide': .8, **k}); return x + air(x.shape[1] / SR, np.full(x.shape[1], 2400. if oo else 3300.), .5) * .035 * v * np.clip(np.arange(x.shape[1]) / SR / .3, 0, 1) * np.clip((x.shape[1] - np.arange(x.shape[1])) / SR / .4, 0, 1)
def flute(f, d, v=.7, br=.10, **k):
    x = play(sp_flute, f, d, v, **{'n': 1, 'det': 1, 'vib': (5., 13, .28), 'a': .05, 'r': .1, 'scoop': 30, 'swell': .25, **k}); m = x.shape[1]; t = np.arange(m) / SR; e = np.clip(t / .03, 0, 1) * np.clip((m / SR - t) / .1, 0, 1); return x + (air(m / SR, np.full(m, f * 1.02), .10) * 1.6 + air(m / SR, np.full(m, min(6000, f * 3)), .6) * .5) * br * v * e * (1 + 2 * np.exp(-t / .05))
def shaku(f, d, v=.7, **k): return flute(f, d, v, .26, **{'vib': (4.7, 24, .45), 'scoop': 95, 'a': .06, 'swell': .4, **k})
def panfl(f, d, v=.7, **k):
    x = play(sp_pan, f, d, v, **{'n': 1, 'det': 1, 'vib': (5.2, 10, .3), 'a': .03, 'r': .1, 'scoop': 20, **k}); m = x.shape[1]; t = np.arange(m) / SR; return x + (air(m / SR, np.full(m, f), .16) * 1.8 + air(m / SR, np.full(m, min(5200, f * 2.9)), .5) * .7) * .22 * v * np.clip(t / .015, 0, 1) * np.clip((m / SR - t) / .1, 0, 1) * (.6 + 2.4 * np.exp(-t / .045))
def string(f, d, bright=.5, damp=.996, pick=.13, k0=0.):    # a plucked string: a burst running round a loop that wears it down
    n = N(d); P = SR / f; L = int(P - .5); fr = P - .5 - L; x = np.zeros(n); b = noise((L + 1) / SR)[:L]; b = lp(b, 1200 + 9000 * bright, 1) if bright < .98 else b; q = np.arange(L); c = b - np.roll(b, int(L * pick)); x[:L] = c / (np.abs(c).max() + 1e-9)
    a = np.zeros(L + 3); a[0] = 1; g = damp ** (1 if f < 200 else (200 / f) ** .4 * 1.0); h = np.array([(1 - fr) * .5, .5, fr * .5]) * g; a[L:L + 3] -= h; y = sg.lfilter([1], a, x); return y * np.exp(-np.arange(n) / SR * k0)
def spread(x, p=0.): q = (p + 1) * np.pi / 4; return np.stack([x * np.cos(q), x * np.sin(q)])
def harp(f, d=1.8, v=.7, p=0.): x = string(f, d, .28 + .3 * v, .9975, .3, 1.1); return spread(eq(eq(x, 240, 3), 2600, -4) * v * .4 * np.clip((d - T(d)) / .15, 0, 1), p)
def koto(f, d=1.6, v=.7, p=0.):
    x = string(f, d, .75, .9965, .09, 1.5); t = T(d); i = np.arange(len(x)) + np.cumsum(.006 * np.exp(-t / .05)); x = np.interp(i, np.arange(len(x)), x); return spread(eq(eq(shelf(x, 3000, 2), 700, 4), 1500, 3) * v * .4 * np.clip((d - t) / .15, 0, 1) + wood(d, 640, 60) * .05 * v, p)
def lute(f, d=.8, v=.7, p=0.): x = string(f, d, .9, .992, .07, 4.); return spread((eq(x, 900, 5) + np.tanh(x * 3) * .15) * v * .4 + bp(noise(d), 700, 4000) * perc(d, .0004, 90) * .5 * v, p)
def pizz(f, d=.6, v=.7, p=0.): x = string(f, d, .3, .985, .2, 5.); return spread(eq(x, 220, 4) * v * .5 + lp(noise(d), 500) * perc(d, .001, 60) * .4 * v, p)
def marimba(f, d=1., v=.7, p=0.): return spread((modal(d, f * np.array([1, 3.98, 9.9]), [1, .28 * v, .08 * v], [5.5, 14, 30], .0012) * .5 + wood(d, 900, 90) * .06) * v, p)
def kalimba(f, d=1.2, v=.7, p=0.): x = modal(d, f * np.array([1, 2.0, 5.4, 6.3, 14.7]), [1, .06, .22 * v, .1, .06], [3.6, 6, 16, 18, 40], .0015); return spread((x * .45 + res(noise(d), f * 2.7, 8) * perc(d, .001, 40) * .9) * v, p)
def bell(f, d=4., v=.6, p=0.): return spread(modal(d, f * BELL[:10], [.5, .8, .3, .2, .5, .2, .2, .3, .2, .1], [.7, .9, 1.4, 1.6, 1.8, 2.6, 2.8, 3.2, 4.4, 6], .002, .0012) * .25 * v, p)
def gong(f=62, d=6., v=.7): n = 26; g = np.array([1] + [rr(1.3, 14) for _ in range(n - 1)]); x = modal(d, f * np.sort(g), np.array([1.] + [rr(.2, .7) for _ in range(n - 1)]), .5 + np.linspace(0, 2.8, n), .03, .002); return spread(x * .12 * v * np.minimum(1, T(d) / .02 + .3), 0)
def taiko(s=1., d=1.1, v=.8, p=0.): f = 62 / s; x = drop(d, f * 2.1, f, .03, 5.5 + 2 / s) * 1.1 + modal(d, f * SKIN[:7] * 1.02, [0, .5, .4, .3, .25, .2, .15], 9 + np.arange(7) * 2.) * .5 + lp(noise(d), 900 + 1500 * v) * perc(d, .0008, 42) * .9 * v + wood(d, 330, 60) * .12; return spread(sat(x, 1.2) * v * .8, p)
def frame(d=.5, v=.7, hi=0, p=0.): return spread((modal(d, 175 * SKIN[:8], [.8, .5, .4, .3, .3, .2, .2, .1], 15 + np.arange(8) * 3.) * .5 + bp(noise(d), 900, 5200) * perc(d, .0006, 60) * .7 if not hi else bp(noise(d), 1500, 7000) * perc(d, .0005, 75) + modal(d, 330 * SKIN[:5], [.3] * 5, [30, 34, 38, 44, 50]) * .4) * v * .7, p)
def log(f, d=.5, v=.7, p=0.): return spread(wood(d, f, 13) * .55 * v + drop(d, f * 1.4, f, .012, 16) * .4 * v, p)
def shaker(d=.09, v=.5, p=0.): return spread(hp(noise(d), 4200) * smooth(d, (0, 0), (d * .35, 1), (d, 0)) ** 1.5 * v * .8, p)
def tamb(d=.25, v=.5, p=0.): return spread((modal(d, np.array([4300, 5600, 6900, 8200, 9700, 11300]), [.3] * 6, [22, 24, 26, 28, 30, 34], .001, .004) * .3 + hp(noise(d), 5500) * perc(d, .001, 28) * .5) * v, p)
def snare(d=.3, v=.7, p=0.): return spread((modal(d, 185 * SKIN[:5], [.6, .4, .3, .2, .2], [20, 24, 28, 32, 36]) * .5 + bp(noise(d), 1100, 8500) * perc(d, .0008, 17) * .9) * v * .7, p)
def timp(f, d=1.8, v=.8): return spread(modal(d, f * np.array([1, 1.504, 1.98, 2.44, 2.9]), [1, .7, .5, .3, .2], [2.4, 3, 3.8, 5, 6], .002) * .5 * v + lp(noise(d), 700) * perc(d, .001, 50) * .5 * v, .1)
def cymbal(d=2.4, v=.6, swell=0.):
    x = hp(noise(d), 3200) * .5 + modal(d, np.exp(np.random.default_rng(3).uniform(np.log(1800), np.log(11000), 40)), [.09] * 40, [1.8] * 40, .001, .003); t = T(d); e = (np.clip(t / swell, 0, 1) ** 2.4 * np.exp(-np.maximum(0, t - swell) * 2.6)) if swell else (np.exp(-t * 1.9) + np.exp(-t * 14)) * .7; return np.stack([x, np.roll(x, 311)]) * e * v * .4
# ------------------------------------------------------------------ the page
class Page:
    def __init__(s, bpm, bars, space='hall', beats=4, name=''): s.bt = 60 / bpm; s.L = N(s.bt * beats * bars); s.bars, s.beats, s.space, s.name, s.parts = bars, beats, space, name, []
    def part(s, level, send=.3): s.parts.append([np.zeros((2, s.L + N(6))), level, send]); return s.parts[-1][0]
    def at(s, o, x, beat, j=.006):
        t = max(0, beat * s.bt + (R.g.normal(0, j) if j else 0)); put(o, x, t)
    def line(s, o, fn, notes, start=0., v=.7, leg=1.0, tr=0, **k):         # 'A4:1 D5:1.5 r:2'
        b = start
        for w in notes.split():
            q, d = w.split(':'); d = eval(d)
            if q != 'r': s.at(o, fn(hz(q) * 2 ** (tr / 12), max(.08, d * s.bt * leg), v * rr(.9, 1.08) * (1.06 if (b % s.beats) < .01 else 1), **k), b)
            b += d
        return b
    def mix(s, loop=True, trim_db=0.):
        o = np.zeros((2, s.L + N(6))); w = np.zeros_like(o)
        for x, lv, send in s.parts:
            m = shelf(hp(x.mean(0), 90), 1700, 3.5); k = N(.4); c = np.cumsum(np.insert(m * m, 0, 0)); e = (c[k:] - c[:-k])[::N(.1)] / k; e = e[e > e.max() * .02]; g = 10 ** ((lv - 10 * np.log10(np.percentile(e, 80) + 1e-12)) / 20); o += x * g; w += x * g * send
        h = room(s.space); y = np.stack([conv(w[c], h[c]) for c in (0, 1)]); y = hp(y, 160, 1); n = s.L + N(6); o = o + y[:, :n] * 1.3; o = hp(o, 40, 1); o = o - lp(o, 95, 1) * .42     # drums that boom without burying the tune
        if loop:
            a = o[:, :s.L].copy(); tail = o[:, s.L:]; a[:, :tail.shape[1]] += tail[:, :s.L]; o = a
        o = o * 10 ** (trim_db / 20); return np.tanh(o * .9) / .9 if np.abs(o).max() > .8 else o
def chord(s): return [hz(q) for q in s.split()]
def pads(P, o, fn, ch, v=.5, bars=1, **k):
    for i, c in enumerate(ch):
        for f in chord(c): P.at(o, fn(f, P.bt * P.beats * bars * 1.02, v * rr(.92, 1.05), **k), i * P.beats * bars, .012)
# ------------------------------------------------------------------ Home: Parcadia
def menu(_):
    P = Page(76, 16, 'hall', name='menu'); ch = ['D3 A3 D4 F4', 'Bb2 F3 Bb3 D4', 'F3 C4 F4 A4', 'C3 G3 C4 E4', 'D3 A3 D4 F4', 'Bb2 F3 Bb3 D4', 'G2 D3 G3 Bb3', 'A2 E3 A3 C#4', 'D3 A3 D4 F4', 'Bb2 F3 Bb3 D4', 'F3 C4 F4 A4', 'E3 G3 C4 E4', 'G2 D3 Bb3 D4', 'F3 A3 D4 F4', 'Bb2 F3 Bb3 D4', 'A2 E3 A3 C#4']
    a = 'A4:1 D5:1.5 E5:.5 F5:1 F5:1.5 E5:.5 D5:2 C5:1 F5:1.5 G5:.5 A5:1 G5:3 E5:1 F5:1.5 E5:.5 D5:1 A4:1 Bb4:1 D5:1.5 C5:.5 Bb4:1 G4:1 Bb4:1 D5:1 G5:1 E5:2 C#5:2'; b = 'A5:1.5 G5:.5 F5:1 D5:1 F5:1.5 G5:.5 F5:2 A5:1.5 Bb5:.5 A5:1 F5:1 G5:1.5 F5:.5 E5:1 G5:1 Bb5:2 A5:1 G5:1 A5:2 F5:1 D5:1 D5:1 F5:1 Bb5:1 A5:1 G5:1 E5:1 C#5:1 E5:1'
    pads(P, P.part(-29, .45), cellos, [' '.join(c.split()[:2]) for c in ch], .5); pads(P, P.part(-30, .5), violins, [' '.join(c.split()[1:]) for c in ch], .42, a=.22)
    h = P.part(-25, .45)
    for i, c in enumerate(ch):
        f = chord(c); q = [f[0], f[1], f[2], f[3], f[2] * 2, f[3], f[2], f[1]]
        for j, x in enumerate(q): P.at(h, harp(x if x > 90 else x * 2, 2.4, .5 + .2 * (j == 0) + rr(-.05, .05), -.35 + .1 * j), i * 4 + j * .5)
    m = P.part(-21, .4); P.line(m, horns, a, 0, .62, 1.02, -12); f = P.part(-29, .5); P.line(f, flute, a, 0, .5, .98); s = P.part(-20.5, .4); P.line(s, violins, b, 32, .72, 1.04); P.line(s, violins, b, 32, .5, 1.04, -12); P.line(m, horns, b, 32, .55, 1.02, -12)
    c = P.part(-28, .6); pads(P, c, choir, [' '.join(q.split()[1:]) for q in ch[8:]], .5) if 0 else [P.at(c, choir(f, P.bt * 4.05, .5), 32 + i * 4, .02) for i, q in enumerate(ch[8:]) for f in chord(q)[1:]]
    d = P.part(-27, .45); [P.at(d, taiko(1.5, 1.6, .55 if i < 8 else .8), i * 4, .004) for i in range(0, 16, 2)]; [P.at(d, taiko(1.2, 1.2, .5), i * 4 + 2.5, .004) for i in range(8, 16)]; [P.at(d, timp(hz('A2'), .6, .25 + .06 * j), 28 + j * .25 + 2, .004) for j in range(8)]
    y = P.part(-33, .4); P.at(y, cymbal(4, .6, P.bt * 3), 29, 0); P.at(y, cymbal(3.4, .5), 32, 0); P.at(y, cymbal(3, .4, P.bt * 2), 62, 0); e = P.part(-33, .6); [P.at(e, bell(hz(q), 4, .5, .4), t) for q, t in (('D5', 0), ('A5', 16), ('D6', 32), ('A5', 48))]
    return P.mix()
# ------------------------------------------------------------------ Crownfall: bright, wide, a palace at sunrise
CF = ['D3 A3 D4 F#4', 'C#3 A3 C#4 E4', 'B2 F#3 B3 D4', 'G2 D3 B3 D4', 'F#2 A3 D4 F#4', 'G2 D3 B3 D4', 'E3 G3 B3 E4', 'A2 E3 A3 C#4', 'B2 F#3 B3 D4', 'F#2 C#3 A3 C#4', 'G2 D3 G3 B3', 'D3 A3 D4 F#4', 'E3 G3 B3 E4', 'B2 F#3 B3 D4', 'G2 D3 B3 D4', 'A2 E3 A3 C#4']
CFm = 'A4:1 D5:1.5 E5:.5 F#5:1 E5:1.5 D5:.5 C#5:2 D5:1 F#5:1.5 G5:.5 A5:1 G5:1.5 F#5:.5 D5:2 F#5:1.5 G5:.5 A5:1 D5:1 B5:1.5 A5:.5 G5:2 G5:1 F#5:1 E5:1 G5:1 A5:2 E5:2 F#5:1.5 E5:.5 D5:1 B4:1 C#5:1.5 D5:.5 C#5:1 A4:1 B4:1 D5:1 G5:1.5 F#5:.5 F#5:3 r:1 G5:1.5 F#5:.5 E5:1 B4:1 D5:1.5 E5:.5 F#5:2 G5:1 A5:1 B5:1.5 A5:.5 A5:2 G5:1 E5:1'
CFn = 'F#5:4 E5:3 C#5:1 D5:4 B4:2 D5:2 A5:3 F#5:1 G5:4 E5:2 G5:2 E5:4 D5:3 F#5:1 C#5:4 B4:2 G5:2 A5:4 G5:2 E5:2 F#5:3 D5:1 B5:2 G5:2 A5:4'
def crown(k):
    P = Page(100, 32 if k == 0 else 16, 'hall', name=f'crown{k}')
    if k == 0:
        c2 = CF + CF; pads(P, P.part(-31, .45), cellos, [' '.join(c.split()[:2]) for c in c2], .45, a=.2); pads(P, P.part(-32, .5), violins, [' '.join(c.split()[1:]) for c in c2], .4, a=.25); h = P.part(-26, .45)
        for i, c in enumerate(c2):
            f = chord(c); q = [f[0], f[1], f[2], f[3], f[1] * 2, f[3], f[2] * 2, f[3]] if i < 16 else [f[0], f[2], f[3], f[2] * 2, f[3] * 2, f[2] * 2, f[3], f[2]]
            for j, x in enumerate(q): P.at(h, harp(x if x > 95 else x * 2, 2., .52 + .2 * (j == 0) + rr(-.06, .06), -.35 + .1 * j), i * 4 + j * .5)
        m = P.part(-22, .42); P.line(m, horns, CFm, 0, .6, 1.02, -12); f = P.part(-30, .5); P.line(f, flute, CFm, 0, .5, .97); v = P.part(-24, .45); P.line(v, solo, CFn, 64, .6, 1.02); P.line(f, flute, 'r:2 A5:.5 B5:.5 A5:1 r:4 r:2 F#5:.5 A5:.5 B5:1 r:4 r:2 D6:.5 C#6:.5 A5:1 r:4 r:2 B5:.5 A5:.5 G5:1 r:4', 64, .5, .95); P.line(f, flute, 'r:2 F#5:.5 G5:.5 B5:1 r:4 r:2 D5:.5 F#5:.5 A5:1 r:4 r:2 G5:.5 B5:.5 D6:1 r:4 r:2 D6:1 B5:1 C#6:4', 96, .5, .95)
        e = P.part(-34, .6); [P.at(e, bell(hz(q), 4, .5, .4), t) for q, t in (('D6', 0), ('A5', 32), ('D6', 64), ('F#5', 96))]; y = P.part(-36, .4); P.at(y, cymbal(4, .6, P.bt * 4), 60, 0); P.at(y, cymbal(4, .5, P.bt * 4), 124, 0)
    if k == 1:
        b = P.part(-24, .2); d = P.part(-23, .28); s = P.part(-32, .15); p = P.part(-28, .3)
        for i, c in enumerate(CF):
            f = chord(c); lo = f[0] if f[0] < 160 else f[0] / 2
            for j, (x, v) in enumerate([(lo, .85), (lo, .5), (lo * 1.5, .6), (lo, .5), (lo, .75), (lo, .5), (lo * 1.5, .6), (lo * 2, .55)]): P.at(b, cellos(x, .13, v, a=.012, r=.12, bow=.3, n=5), i * 4 + j * .5)
            P.at(b, pizz(lo, 1.1, .7), i * 4); [P.at(p, pizz(f[2 + (j % 2)] * (2 if j == 3 else 1), .5, .5, .3 * (-1) ** j), i * 4 + t) for j, t in enumerate((1, 1.5, 3, 3.5))]
            for t, s0, v in ((0, 1.25, .85), (1.5, 1., .5), (2, 1.1, .7), (3.5, .9, .45)): P.at(d, taiko(s0, .9, v, -.15), i * 4 + t, .004)
            for t in (1, 3): P.at(d, frame(.4, .7, 1, .25), i * 4 + t, .004)
            if i % 4 == 3: [P.at(d, frame(.3, .4 + .1 * q, 0, .3), i * 4 + 3 + q * .25, .003) for q in range(4)]
            for j in range(16): P.at(s, shaker(.08, .75 if j % 4 == 2 else .38, .45), i * 4 + j * .25, .003)
    if k == 2:
        s = P.part(-24, .28); h = P.part(-22, .38); c0 = P.part(-29, .5); d = P.part(-20.5, .3); y = P.part(-30, .35)
        for i, c in enumerate(CF):
            f = chord(c); q = [f[1] * 2, f[2] * 2, f[3] * 2, f[2] * 2]
            for j in range(16): P.at(s, violins(q[[0, 1, 2, 1, 3, 1, 2, 1][j % 8] % 4], .085, .8 if j % 4 == 0 else .5, a=.01, r=.07, bow=.35, n=5), i * 4 + j * .25, .004)
            [P.at(c0, choir(x, P.bt * 4.05, .6), i * 4, .02) for x in f[1:]]
            for t, g, v in ((0, 1.4, .85), (1.5, .4, .7), (2, .9, .75)): [P.at(h, brass(x, P.bt * g * .9, v), i * 4 + t, .006) for x in (f[1], f[2], f[3])]
            for t, s0, v in ((0, 1.6, 1), (.75, 1.1, .6), (1.5, 1.3, .8), (2, 1.6, .9), (2.75, 1.1, .6), (3, 1.2, .75), (3.5, 1.1, .7)): P.at(d, taiko(s0, 1., v, .1), i * 4 + t, .004)
            for t in (1, 3): P.at(d, snare(.3, .8, -.1), i * 4 + t, .003)
            if i % 4 == 3: [P.at(d, snare(.18, .3 + .07 * q, -.1), i * 4 + 2 + q * .25, .003) for q in range(8)]
            if i % 4 == 0: P.at(y, cymbal(3., .8), i * 4, 0)
        P.line(P.part(-21.5, .4), horns, CFm.split(' F#5:1.5 E5:.5 D5:1 B4:1')[0] + ' F#5:4 E5:2 C#5:2 D5:2 G5:2 F#5:4 E5:2 G5:2 F#5:2 D5:2 G5:2 B5:2 A5:4', 0, .8, 1.02, -12)
    return P.mix()
# ------------------------------------------------------------------ Lantern Deep: night water, a temple town
LD = ['E3 B3 E4 G4', 'E3 B3 F#4 G4', 'C3 G3 B3 E4', 'C3 G3 E4 F#4', 'A2 E3 C4 E4', 'A2 E3 B3 E4', 'B2 F#3 B3 E4', 'B2 F#3 B3 D#4', 'E3 B3 E4 G4', 'G2 D3 B3 G4', 'C3 G3 C4 E4', 'D3 A3 D4 F#4', 'A2 E3 C4 E4', 'E3 B3 E4 G4', 'C3 G3 C4 E4', 'B2 F#3 B3 D#4']
LDm = 'B4:1 E5:2 F#5:1 G5:3 F#5:1 E5:1.5 C5:.5 B4:2 r:1 B4:1 C5:1 E5:1 E5:3 C5:1 B4:4 F#5:2 E5:1 F#5:1 B4:3 r:1 G5:1.5 F#5:.5 E5:2 B5:2 G5:2 E5:1 G5:1 F#5:1 E5:1 F#5:4 C5:1 E5:2 C5:1 B4:3 G4:1 C5:1 B4:1 G4:1 F#4:1 F#4:2 B4:2'
def deep(k):
    P = Page(88, 32 if k == 0 else 16, 'temple', name=f'deep{k}'); pat = [0, 2, 3, 4, 3, 2, 1, 2]
    if k == 0:
        c2 = LD + LD; pads(P, P.part(-31, .5), cellos, [' '.join(c.split()[:2]) for c in c2], .4, a=.3); o = P.part(-33, .6); [P.at(o, choir(f, P.bt * 4.05, .45, 1), i * 4, .02) for i, c in enumerate(c2) for f in chord(c)[1:]]; h = P.part(-26, .4); m = P.part(-22.5, .5); z = P.part(-25, .45)
        for i, c in enumerate(c2):
            f = chord(c); q = f + [f[1] * 2, f[2] * 2]
            for j, a in enumerate(pat):
                if i >= 16 and j in (1, 5): continue
                P.at(h, koto(q[(a + (i // 4) % 2) % 6], 1.8, .5 + .22 * (j == 0) + rr(-.07, .07), -.4 + .08 * j), i * 4 + j * .5, .009)
        P.line(m, shaku, LDm, 0, .62, 1.0); P.line(z, koto, 'E5:1 r:.5 F#5:.5 G5:1 B5:1 B5:.5 C6:.5 B5:1 G5:2 E5:1 G5:.5 F#5:.5 E5:2 C5:.5 E5:.5 F#5:1 E5:2 A4:.5 C5:.5 E5:1 C5:1 E5:1 B4:1 E5:.5 F#5:.5 B4:2 F#5:1 G5:.5 F#5:.5 E5:1 F#5:1 D#5:1 B4:3', 64, .8); P.line(z, koto, 'G5:.5 B5:.5 E6:1 B5:1 G5:1 D5:.5 G5:.5 B5:1 D6:2 C6:.5 B5:.5 G5:1 E5:1 G5:1 F#5:1 A5:1 F#5:2 E5:.5 C5:.5 A4:1 C5:1 E5:1 G5:.5 F#5:.5 E5:1 B4:2 C5:.5 E5:.5 G5:1 F#5:.5 E5:.5 C5:1 B4:4', 96, .8); P.line(m, shaku, 'r:8 G5:4 r:4 r:8 F#5:4 B4:4 r:8 B5:3 G5:1 F#5:4 r:8 E5:2 C5:2 B4:4', 64, .5)
        e = P.part(-30, .7); [P.at(e, bell(hz(q), 6, .6, .3), t) for q, t in (('E4', 0), ('B3', 16), ('E4', 32), ('B3', 48), ('E4', 64), ('G4', 80), ('E4', 96), ('B3', 112))]; w = P.part(-34, .6); [P.at(w, kalimba(hz(R.g.choice(['E6', 'G6', 'B5', 'F#6', 'B6'])), 1.2, rr(.3, .7), rr(-.7, .7)), t + rr(-.02, .02)) for t in np.arange(1.5, 128, 2.5)]; g = P.part(-33, .4); [P.at(g, gong(55, 6, .6), t, 0) for t in (0, 64)]
    if k == 1:
        d = P.part(-22.5, .35); b = P.part(-24, .25); s = P.part(-31, .3)
        for i, c in enumerate(LD):
            f = chord(c); lo = f[0] if f[0] < 150 else f[0] / 2
            for t, m, v in ((0, 1, .85), (.75, 1, .45), (1.5, 1.5, .6), (2, 1, .7), (3, 2, .55), (3.5, 1.5, .5)): P.at(b, lute(lo * m, .9, v, -.1), i * 4 + t)
            for t, s0, v in ((0, 1.6, .95), (1.75, 1.2, .45), (2.5, 1.4, .7), (3.25, 1.1, .4)): P.at(d, taiko(s0, 1.2, v), i * 4 + t, .004)
            for t, f0, v in ((.5, 880, .5), (1, 1180, .7), (2, 880, .45), (3, 1180, .7), (3.5, 880, .4), (3.75, 880, .35)): P.at(s, spread(wood(.2, f0, 40) * v, .4 if f0 > 1000 else -.4), i * 4 + t, .004)
            for j in range(8): P.at(s, shaker(.12, .5 if j % 2 else .28, .5), i * 4 + j * .5, .004)
    if k == 2:
        h = P.part(-24, .3); d = P.part(-20.5, .32); s = P.part(-26, .4); b = P.part(-23, .35); y = P.part(-29, .4)
        for i, c in enumerate(LD):
            f = chord(c); q = [f[1] * 2, f[2] * 2, f[3] * 2, f[2] * 2]
            for j in range(16): P.at(h, koto(q[[0, 1, 2, 1, 0, 2, 1, 3][j % 8]] * (2 if j == 12 else 1), .7, .85 if j % 4 == 0 else .5, .35 * (-1) ** j), i * 4 + j * .25, .005)
            [P.at(s, violins(x, P.bt * 4.02, .62, trem=12.5, n=6), i * 4, .01) for x in (f[2], f[3], f[1] * 2)]
            for t, g, v in ((0, 1.8, .85), (2.5, 1.2, .7)): [P.at(b, brass(x, P.bt * g, v, br=(.05, .7)), i * 4 + t, .006) for x in (f[0] / (2 if f[0] > 150 else 1), f[1])]
            for t, s0, v in ((0, 1.7, 1), (.5, 1.1, .55), (1, 1.3, .8), (1.5, 1.1, .6), (1.75, 1.1, .5), (2, 1.6, .95), (2.75, 1.1, .6), (3, 1.3, .8), (3.5, 1.2, .7), (3.75, 1.1, .6)): P.at(d, taiko(s0, 1., v, .2 * (-1) ** int(t * 2)), i * 4 + t, .004)
            if i % 4 == 0: P.at(y, gong(74, 5, .8), i * 4, 0)
            if i % 4 == 3: [P.at(d, spread(wood(.15, 900 + 60 * q, 45) * (.3 + .06 * q)), i * 4 + 2 + q * .25, .003) for q in range(8)]
        P.line(P.part(-22.5, .45), shaku, 'B5:2 G5:2 F#5:4 E5:2 G5:2 E5:4 C5:2 E5:2 B4:4 F#5:2 E5:2 D#5:4 G5:2 E5:2 B5:4 G5:2 E5:2 F#5:4 E5:2 C5:2 B4:4 C5:2 E5:2 F#5:4', 0, .8)
    return P.mix()
# ------------------------------------------------------------------ Rootwild: rain, roots, drums a long way off
RW = ['A2 E3 A3 C4', 'D3 A3 D4 F#4', 'A2 E3 A3 C4', 'G2 D3 G3 B3', 'A2 E3 A3 E4', 'C3 G3 C4 E4', 'D3 A3 D4 F#4', 'E3 B3 E4 G4', 'A2 E3 A3 C4', 'G2 D3 G3 B3', 'F2 C3 A3 C4', 'C3 G3 C4 E4', 'D3 A3 D4 F4', 'A2 E3 A3 C4', 'G2 D3 G3 B3', 'E2 B2 G3 B3']
RWm = 'A4:2/3 C5:1/3 E5:2 D5:1 F#5:2/3 E5:1/3 D5:3 E5:2/3 D5:1/3 C5:1 A4:2 B4:1 D5:1 G4:2 A4:2/3 C5:1/3 E5:2 G5:1 G5:2/3 E5:1/3 C5:3 D5:1 F#5:1 A5:1 F#5:1 E5:4 A5:2/3 G5:1/3 E5:1 C5:1 D5:1 B4:1 D5:1 G5:2 A5:2/3 G5:1/3 F5:1 C5:2 E5:3 G5:1 F5:1 D5:1 A4:1 D5:1 E5:2 C5:2 D5:2/3 C5:1/3 B4:1 G4:2 B4:1 E5:1 E4:2'
def root(k):
    P = Page(96, 32 if k == 0 else 16, 'wood' if k else 'cave', name=f'root{k}'); T3 = 1 / 3
    if k == 0:
        c2 = RW + RW; pads(P, P.part(-31, .45), cellos, [' '.join(c.split()[:2]) for c in c2], .42, a=.28); o = P.part(-32, .55); [P.at(o, choir(f, P.bt * 4.05, .5, 1), i * 4, .02) for i, c in enumerate(c2) for f in chord(c)[1:]]; h = P.part(-26, .35); m = P.part(-23, .4)
        for i, c in enumerate(c2):
            f = chord(c); q = [f[1], f[2], f[3], f[1] * 2, f[2] * 2, f[3] * 2]; pt = [0, 2, 3, 1, 4, 3, 2, 4, 5, 3, 2, 1] if i < 16 else [0, 3, 4, 2, None, 4, 1, 3, None, 5, 4, 3]
            for j, a in enumerate(pt):
                if a is not None: P.at(h, kalimba(q[a], 1.6, .5 + .2 * (j % 3 == 0) + rr(-.07, .07), .5 * np.sin(j * 1.3)), i * 4 + j * T3, .007)
        P.line(m, panfl, RWm, 0, .65, .98); P.line(m, panfl, 'r:4 r:2 A5:2/3 F#5:1/3 D5:1 r:4 r:2 D5:2/3 E5:1/3 G5:1 E5:4 G5:3 E5:1 F#5:4 G5:2 E5:2 r:4 r:2 B4:2/3 D5:1/3 G5:1 A5:4 G5:2 E5:2 F5:2 D5:2 E5:4 D5:2/3 E5:1/3 G5:1 D5:2 E5:4', 64, .55, .98); v = P.part(-28, .45); P.line(v, cellos, 'A3:4 F#3:4 E3:4 D3:4 C4:4 G3:4 A3:4 B3:4 C4:4 B3:4 A3:4 G3:4 F3:4 E3:4 D3:4 E3:4', 64, .6, 1.03, n=3)
        e = P.part(-34, .5); [P.at(e, marimba(hz(R.g.choice(['A5', 'C6', 'E5', 'G5'])), .9, rr(.4, .8), rr(-.6, .6)), t) for t in np.arange(2 + 2 * T3, 128, 4)]
    if k == 1:
        d = P.part(-22.5, .3); b = P.part(-24, .25); s = P.part(-31, .2)
        for i, c in enumerate(RW):
            f = chord(c); lo = f[0] if f[0] < 150 else f[0] / 2
            for t, m, v in ((0, 1, .9), (2 * T3, 1, .5), (1, 1.5, .6), (1 + 2 * T3, 2, .6), (2, 1, .8), (2 + 2 * T3, 1.5, .5), (3, 2, .6), (3 + 2 * T3, 1.5, .5)): P.at(b, marimba(lo * m, .9, v, -.1), i * 4 + t, .005)
            for t, q, v in ((0, 150, .8), (T3, 210, .35), (2 * T3, 190, .5), (1 + T3, 150, .5), (1 + 2 * T3, 260, .6), (2, 150, .75), (2 + 2 * T3, 210, .5), (3, 260, .6), (3 + T3, 190, .4), (3 + 2 * T3, 210, .5)): P.at(d, log(q, .4, v, (q - 200) / 160), i * 4 + t, .004)
            for t, s0, v in ((0, 1.5, .8), (2, 1.3, .6), (3 + 2 * T3, 1.1, .45)): P.at(d, taiko(s0, 1.1, v), i * 4 + t, .004)
            for j in range(12): P.at(s, shaker(.1, .7 if j % 3 == 2 else .3, .45), i * 4 + j * T3, .003)
    if k == 2:
        s = P.part(-24, .28); d = P.part(-20.5, .3); h = P.part(-23, .35); c0 = P.part(-25, .45); y = P.part(-31, .35)
        for i, c in enumerate(RW):
            f = chord(c); q = [f[1] * 2, f[2] * 2, f[3] * 2]
            for j in range(12): P.at(s, violins(q[[0, 1, 2, 1, 2, 0][j % 6]], .11, .85 if j % 3 == 0 else .5, a=.01, r=.08, bow=.35, n=5), i * 4 + j * T3, .004); P.at(s, cellos(f[0], .11, .8 if j % 3 == 0 else .45, a=.01, r=.08, bow=.3, n=4), i * 4 + j * T3, .004)
            for t, g, v in ((0, .55, .9), (2 * T3, .3, .7), (2, .9, .85)): [P.at(h, brass(x, P.bt * g, v), i * 4 + t, .005) for x in (f[1], f[2])]; [P.at(c0, choir(x, P.bt * g * 1.1, v, a=.04, r=.16), i * 4 + t, .008) for x in (f[1], f[2], f[3])]
            for t, s0, v in ((0, 1.7, 1), (T3, 1.1, .5), (2 * T3, 1.2, .7), (1, 1.4, .8), (1 + 2 * T3, 1.1, .65), (2, 1.7, .95), (2 + T3, 1.1, .5), (2 + 2 * T3, 1.2, .7), (3, 1.4, .8), (3 + T3, 1.2, .65), (3 + 2 * T3, 1.2, .75)): P.at(d, taiko(s0, .95, v, .2 * (-1) ** int(t * 3)), i * 4 + t, .004)
            for t in (1, 3): P.at(d, frame(.3, .8, 1, -.2), i * 4 + t, .004)
            if i % 4 == 0: P.at(y, cymbal(3, .7), i * 4, 0)
        P.line(P.part(-21.5, .4), horns, 'A3:1 E4:3 D4:2 F#4:2 E4:3 C4:1 B3:2 D4:2 C4:1 E4:3 G4:4 F#4:2 A4:2 G4:4 A4:3 G4:1 G4:2 D4:2 F4:2 C4:2 E4:4 F4:2 D4:2 E4:2 C4:2 D4:2 B3:2 E4:4', 0, .85)
    return P.mix()
# ------------------------------------------------------------------ the end of a match
def won(_):
    P = Page(104, 3, 'hall', name='won'); h = P.part(-17, .4)
    for t, d, ns in ((0, .45, 'D4 F#4 A4'), (.5, .22, 'D4 F#4 A4'), (.75, .22, 'D4 F#4 A4'), (1, .9, 'G4 B4 D5'), (2, .9, 'A4 C#5 E5'), (3, 5, 'D4 A4 D5 F#5')): [P.at(h, brass(hz(q), d * P.bt, .9), t, .004) for q in ns.split()]
    s = P.part(-21, .45); [P.at(s, violins(hz(q), P.bt * 5, .8), 3, .01) for q in 'D5 F#5 A5 D6'.split()]; [P.at(s, cellos(hz(q), P.bt * 5, .8), 3, .01) for q in 'D2 D3 A3'.split()]; c = P.part(-23, .55); [P.at(c, choir(hz(q), P.bt * 5, .8), 3, .02) for q in 'D4 F#4 A4 D5'.split()]; d = P.part(-17, .35); [P.at(d, timp(hz(q), 1.4, v), t, .003) for q, t, v in (('D2', 0, .8), ('G2', 1, .8), ('A2', 2, .9), ('D2', 3, 1))]; [P.at(d, timp(hz('A2'), .5, .3 + .07 * j), 2.5 + j * .0625 * 2, .003) for j in range(4)]; P.at(d, taiko(1.7, 1.6, 1), 3, 0); y = P.part(-24, .35); P.at(y, cymbal(3.4, .9), 3, 0); g = P.part(-25, .5); [P.at(g, harp(hz(q), 2.4, .8, -.4 + j * .1), 3 + j * .09) for j, q in enumerate('D4 F#4 A4 D5 F#5 A5 D6 F#6'.split())]
    return P.mix(False)[:, :N(7.4)]
def lost(_):
    P = Page(66, 2, 'hall', name='lost'); s = P.part(-19, .5); [P.at(s, cellos(hz(q), P.bt * d, .75), t, .01) for q, t, d in (('D3', 0, 1.1), ('A3', 0, 1.1), ('C3', 1, 1.1), ('G3', 1, 1.1), ('Bb2', 2, 1.1), ('F3', 2, 1.1), ('A2', 3, 3.4), ('E3', 3, 3.4))]; v = P.part(-20, .5); P.line(v, violins, 'F5:1 E5:1 D5:1 D5:1 C#5:2.4', 0, .6, 1.04); h = P.part(-24, .5); P.line(h, horns, 'A4:1 G4:1 F4:1 E4:3.2', 0, .5, 1.02); d = P.part(-23, .4); [P.at(d, taiko(1.8, 1.8, v), t, .003) for t, v in ((0, .7), (3, .9))]; P.at(P.part(-27, .5), gong(58, 6, .8), 3, 0); return P.mix(False)[:, :N(7.6)]
# ------------------------------------------------------------------ the air of each place, twenty four seconds that never show a seam
def wrap(x, L): a = x[:, :L].copy(); t = x[:, L:]; a[:, :t.shape[1]] += t; return a
def amb(k):
    d = 24; L = N(d); o = np.zeros((2, L + N(4))); n = o.shape[1]; t = np.arange(n) / SR; E = lambda f, p: .5 + .5 * np.sin(TAU * np.round(f * d) / d * t + p); fade = np.clip(t / 2, 0, 1) * np.clip((n / SR - t) / 4, 0, 1); fade = np.where(t < 4, np.sqrt(np.clip(t / 4, 0, 1)), np.where(t > d, np.sqrt(np.clip(1 - (t - d) / 4, 0, 1)), 1))
    def bird(f, m, q, w): x = np.concatenate([np.concatenate([tone(.07 * w, curve(.07 * w, (0, f * a), (.035 * w, f * b), (.07 * w, f * c))) * smooth(.07 * w, (0, 0), (.02 * w, 1), (.07 * w, 0)), np.zeros(N(q))]) for a, b, c in m]); return x
    for c in (0, 1):
        if k == 0: o[c] += (air(n / SR, 380 + 260 * E(.09, c) + 160 * E(.21, 2 + c), .9, pink(n / SR)) * (.35 + .65 * E(.12, 1 + c * .7)) * 1.2 + air(n / SR, 1500 + 700 * E(.13, c * 2), .5) * .22 * E(.17, c) + hp(noise(n / SR), 3200) * .10 * E(.12, 1 + c * .7) ** 3 * (.4 + .6 * E(.71, c * 3)) + crackle(n / SR, 26, (2600, 8000), (260, 800), .10) * E(.12, 1.6 + c * .7) ** 2) * fade   # wind, and dry leaves that rattle when it rises
        if k == 1: o[c] += (air(n / SR, 300 + 90 * E(.08, c), .8, pink(n / SR)) * .55 + hp(noise(n / SR), 1500) * .055 * (.7 + .3 * E(.08, c))) * fade   # still air, water somewhere
        if k == 2: o[c] += (hp(noise(n / SR), 1400) * .13 * (.7 + .3 * E(.08, c)) + air(n / SR, 520 + 180 * E(.1, c), .9, pink(n / SR)) * .5 + crackle(n / SR, 60, (1500, 7000), (300, 900), .12)) * fade
    if k == 0:
        for i in range(9): x = bird(rr(3000, 4300), [(1, 1.2, .9)] * int(rr(2, 6)), rr(.03, .07), 1); put(o, spread(wet(x * .06, 'yard', .8), rr(-.8, .8)), rr(0, 22), rr(.3, .8))
        for i in range(3): put(o, spread(flap(.5, 300, 5) * .05, rr(-.6, .6)), rr(1, 21))
        for i in range(22): put(o, spread(bubble(rr(600, 1700), rr(26, 52), 1.4) * .05, rr(-.8, .8)), rr(0, 23), rr(.3, 1))   # the stream
        for i in range(3): x = np.concatenate([np.concatenate([tone(.035, curve(.035, (0, 2100), (.012, 2600), (.035, 1700))) * perc(.035, .002, 60), np.zeros(N(.055))]) for _ in range(int(rr(7, 12)))]); put(o, spread(wet(x * .05, 'wood', 1.4), rr(-.9, .9)), rr(1, 21), rr(.4, .9))   # a woodpecker, far off
    if k == 1:
        for i in range(20): put(o, spread(wet(bubble(rr(900, 2200), rr(26, 60), 1.6) * .10, 'cave', .9), rr(-.9, .9)), rr(0, 21), rr(.3, 1))   # drops in a deep pool
        for q in range(5):   # crickets, each with its own place, note and beat
            f, p, w, a = rr(3900, 5200), rr(-.95, .95), rr(.55, .95), rr(.35, 1.); m = int(round(d / w)); w = d / m; at = rr(0, w)
            x = np.concatenate([np.concatenate([tone(.016, f * rr(.996, 1.004)) * smooth(.016, (0, 0), (.006, 1), (.016, 0)), np.zeros(N(.012))]) for _ in range(5)])
            for j in range(m):
                if np.sin(j * .37 + q * 2) > -.35: put(o, spread(x * .020 * a, p), at + j * w)
        for i, u in enumerate((3.4, 14.6)):   # an owl asks, a farther one answers
            for g, l, h in ((0, .24, 1.), (.62, .16, .96), (.84, .42, 1.02)): x = tone(l, curve(l, (0, 330 * h), (l * .3, 372 * h), (l, 318 * h))) * smooth(l, (0, 0), (l * .25, 1), (l * .7, .8), (l, 0)); put(o, spread(wet(x * (.024 - .009 * i), 'wood', 2.2), .6 - 1.2 * i), u + g)
        for i in range(4): put(o, wet(modal(3., rr(900, 1500) * np.array([1, 2.76, 5.4]), [.5, .3, .1], [1.6, 3, 6], .003) * .022, 'cave', .9, True) * np.array([[rr(.4, 1)], [rr(.4, 1)]]), rr(0, 19))   # the caps ring faintly when something brushes them
    if k == 2:
        for i in range(10): f = rr(1500, 2900); x = bird(f, [(1, 1.35, 1.1), (1.1, .8, .7)] * int(rr(1, 4)), rr(.05, .12), rr(1.2, 2.4)); put(o, spread(wet(x * .05, 'wood', 1.2), rr(-.9, .9)), rr(0, 21), rr(.3, .9))
        for i in range(30): put(o, spread(bubble(rr(700, 2100), rr(30, 60), 1.5) * .06, rr(-.8, .8)), rr(0, 23), rr(.3, 1))
        for i in range(4): x = growl(.22, 95, .02, 5, ((420, 1), (900, .4)), 30) if 0 else tone(.18, curve(.18, (0, 300), (.18, 260))) * (.5 + .5 * np.sign(np.sin(TAU * 38 * T(.18)))) * perc(.18, .01, 10); put(o, spread(wet(lp(np.concatenate([x, np.zeros(N(.12)), x]), 900) * .09, 'cave', .8), rr(-.7, .7)), rr(1, 21))
    o = wrap(o, L); m = np.sqrt((shelf(hp(o.mean(0), 90), 1700, 3.5) ** 2).mean()); return o * 10 ** (-32 / 20) / m
JOBS = {'menu': (menu, 0), **{f'crown{k}': (crown, k) for k in range(3)}, **{f'deep{k}': (deep, k) for k in range(3)}, **{f'root{k}': (root, k) for k in range(3)}, 'won': (won, 0), 'lost': (lost, 0), **{f'amb{k}': (amb, k) for k in range(3)}}
def run(n):
    f, k = JOBS[n]; seed(sum(map(ord, n))); x = f(k); out = '/tmp/work/snd'; os.makedirs(out, exist_ok=True); lp_ = n not in ('won', 'lost'); d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/snd'); L = x.shape[1]; pre = N(.25) if lp_ else 0
    if lp_: x = np.concatenate([x[:, -pre:], x, x[:, :N(.35)]], 1)
    else: g = N(1.2); x = x.copy(); x[:, -g:] *= np.linspace(1, 0, g) ** 1.5
    pk = np.abs(x).max(); wv.write(f'{out}/{n}.wav', SR, (np.clip(x, -1, 1).T * 32767).astype(np.int16)); br = '64k' if n[:3] == 'amb' else '96k' if n != 'menu' else '112k'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{out}/{n}.wav', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', br, '-compression_level', '0', f'{d}/{n}.mp3'], check=True); m = shelf(hp(x.mean(0), 90), 1700, 3.5); return n, {'a': round(pre / SR, 6), 'l': round(L / SR, 6)}, round(float(10 * np.log10((m ** 2).mean())), 1), round(float(pk), 2), os.path.getsize(f'{d}/{n}.mp3') // 1024
if __name__ == '__main__':
    only = sys.argv[1:] or list(JOBS); d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../assets/snd'); os.makedirs(d, exist_ok=True); p = f'{d}/music.json'; J = json.load(open(p)) if os.path.exists(p) else {}
    with ProcessPoolExecutor(4) as ex:
        for n, j, l, pk, kb in ex.map(run, only): J[n] = j; print(f'{n:8s} {j["l"]:7.2f}s loud {l:6.1f} peak {pk:4.2f} {kb} KB', flush=True)
    json.dump(J, open(p, 'w'), separators=(',', ':'))
