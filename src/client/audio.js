// Everything heard. Two sound sheets and the music are fetched once the game is up; every sound is placed where it happens on the map.
import { K, MON, SPELLS } from '../sim/sim.js';
import { HERO } from '../sim/registry.js';

const PRE = { crownfall: 'crown', lanterndeep: 'deep', rootwild: 'root' }, NUM = { crownfall: 0, lanterndeep: 1, rootwild: 2 };
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), rr = (a, b) => a + (b - a) * Math.random(), ease = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
// skills whose sound comes with what they do rather than with the cast, and effects that borrow another's voice
const CAST = { c6_2: 'bark', c8_2: 'puff', c8_3: '', c10_3: '' };
const AS = { broad: ['ricohit', 0.7], back: ['crit', 0.6], bitehit: ['bite', 0.9], feathers: ['caw', 0.9], fold: ['petals', 0.8], slidehit: ['rollhit', 1], smoke: ['puff', 0.8], plant: ['trapset', 0.8], lunge: ['leap', 0.7], roar: ['roarbear', 1], lashhit: ['stonehit', 0.8], cut: ['h8', 0.8], chariotend: ['trample', 0.9], stroke: ['a9', 0.8] };
const QUIET = { toss: 1, boulder: 1, wallup: 1, mechslam: 1, cast: 1, boltgo: 1, overgo: 1, shrink: 1, sleigh: 1, guardup: 1, mirror: 1, bigcard: 1, ringstart: 1, zipline: 1, wrap: 1, rumble: 1, burnout: 1, bikeon: 1, whirl: 1, redstep: 1, liftoff: 1 }; // seen, but already heard
const LOUD = { tower: 1, coredie: 1, bossdie: 1, roarboss: 1, lastburst: 1, cataract: 1, bigsplash: 0.7, bikeboom: 1, bringdown: 1, c14_3: 0.6, c18_3: 0.5, c13_3: 0.5, c3_3: 0.7, c10_1: 0.4, c6_3: 0.6, kill: 0.7, slam: 0.5 }; // the music steps back for these

export class Sound {
  constructor(A) {
    this.A = A; this.x = 0; this.z = 0; this.v = { music: 0.7, sfx: 0.8 }; this.m = null; this.buf = null; this.vs = []; this.last = {}; this.turn = {}; this.lay = []; this.tr = {}; this.now = 'menu'; this.low = 0; this.k = 0.25; this.mix = [1, 0, 0]; this.dead = 0; this.held = new Map();
    this.small = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches; this.max = this.small ? 20 : 30;
  }

  // ---------------------------------------------------------------- the desk
  make() {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC || this.c) return; let c; try { c = new AC({ latencyHint: 'interactive' }); } catch { return; } this.c = c;
    const g = (v, to) => { const n = c.createGain(); n.gain.value = v; n.connect(to); return n; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 8; lim.ratio.value = 5; lim.attack.value = 0.003; lim.release.value = 0.16; lim.connect(c.destination);
    this.out = g(1.3, lim); this.sfx = g(1, this.out); this.amb = g(0, this.sfx); this.duck = g(1, this.out); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 18000; this.lp.Q.value = 0.4; this.lp.connect(this.duck); this.mus = g(0, this.lp); this.vol(this.v, 0.01);
  }
  unlock() { if (this.off) return; this.make(); const c = this.c; if (!c) return; if (c.state === 'suspended' && !this.hid) c.resume().catch(() => {}); if (!this.started) { this.started = 1; this.load(); } }
  away(h) { this.hid = h; const c = this.c; if (c) (h ? c.suspend() : c.resume()).catch?.(() => {}); }
  vol(s, t = 0.08) { if (s.music != null) this.v.music = s.music; if (s.sfx != null) this.v.sfx = s.sfx; if (!this.c) return; this.to(this.mus.gain, this.v.music ** 1.6 * 0.98, t); this.to(this.sfx.gain, this.v.sfx ** 1.6 * 2.1, t); if (this.v.music > 0 && this.started) this.scene(this.now, this.arg); }
  to(p, v, t) { const n = this.c.currentTime; p.cancelScheduledValues(n); p.setTargetAtTime(v, n, Math.max(0.005, t / 3)); }

  // ---------------------------------------------------------------- fetching and unpacking
  async decode(p, rate, ch = 1) {
    const b = await (await this.A.raw(p)).arrayBuffer(), O = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext; let d = this.c;
    try { d = new O(ch, 1, rate); } catch {} // unpacked at a lower rate than the phone plays, which halves the memory it takes
    return new Promise((ok, no) => { const p2 = d.decodeAudioData(b, ok, no); p2?.then?.(ok, no); });
  }
  async load() {
    try {
      const A = this.A; if (!A.has('snd/fx.json')) return; const [m, b, mj] = await Promise.all([A.json('snd/fx.json'), this.decode('snd/fx.mp3', this.small ? 32000 : 44100), A.json('snd/music.json')]);
      const d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * 0.4); let i = 0; while (i < n && Math.abs(d[i]) < 0.25) i++; const at = i < n ? i / b.sampleRate - m.knock : 0; for (const k in m.m) Object.assign(m.m[k], { b, at }); this.m = m.m; this.mj = mj; this.buf = b; if (this.want) this.more(); this.scene(this.now, this.arg);
    } catch (e) { console.warn('sound', e); this.started = 0; }
  }
  // the second eleven keep their sounds in a sheet of their own: fetched the first time one of them is in a match
  async more() {
    this.want = 1; if (!this.buf || this.got || !this.A.has('snd/fx2.json')) return; this.got = 1;
    try {
      const [m, b] = await Promise.all([this.A.json('snd/fx2.json'), this.decode('snd/fx2.mp3', this.small ? 32000 : 44100)]), d = b.getChannelData(0), n = Math.min(d.length, b.sampleRate * 0.4); let i = 0; while (i < n && Math.abs(d[i]) < 0.25) i++;
      const at = i < n ? i / b.sampleRate - m.knock : 0; for (const k in m.m) this.m[k] = Object.assign(m.m[k], { b, at });
    } catch (e) { console.warn('sound', e); this.got = 0; }
  }
  track(n) { return this.tr[n] || (this.tr[n] = this.decode(`snd/${n}.mp3`, n.startsWith('amb') ? 24000 : this.small ? 32000 : 44100, 2).catch((e) => { delete this.tr[n]; console.warn('music', e); return null; })); }

  // ---------------------------------------------------------------- one sound
  // o: { at: seconds from now, r: pitch, pan, key: so it can be stopped, p: how much it matters }
  play(n, v = 1, o) {
    if (n === 'victory' || n === 'defeat') return this.sting(n === 'victory' ? 'won' : 'lost');
    const m = this.m && this.m[n], c = this.c; if (!m || !c || c.state !== 'running' || this.v.sfx <= 0 || v < 0.02) return null; const t = c.currentTime, p = o?.p ?? 2, at = o?.at || 0;
    const L = this.last[n]; if (L != null && t + at - L < (o?.gap ?? 0.05)) return null; this.last[n] = t + at;
    if (this.vs.length >= this.max) { let w = null, k = 1e9; for (const s of this.vs) { const q = s.p * 10 + s.v + (s.end - t) * 0.5; if (q < k) { k = q; w = s; } } if (!w || k > p * 10 + v + 1) return null; this.stop(w, 0.03); }
    const s = m.s; let i = 0; if (s.length > 1) { i = (Math.random() * (s.length - 1)) | 0; if (i >= (this.turn[n] ?? 99)) i++; i %= s.length; this.turn[n] = i; }
    const r = (o?.r || 1) * rr(0.965, 1.035), g = c.createGain(), b = c.createBufferSource(), [a, d] = s[i], vv = m.v * v * rr(0.9, 1.05); b.buffer = m.b; b.playbackRate.value = r; g.gain.value = vv; b.connect(g); let tail = g;
    if (o?.pan) { if (c.createStereoPanner) { const q = c.createStereoPanner(); q.pan.value = o.pan; g.connect(q); tail = q; } } tail.connect(this.sfx); b.start(t + at, Math.max(0, a + m.at), d + 0.02);
    const z = { b, g, tail, p, v, end: t + at + d / r, key: o?.key }; this.vs.push(z); b.onended = () => { const q = this.vs.indexOf(z); if (q >= 0) this.vs.splice(q, 1); tail.disconnect(); g.disconnect(); };
    const k = LOUD[n]; if (k && v > 0.3) this.dip(0.62 * k, 0.5 + d * 0.35); return z;
  }
  stop(z, f = 0.12) { const t = this.c.currentTime, q = this.vs.indexOf(z); if (q >= 0) this.vs.splice(q, 1); try { z.g.gain.setTargetAtTime(0, t, f / 3); z.b.stop(t + f * 1.6); } catch {} }
  hush(key) { for (const z of [...this.vs]) if (z.key === key) this.stop(z); }
  dip(k, d) { const g = this.duck.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(1 - k, t, 0.03); g.setTargetAtTime(1, t + d, 0.5); }
  // where it is heard from: full close by, gone a screen and a half away
  put(n, x, y, v = 1, o = {}) {
    const dx = x - this.x, dy = (y - this.z) * 1.15, d = Math.hypot(dx, dy), f = o.far ?? 23, k = d < 7 ? 1 : d > f ? 0 : 1 - ease((d - 7) / (f - 7)); const q = Math.max(o.floor || 0, k * k * 0.5 + k * 0.5) * v; if (q < 0.03) return null;
    return this.play(n, q, { ...o, pan: clamp(dx / 15, -0.75, 0.75) });
  }

  // ---------------------------------------------------------------- what happens in a match
  listen(x, z) { this.x = x; this.z = z; }
  event(e, x, y, G) {
    if (!this.m) return; const S = G.S, V = G.view, k = e.k; let u = e.u ? S.u.find((q) => q.id === e.u) : null; const me = G.me < 0 ? null : S.u[G.me], own = !!me && e.u === me.id;
    const see = (q) => !q || V.sees(q), P = (n, v, o) => { const a = u ? u.x : x, b = u ? u.y : y; return a == null ? null : this.put(n, x ?? a, y ?? b, v, o); }, M = this.m;
    switch (k) {
      case 'atk': {
        if (!u || !see(u)) return; const w = Math.max(2, e.w) / 30, id = 'a' + u.id; if (u.k === K.HERO) { const n = 'a' + u.h; if (!M[n]) return; P(n, own ? 0.9 : 0.75, { at: Math.max(0, w - M[n].o), key: id, p: own ? 3 : 2, r: u.m?.mech ? 0.72 : 1 }); if (Math.random() < 0.2) P('stepS', 0.4, { p: 0 }); }
        else if (u.k === K.CREEP && u.s.range > 2.5) P('cshot', 0.5, { at: Math.max(0, w - M.cshot.o), p: 0, gap: 0.09 }); return;
      }
      case 'hit': {
        const t = u, by = S.u.find((q) => q.id === e.by); if (!t || !see(t)) return; const stone = t.k === K.TOWER || t.k === K.CORE; if (!by) return;
        if (by.k === K.HERO) { const a = me && by.id === me.id; if (stone) P('stonehit', 0.8, { p: 2 }); if (!by.m?.mech) P('h' + by.h, (a ? 1 : t === me ? 0.95 : 0.75) * (stone ? 0.5 : 1), { p: a || t === me ? 3 : 2, r: t.k === K.CREEP ? 1.06 : 1 }); }
        else if (by.k === K.MON) P(by.n === MON.BOSS ? 'bossbite' : 'bite', t === me ? 0.9 : 0.6, { p: 2 }); else if (by.k === K.PET) P(by.n === 'greg' ? 'bite' : by.n === 'bear' ? 'bossbite' : 'chit', 0.55, { p: 1, r: by.n === 'bear' ? 1.15 : 1 });
        else if (by.k === K.CREEP) P(stone ? 'stonehit' : 'chit', t === me ? 0.7 : 0.34, { p: 0, gap: 0.075, r: stone ? 1.35 : 1 }); return;
      }
      case 'cast': {
        if (!u || !see(u) || u.k !== K.HERO) return; const n = this.skill(u.h, e.s); if (!n) return; const T = (e.T || 0) / 30, o = M[n].o; if (u.h === 0 && e.s === 2) P('draw', 0.9, { key: 'c' + u.id, p: 3, at: Math.max(0, T - 0.7) });
        if (T > 0.05 && o > 0.05) { P(n, own ? 1 : 0.85, { at: Math.max(0, T - o), key: 'c' + u.id, p: 3 }); this.held.set(u.id, e.s); } else this.held.delete(u.id); return;
      }
      case 'fire': {
        if (!u || !see(u) || u.k !== K.HERO) return; if (this.held.get(u.id) === e.s) { this.held.delete(u.id); for (const z of this.vs) if (z.key === 'c' + u.id) z.key = 'k' + u.id; return; }
        const n = this.skill(u.h, e.s); if (n) P(n, own ? 1 : 0.85, { p: 3, key: 'k' + u.id }); return;
      }
      case 'halt': this.hush('a' + e.u); this.hush('c' + e.u); this.hush('r' + e.u); this.held.delete(e.u); return;
      case 'dmg': if (!me || !u || !see(u)) return; if (e.c && (e.by === me.id || own)) P('crit', 0.8, { p: 2, gap: 0.12 }); return;
      case 'cc': if (u && u.k === K.HERO && see(u) && (e.v === 'stun' || e.v === 'air')) P('stun', own ? 0.9 : 0.6, { gap: 0.3 }); return;
      case 'shield': if (u && u.k === K.HERO && see(u) && e.v > 60) P('shield', own ? 0.7 : 0.45, { p: 1, gap: 0.6 }); return;
      case 'plate': P('plate', 0.8, { floor: 0.2 }); return;
      case 'kill': if (u?.k === K.HERO) { u = null; this.put('kill', x, y, 0.85, { floor: 0.55, p: 4 }); } return;
      case 'first': this.play('horn', 0.7, { p: 4, at: 0.35 }); return;
      case 'die': {
        const seen = !u || see(u); if (!seen) return; if (e.kk === K.CREEP) this.put('cdie', x, y, 0.5, { p: 0, gap: 0.08 }); else if (e.kk === K.MON) this.put(e.n === MON.BOSS ? 'bossdie' : 'mondie', x, y, 0.9, { floor: e.n === MON.BOSS ? 0.4 : 0, p: 3 }); else if (e.kk === K.PET) this.put('petgone', x, y, 0.7, { p: 1 }); return;
      }
      case 'gold': if (own) this.play(e.l ? 'last' : 'gold', e.l ? 0.9 : 0.35, { p: 2, gap: 0.09 }); return;
      case 'level': if (own) this.play('level', 0.85, { p: 3 }); return;
      case 'dawned': if (own) this.play('dawned', 0.8, { p: 3 }); return;
      case 'buff': if (e.v === MON.TIDE || e.v === MON.EMBER) { if (u && see(u)) P(e.v === MON.TIDE ? 'buffT' : 'buffE', own ? 0.9 : 0.5, { p: 3 }); } return;
      case 'bossup': this.play('roarboss', 0.6, { p: 4 }); return;
      case 'bossdown': this.play('horn', 0.6, { p: 4, at: 0.9 }); return;
      case 'tower': u = null; this.put('tower', x, y, 1, { floor: 0.5, p: 5, far: 40 }); return;
      case 'win': { const c = S.u.find((q) => q.k === K.CORE && q.t !== S.win); this.put('coredie', c ? c.x : this.x, c ? c.y : this.z, 1, { floor: 0.9, p: 5 }); return; }
      case 'blink': if (see(u)) this.put('puff', e.x2 ?? x, e.y2 ?? y, 0.7, { r: 1.12 }); return;
      case 'wave': if (S.wave === 1) this.play('horn', 0.75, { p: 4 }); else this.play('wave', 0.28, { p: 1 }); return;
      case 'spell': { const n = SPELLS[e.v]?.key; if (see(u) && M[n]) P(n, own ? 1 : 0.8, { p: 3 }); return; }
      case 'reap': case 'cull': this.put(k, x, y, 0.9, { p: 3 }); return;
      case 'use': if (see(u)) P('use', own ? 0.9 : 0.6, { p: 2 }); return;
      case 'buy': if (own) this.play('buy', 0.8, { p: 3 }); return;
      case 'recall': if (see(u)) P('recall', own ? 0.9 : 0.5, { key: 'r' + u.id, p: 2 }); return;
      case 'homed': if (see(u)) this.put('homed', x, y, own ? 0.9 : 0.5, { p: 2 }); return;
      case 'aim': if (me && e.tg === me.id) this.play('taim', 1, { p: 4, gap: 0.5 }); return;
      case 'tshot': P('tshot', me && e.tg === me.id ? 1 : 0.6, { p: me && e.tg === me.id ? 4 : 2 }); return;
      case 'thit': P('thit', own ? 1 : 0.6, { p: own ? 4 : 2 }); return;
      case 'slamup': if (u && see(u)) P('bossbite', 0.7, { r: 0.7 }); return;
      case 'slam': this.put('slam', x, y, 1, { p: 3 }); return;
      case 'pounce': case 'bite': case 'clunk': case 'petgone': if (see(u)) P(k, k === 'clunk' ? 0.6 : 0.75, { p: 1, gap: 0.07 }); return;
      case 'step': if (!u && e.g === 'flutter') { this.put('flutter', x, y, 0.4, { p: 0, gap: 0.2, r: 0.94 + Math.random() * 0.12, far: 14 }); return; } if (u) this.put(e.g, x, y, (own ? 0.5 : 0.36) * (e.b || 1), { p: 0, gap: 0.03, r: e.b > 1 ? 0.84 : 1, far: 16 }); return;
      case 'fx': {
        if (QUIET[e.f]) return; const a = AS[e.f], n = a ? a[0] : e.f === 'bash' && e.r === 3 && M.guardbash ? 'guardbash' : e.f; if (!M[n]) return; if (e.f === 'quake' && e.n > 1 && e.n % 2) return; this.put(n, x, y, (a ? a[1] : 1) * (n === 'zap' || n === 'lampfall' ? 0.7 : 0.95), { p: n === 'zap' ? 1 : 3, gap: 0.07 }); return;
      }
    }
  }
  skill(h, s) { const n = `c${h}_${s + 1}`; const q = CAST[n]; if (q != null) return q && this.m[q] ? q : ''; return this.m[n] ? n : ''; }
  pulse(on) { this.low = on ? this.low || 0.01 : 0; }

  // ---------------------------------------------------------------- music
  // three layers that started together: calm always, the drums when someone is near, the battle when it's close to over
  mood(k) { if (k < 0) { this.ends = 1; this.layers([0, 0, 0], 0.7); this.to2(this.amb?.gain, 0.25, 1); return; } this.k = k; }
  to2(p, v, t) { if (p) this.to(p, v, t); }
  layers(w, t) { this.lay.forEach((l, i) => { if (Math.abs(l.w - w[i]) > 0.01) { this.to(l.g.gain, w[i], t ?? (w[i] > l.w ? 1.1 : 3.6)); l.w = w[i]; } }); }
  async scene(n, a) {
    this.now = n; this.arg = a; if (!this.c || !this.buf) return; const id = (this.sid = (this.sid || 0) + 1);
    if (n === 'load') { this.layers(this.lay.map((l) => l.w * 0.45), 0.8); return; }
    if (n === 'end') { if (!this.stung) this.sting(a ? 'won' : 'lost'); this.to(this.lp.frequency, 18000, 0.5); setTimeout(() => { if (this.now === 'end') this.set(['menu'], 0.72, 'menu', 2.5); }, 5600); this.amb && this.to(this.amb.gain, 0, 2); return; }
    this.stung = 0; if (n === 'match') { this.ends = 0; const p = PRE[a] || PRE[Object.keys(PRE)[a | 0]], z = NUM[a] ?? (a | 0); await this.set([0, 1, 2].map((i) => p + i), 1, a, 1.2, id); this.bed(z); this.track('won'); this.track('lost'); }
    else if (n === 'menu') { this.bed(-1); this.to(this.lp.frequency, 18000, 0.5); await this.set(['menu'], 0.85, 'menu', 1.4, id); for (const k in this.tr) if (k !== 'menu') delete this.tr[k]; }
  }
  async set(names, v, tag, fade, id) {
    if (this.tag === tag) { this.lay[0] && names.length === 1 && this.layers([v], fade); return; } if (this.v.music <= 0) return; const b = await Promise.all(names.map((n) => this.track(n))); if (id && id !== this.sid) return; if (b.some((q) => !q) || this.tag === tag) return; this.drop(1.2); this.tag = tag; const c = this.c, t = c.currentTime + 0.12;
    this.lay = names.map((n, i) => { const s = c.createBufferSource(), g = c.createGain(), m = this.mj[n]; s.buffer = b[i]; s.loop = true; s.loopStart = m.a; s.loopEnd = m.a + m.l; g.gain.value = 0; s.connect(g); g.connect(this.mus); s.start(t, m.a); const w = i === 0 ? v : 0; if (w) g.gain.setTargetAtTime(w, t, fade / 3); return { s, g, w }; });
  }
  drop(f) { const t = this.c.currentTime; for (const l of this.lay) { l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, f / 4); try { l.s.stop(t + f * 1.4); } catch {} l.s.onended = () => l.g.disconnect(); } this.lay = []; this.tag = ''; }
  async sting(n) { if (!this.c || !this.buf || this.stung) return; this.stung = 1; const b = await this.track(n); if (!b) return; const c = this.c, s = c.createBufferSource(), g = c.createGain(); this.drop(0.9); s.buffer = b; g.gain.value = 1.25; s.connect(g); g.connect(this.mus); s.start(c.currentTime + 0.55); s.onended = () => g.disconnect(); }
  async bed(z) { if (this.bz === z) { if (z >= 0) this.to(this.amb.gain, 0.6, 1); return; } this.bz = z; const o = this.ab; if (o) { this.to(this.amb.gain, 0, 0.8); try { o.stop(this.c.currentTime + 1); } catch {} this.ab = null; } if (z < 0) return; const n = 'amb' + z, b = await this.track(n); if (!b || this.bz !== z) return; const s = this.c.createBufferSource(), m = this.mj[n]; s.buffer = b; s.loop = true; s.loopStart = m.a; s.loopEnd = m.a + m.l; s.connect(this.amb); s.start(); this.ab = s; this.to(this.amb.gain, 0.6, 2.5); }
  tick(dt) {
    if (!this.c || !this.buf) return; if (this.low) { this.low -= dt; if (this.low <= 0) { this.low = 0.95; this.play('beat', 0.7, { p: 3 }); } }
    if (this.now !== 'match' || this.ends || this.lay.length < 3) return; this.mt = (this.mt || 0) - dt; if (this.mt > 0) return; this.mt = 0.25; const k = this.k, d = k < 0.2; if (d !== !!this.dead) { this.dead = d; this.to(this.lp.frequency, d ? 700 : 18000, d ? 0.8 : 1.6); }
    if (k >= this.kk || !(this.kt > 0)) { this.kk = k; this.kt = 5; } else this.kt -= 0.25; const q = Math.max(k, this.kt > 0 ? this.kk : 0); this.layers([1 - 0.25 * ease((q - 0.7) / 0.2), 0.95 * ease((q - 0.45) / 0.15), ease((q - 0.72) / 0.16)]);
  }
}
