// Playing a friend. Both machines run the same match and only what each player presses goes across. A press that arrives late is
// slotted in where it belongs and the steps after it are played again, so your own hero never waits for the other side.
// It goes straight from one machine to the other when that works (WebRTC), and through Supabase Realtime when it doesn't.
import { step, hash } from '../sim/sim.js';
import { clone, DT } from '../sim/math.js';

const V = typeof __SIM__ === 'undefined' ? 'dev' : __SIM__; // both sides must run the very same rules
const MS = 1000 * DT, AHEAD = 20, NONE = { m: -1, a: 0, t: 0, x: null };
const GONE = 20000, HOLD = 60000; // how long a silent friend is waited for: in a room, in a match
// shown only once both sides agree that it happened
const SURE = new Set(['kill', 'first', 'multi', 'tower', 'bossup', 'bossdown', 'win', 'emote', 'wave', 'buff', 'gold']);
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
const same = (a, b) => a.m === b.m && a.a === b.a && a.t === b.t && !a.x && !b.x;
const here = () => ({ WebSocket: globalThis.WebSocket, RTC: globalThis.RTCPeerConnection, now: () => performance.now(), later: (f, ms) => setTimeout(f, ms), every: (f, ms) => setInterval(f, ms), stop: (h) => { clearInterval(h); clearTimeout(h); }, rnd: Math.random, store: (() => { try { return sessionStorage; } catch { return null; } })() });

// ---------- A room on Supabase Realtime: whatever one side says, the other hears
class Relay {
  constructor(cfg, env, code, got) { this.cfg = cfg; this.env = env; this.topic = 'realtime:parcadia-' + code; this.got = got; this.ok = false; this.tries = 0; this.wait = []; this.open(); }
  open() {
    if (this.dead) return; const c = this.cfg; let s; this.t0 = this.env.now(); this.beat = 0; this.ref = 1;
    try { s = this.s = new this.env.WebSocket(`${c.url.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(c.publishableKey)}&vsn=1.0.0`); } catch { this.s = null; return this.again(); }
    s.onopen = () => s === this.s && this.put('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } });
    s.onmessage = (e) => { if (s !== this.s) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m.topic === 'phoenix') { this.beat = 0; return; } if (m.topic !== this.topic) return; if (m.event === 'phx_reply' && !this.ok) { if (m.payload?.status === 'ok') { this.ok = true; this.tries = 0; for (const o of this.wait.splice(0)) this.send(o); } else this.drop(s); } else if (m.event === 'broadcast') this.got(m.payload?.payload); else if (m.event === 'phx_error' || m.event === 'phx_close') this.drop(s); };
    s.onclose = s.onerror = () => this.drop(s);
  }
  put(event, payload, topic = this.topic) { const ref = String(this.ref++); try { this.s.send(JSON.stringify({ topic, event, payload, ref, join_ref: '1' })); } catch { this.drop(this.s); } }
  send(o) { if (this.ok) this.put('broadcast', { type: 'broadcast', event: 'p', payload: o }); else if (o.k !== 'g' && this.wait.length < 20) this.wait.push(o); }
  drop(s) { if (s !== this.s || this.dead) return; this.s = null; this.ok = false; try { s.onclose = s.onerror = s.onmessage = null; s.close(); } catch {} this.again(); }
  again() { this.env.later(() => this.open(), Math.min(6000, 400 * 2 ** this.tries++)); }
  tick(now) { if (!this.s) return; if (!this.ok) { if (now - this.t0 > 8000) this.drop(this.s); return; } if (this.beat && now - this.beat > 9000) return this.drop(this.s); if (now - this.t0 > 20000) { this.t0 = now; if (!this.beat) this.beat = now; this.put('heartbeat', {}, 'phoenix'); } }
  close() { this.dead = 1; this.ok = false; const s = this.s; this.s = null; if (s) { s.onclose = s.onerror = s.onmessage = null; try { s.close(); } catch {} } }
}

// ---------- One match, kept in step
class Play {
  constructor(N, M) {
    this.N = N; this.M = M; this.me = M.me; this.C = clone(M.S); this.cur = M.S.tick; this.mine = new Map(); this.theirs = new Map(); this.used = new Map(); this.mineN = this.theirN = this.ack = this.cur; this.last = NONE; this.guess = NONE;
    this.ep = 0; this.acc = 0; this.rate = 1; this.lag = 2; this.rtt = 0; this.lead = 0; this.shown = []; this.pass = 0; this.late = []; this.sums = new Map(); this.sent = -1e9; this.sentN = 0; this.tw = 0; this.ta = 0; this.fixes = 0; this.redone = 0; this.held = 0; this.big = 0;
  }
  // which orders each side gave for step i; a guess stands in for what hasn't come yet
  pair(i) { let t = this.theirs.get(i); if (!t) { t = this.guess; this.used.set(i, t); } const m = this.mine.get(i) || NONE; return this.me ? [t, m] : [m, t]; }
  key(e) { return `${e.k},${e.u},${e.by ?? ''},${e.s ?? ''},${e.n ?? ''},${e.f ?? ''},${e.ty ?? ''},${e.d ?? ''},${e.b ?? ''}`; }
  // true when this has been on screen already, give or take a few steps
  claim(e, tick, sure) { const k = this.key(e), L = this.shown; for (let i = 0; i < L.length; i++) { const r = L[i]; if (r.k !== k || Math.abs(r.t - tick) > 8 || (!sure && r.p === this.pass)) continue; if (sure) L.splice(i, 1); else { r.p = this.pass; r.t = tick; } return true; } return false; }
  see(ev, tick, out) { for (const e of ev) if (!SURE.has(e.k) && !this.claim(e, tick)) { this.shown.push({ k: this.key(e), t: tick, p: this.pass }); out.push(e); } }
  // moves the agreed match on as far as both sides' orders are known, then plays the rest again if a guess was wrong
  settle(force) {
    const C = this.C, to = Math.min(this.theirN, this.mineN, this.cur); let bad = force;
    while (C.tick < to) {
      const i = C.tick, t = this.theirs.get(i), g = this.used.get(i); if (g && !same(g, t)) bad = true; this.used.delete(i); step(C, this.me ? [t, this.mine.get(i)] : [this.mine.get(i), t]);
      const mis = []; for (const e of C.ev) if (SURE.has(e.k)) mis.push(e); else if (!this.claim(e, C.tick, 1)) mis.push(e); this.late.push(...mis); this.M.tell(C.ev); this.theirs.delete(i); if (i < this.ack) this.mine.delete(i);
      if (C.tick % 30 === 0) { this.sums.set(C.tick, hash(C)); this.sums.delete(C.tick - 600); this.check(); }
    }
    if (C.over && !this.over) { this.over = 1; this.N.forget(); }
    if (!bad) return; this.pass++; this.redone++; const old = this.M.S, S = clone(C); this.shown = this.shown.filter((r) => r.t > C.tick - 9); while (S.tick < this.cur) { step(S, this.pair(S.tick)); this.see(S.ev, S.tick, this.late); } this.M.S = S; this.M.view.shift?.(old, S);
  }
  check() { const h = this.their; if (!h || !this.sums.has(h[0])) return; if (this.sums.get(h[0]) !== h[1] && this.N.host && this.N.env.now() - (this.fixT || -1e9) > 2500) { this.fixes++; this.full(); } this.their = null; }
  // ---- the whole match in one letter: for a side that lost its place
  full() {
    const N = this.N; this.fixT = N.env.now(); this.C = JSON.parse(JSON.stringify(this.C)); this.ep++; this.theirs.clear(); this.used.clear(); this.theirN = this.ack = this.C.tick; this.their = null; this.sums.clear(); this.settle(1); this.tell = 1; this.letter();
  }
  letter() { const N = this.N; this.tellT = N.env.now(); N.tx({ k: 'f', e: this.ep, n: N.n, go: N.go, map: N.map, C: this.C, c: this.cur }, 1); }
  adopt(p) {
    if (p.e <= this.ep) return; this.ep = p.e; const C = this.C = p.C; this.theirs.clear(); this.used.clear(); this.mine.clear(); this.sums.clear(); this.shown = []; this.their = null; this.theirN = this.mineN = this.ack = C.tick; this.guess = NONE; this.cur = Math.min(C.tick + AHEAD - 5, Math.max(C.tick, Math.round(p.c + this.rtt / 2 / MS))); this.fill(this.cur + this.lag, NONE); this.lead = 0; this.acc = 0; this.settle(1); this.sent = -1e9; this.got1 = 1;
  }
  fill(to, c) { while (this.mineN < to) this.mine.set(this.mineN++, c); }
  // ---- orders to and fro
  pack(now) {
    const r = []; let L = null; for (let i = this.ack; i < this.mineN; i++) { const c = this.mine.get(i); if (L && !c.x && !L[4] && L[1] === c.m && L[2] === c.a && L[3] === c.t) L[0]++; else r.push((L = c.x ? [1, c.m, c.a, c.t, c.x] : [1, c.m, c.a, c.t])); }
    let h; for (const [t, v] of this.sums) h = [t, v]; return { k: 'g', e: this.ep, n: this.N.n, a: this.theirN, f: this.ack, r, c: +(this.cur + this.acc / DT).toFixed(2), w: Math.round(now), b: this.tw, d: Math.round(now - this.ta), h };
  }
  got(p, now) {
    if (p.n !== this.N.n || p.e !== this.ep) return; this.tell = 0; if (p.a > this.ack) { for (let i = this.ack; i < p.a && i < this.C.tick; i++) this.mine.delete(i); this.ack = p.a; }
    let i = p.f; for (const c of p.r) for (let k = 0; k < c[0]; k++, i++) if (i === this.theirN) { const o = { m: c[1], a: c[2], t: c[3], x: c[4] || null }; this.theirs.set(i, o); this.theirN++; this.guess = { m: o.m, a: o.a, t: o.t, x: null }; }
    if (p.b) { const r = Math.max(0, now - p.b - p.d); if (r < 5000) this.rtt = this.rtt ? this.rtt + (r - this.rtt) * 0.12 : r; } this.tw = p.w; this.ta = now; const l = this.cur + this.acc / DT - (p.c + this.rtt / 2 / MS); this.lead += (l - this.lead) * (Math.abs(l - this.lead) > 8 ? 0.5 : 0.1);
    if (p.h && p.h[0] !== this.seenH) { this.seenH = p.h[0]; this.their = p.h; this.check(); }
  }
  // ---- every picture
  pump(dt) {
    const N = this.N, M = this.M, now = N.env.now(), L = this.lead; this.beat = now; this.rate = Math.abs(L) < 0.5 ? 1 : L > 0 ? 1 - Math.min(0.08, L * 0.012) : 1 + Math.min(L < -6 ? 0.6 : 0.08, -L * 0.014 * (L < -6 ? 3 : 1)); this.acc += Math.min(dt, 0.25) * this.rate;
    this.settle(); const w = Math.max(1, Math.min(4, Math.ceil((this.rtt / 2 / MS) * 0.55))); if (w !== this.lag && now - (this.lagT || 0) > 2500) { this.lagT = now; this.lag += Math.sign(w - this.lag); } let n = 0; this.stuck = false;
    while (this.acc >= DT && n < 8) {
      if (this.cur - this.theirN >= AHEAD && !this.C.over) { this.stuck = true; this.acc = Math.min(this.acc, DT * 0.999); break; }
      this.acc -= DT; n++; const need = this.cur + this.lag + 1; if (this.mineN < need) { const c = M.hud.cmd(); if (c.x || !same(c, this.last)) this.big = 1; this.last = c; this.mine.set(this.mineN++, c); if (this.mineN < need) this.fill(need, { m: c.m, a: c.a, t: c.t, x: null }); }
      const S = M.S; step(S, this.pair(this.cur)); this.cur++; const ev = this.late; this.late = []; this.see(S.ev, S.tick, ev); M.view.tick(S, ev);
    }
    if (n === 8) this.acc = 0; this.held = this.stuck ? this.held + dt : 0; N.steps = n; N.frac = Math.min(1, this.acc / DT);
    if (this.shown.length > 400) this.shown.splice(0, 200); this.flush(now, n);
  }
  flush(now, n) { const N = this.N, fast = N.quick(now), gap = this.C.over && now - (this.endT ||= now) > 3000 ? 900 : fast ? (n ? 0 : 100) : this.big ? 66 : 133; if (now - this.sent < gap - 4) return; this.sent = now; this.big = 0; N.tx(this.pack(now)); if (this.tell && now - this.tellT > 2500) this.letter(); }
}

export class Net {
  constructor(app, cfg, env) { this.app = app; this.cfg = cfg; this.env = { ...here(), ...env }; this.id = this.name(); this.zero(); this.env.every(() => this.tick(), 250); }
  name() { return Math.floor(this.env.rnd() * 2 ** 40).toString(36); }
  zero() { this.host = false; this.code = ''; this.joined = false; this.their = null; this.peer = null; this.ready = false; this.busy = ''; this.go = null; this.n = 0; this.ld = 0; this.x = null; this.map = 0; this.steps = 0; this.frac = 0; this.said = -1e9; this.heard = -1e9; this.rtcAt = -1e9; this.lost = 0; this.held = null; this.rival = 'Friend'; }
  dirty() { if (this.app.ui) this.app.ui.dirty = true; }
  get relay() { return this.rl; }

  // ---------------------------------------------------------------- rooms
  async up(code) { const r = (this.rl = new Relay(this.cfg, this.env, code, (o) => this.got(o, 0))), t = this.env.now(); while (!r.ok && !r.dead && this.env.now() - t < 9000) await this.nap(60); return r.ok; }
  nap(ms) { return new Promise((ok) => this.env.later(ok, ms)); }
  async make() {
    this.leave(); const k = (this.turn = (this.turn || 0) + 1); this.was = 'make'; this.busy = 'make'; this.err = ''; this.dirty();
    for (let i = 0; i < 5; i++) {
      const code = String(10000 + Math.floor(this.env.rnd() * 90000)); if (!(await this.up(code))) { if (k !== this.turn) return; this.rl.close(); this.busy = ''; this.err = 'No answer from the server. Check your connection.'; this.dirty(); return; }
      if (k !== this.turn) return; this.taken = false; this.tx({ k: 'who' }, 1); await this.nap(600); if (k !== this.turn) return; if (this.taken) { this.rl.close(); continue; }
      const p = this.app.set.pick; this.host = true; this.code = code; this.busy = ''; this.map = this.app.maps()[0] ?? p.map; if (this.app.maps().includes(p.map)) this.map = p.map; this.dirty(); return;
    }
  }
  async join(code) {
    this.leave(); const k = (this.turn = (this.turn || 0) + 1); this.was = 'join'; this.busy = 'join'; this.err = ''; this.code = code; this.dirty(); const bad = (s) => { if (k !== this.turn) return; this.leave(); this.was = 'join'; this.err = s; this.dirty(); };
    if (!(await this.up(code))) return bad('No answer from the server. Check your connection.');
    for (let i = 0; i < 14; i++) { if (k !== this.turn || this.joined) return; this.tx({ k: 'hi', v: V }, 1); await this.nap(650); if (this.no) { const w = this.no; this.no = ''; return bad(w === 'full' ? 'Two people are already in that room.' : 'One of you has an older version. Reload the page on both.'); } }
    if (!this.joined) bad('Nobody is in that room. Check the number.');
  }
  leave() { if (this.rl && this.peer) this.tx({ k: 'bye' }, 2); this.turn = (this.turn || 0) + 1; this.forget(); this.unlink(); const r = this.rl; this.rl = null; if (r) this.env.later(() => r.close(), 150); this.was = ''; this.err = ''; this.no = ''; this.zero(); this.dirty(); }
  // back to the room after a match, for another
  again() { this.ready = false; this.ld = 0; this.x = null; this.go = null; this.forget(); this.push(); this.dirty(); }
  setReady(b) { this.ready = b; this.push(); this.fire(); this.dirty(); }
  setMap(m) { if (!this.host || this.ready) return; this.map = m; this.push(); this.dirty(); }
  tellPick() { this.push(); }
  push() { if (!this.peer) return; const p = this.app.set.pick; this.said = this.env.now(); this.tx({ k: 's', h: p.me, sp: p.spell, rd: this.ready ? 1 : 0, map: this.map, n: this.n, ld: this.ld, go: this.host ? this.go : null }, 1); }
  // both ready: the host deals the match
  fire() { if (!this.host || !this.ready || !this.their?.ready || this.go) return; const p = this.app.set.pick; this.go = { n: this.n + 1, seed: Math.floor(this.env.rnd() * 1e9), map: this.map, heroes: [{ h: p.me, spell: p.spell }, { h: this.their.h, spell: this.their.spell }] }; this.push(); this.start(); }
  start() { const g = this.go; this.n = g.n; this.ld = 0; this.app.play({ online: { seed: g.seed, map: g.map, me: this.host ? 0 : 1, heroes: g.heroes, level: 1, net: this, rival: this.rival } }); }

  // ---------------------------------------------------------------- to the other side. how: 1 must arrive, 2 both ways
  quick(now) { return this.dc?.readyState === 'open' && now - this.rtcAt < 1600; }
  tx(o, how) {
    o.i = this.id; const now = this.env.now(), q = this.quick(now), ch = how ? this.dr : this.dc; if (ch?.readyState === 'open') try { ch.send(JSON.stringify(o)); if (q && how !== 2) return; } catch {} if (o.k === 'g' && now - (this.slow || 0) < 60) return; if (o.k === 'g') this.slow = now; this.rl?.send(o);
  }
  got(o, rtc) {
    if (!o || o.i === this.id) return; const now = this.env.now(), k = o.k;
    if (k === 'who') { if (this.host && this.code) this.tx({ k: 'me' }, 1); return; } if (k === 'me') { this.taken = true; return; }
    if (k === 'hi') { if (!this.host || !this.code) return; if (o.v !== V) return this.tx({ k: 'no', to: o.i, y: 'old' }, 1); if (this.peer && this.peer !== o.i && now - this.heard < 6000) return this.tx({ k: 'no', to: o.i, y: 'full' }, 1); if (this.peer !== o.i) { this.unlink(); this.peer = o.i; this.their = null; } this.heard = now; this.joined = true; this.tx({ k: 'yo', to: o.i }, 1); this.push(); this.link(); this.dirty(); return; }
    if (o.to && o.to !== this.id) return; if (k === 'no') { if (this.busy) this.no = o.y; return; } if (k === 'yo') { if (this.host || (this.peer && this.peer !== o.i)) return; this.peer = o.i; this.heard = now; this.joined = true; this.busy = ''; this.push(); this.dirty(); return; }
    if (o.i !== this.peer) return; this.heard = now; this.away = k === 'z' ? o.h : 0; if (rtc) this.rtcAt = now;
    if (k === 's') { const f = !this.their; this.their = { h: o.h, spell: o.sp, ready: !!o.rd, ld: o.ld }; if (!this.host) this.map = o.map; if (f && !this.x) this.push(); if (o.go && !this.host && o.go.n > this.n) { this.go = o.go; this.start(); } this.fire(); this.dirty(); }
    else if (k === 'g') this.x?.got(o, now);
    else if (k === 'rt') this.signal(o);
    else if (k === 'rj') { const x = this.x; if (x && !x.C.over && o.n === this.n) { if (!this.x.fixT || now - x.fixT > 900) x.full(); } else this.tx({ k: 'no', to: o.i, y: 'over' }, 1); }
    else if (k === 'f') { if (this.busy === 'back') { this.busy = ''; this.go = o.go; this.n = o.n; this.map = o.map; this.start(); } else if (o.n === this.n) this.x?.adopt(o); }
    else if (k === 'bye') this.gone('Your friend left.');
  }
  // the other side is really gone
  gone(s) {
    const x = this.x; if (x && !x.C.over) { const f = (S) => { S.over = 1; S.win = this.x.me; }; f(x.C); f(x.M.S); x.over = 1; x.M.S.ev = []; x.M.tell([{ k: 'win', t: x.me, q: 1 }]); x.M.left = s; this.forget(); }
    this.unlink(); this.peer = null; this.their = null; this.joined = this.host; this.ready = false; this.go = null; this.left = 1; this.err = s; if (!x && !this.host) { const e = s; this.leave(); this.err = e; this.was = 'join'; if (this.app.menu?.name === 'select') this.app.menu.go('online'); } this.dirty();
  }

  // ---------------------------------------------------------------- straight across
  unlink() { const p = this.pc; this.pc = this.dc = this.dr = null; if (p) { p.onicecandidate = p.onconnectionstatechange = p.ondatachannel = null; try { p.close(); } catch {} } this.ice = []; }
  peerc() { const p = (this.pc = new this.env.RTC({ iceServers: ICE })); this.ice = []; let out = [], h = 0; p.onicecandidate = (e) => { if (!e.candidate || p !== this.pc) return; out.push(e.candidate.toJSON ? e.candidate.toJSON() : e.candidate); h ||= this.env.later(() => { h = 0; if (p === this.pc) this.tx({ k: 'rt', c: out, g: this.gen }, 1); out = []; }, 160); }; return p; }
  hook(ch) { if (ch.label === 'g') this.dc = ch; else this.dr = ch; ch.onmessage = (e) => { let o; try { o = JSON.parse(e.data); } catch { return; } this.got(o, 1); }; ch.onopen = () => { this.rtcAt = this.env.now(); this.dirty(); }; }
  async link(again) {
    if (!this.host || !this.env.RTC || (this.pc && !again)) return; this.unlink(); this.linkT = this.env.now(); this.gen = (this.gen || 0) + 1; try { const p = this.peerc(); this.hook(p.createDataChannel('g', { ordered: false, maxRetransmits: 0 })); this.hook(p.createDataChannel('r')); const d = await p.createOffer(); await p.setLocalDescription(d); if (p === this.pc) this.tx({ k: 'rt', d: { type: d.type, sdp: d.sdp }, g: this.gen }, 1); } catch (e) { console.warn(e); this.unlink(); }
  }
  async signal(o) {
    try {
      if (o.d?.type === 'offer') { if (this.host || !this.env.RTC) return; this.unlink(); this.gen = o.g; const p = this.peerc(); p.ondatachannel = (e) => this.hook(e.channel); await p.setRemoteDescription(o.d); const a = await p.createAnswer(); await p.setLocalDescription(a); if (p !== this.pc) return; this.tx({ k: 'rt', d: { type: a.type, sdp: a.sdp }, g: this.gen }, 1); this.drain(); }
      else if (o.d) { if (o.g !== this.gen || !this.pc) return; await this.pc.setRemoteDescription(o.d); this.drain(); } else if (o.c && o.g === this.gen) { this.ice.push(...o.c); if (this.pc?.remoteDescription) this.drain(); } else if (o.c) { this.ice = o.c; }
    } catch (e) { console.warn(e); }
  }
  async drain() { const p = this.pc; for (const c of this.ice.splice(0)) try { await p.addIceCandidate(c); } catch {} }

  // ---------------------------------------------------------------- four times a second, seen or not
  tick() {
    const now = this.env.now(), x = this.x; this.rl?.tick(now); if (!this.peer) return; const quiet = now - this.heard;
    if (this.busy === 'back') { if (now - this.said > 1000) { this.said = now; this.tx({ k: 'rj', n: this.n }, 1); } if (now - this.t0 > 14000 || this.no) { this.leave(); this.err = 'That match is over.'; this.app.menu?.go('online'); this.dirty(); } return; }
    if (x && !x.over) {
      if (now - (x.beat || 0) > 700 && now - this.said > 900) { this.said = now; this.tx({ k: 'z', h: globalThis.document?.hidden ? 1 : 0 }, 1); } if (x.live) this.keep(now);
      if (this.rl?.ok || this.quick(now)) this.lost = quiet > 2500 ? this.lost + Math.min(1000, now - (this.lt || now)) : 0; if (this.lost > HOLD) this.gone('Your friend didn’t come back.');
    } else { if (now - this.said > 2000) this.push(); if (quiet > GONE && !x) this.gone(this.host ? 'Your friend left.' : 'The room has closed.'); }
    this.lt = now; if (this.host && this.env.RTC && (!this.pc || now - this.linkT > 9000) && !this.quick(now) && quiet < 3000) this.link(1);
  }
  // what the player should know while nothing moves
  get wait() { const x = this.x; if (!x || x.over) return ''; if (!this.rl?.ok && !this.quick(this.env.now())) return 'Your connection dropped. Trying again'; if (this.lost > 0 || x.held > 0.6) return this.away ? 'Your friend stepped away' : 'Waiting for your friend'; return ''; }
  get left60() { return Math.max(0, Math.ceil((HOLD - this.lost) / 1000)); }

  // ---------------------------------------------------------------- a match
  async begin(M) {
    const n = this.n, x = (this.x = new Play(this, M)), back = this.back; this.lost = 0; this.back = 0; if (!back) { this.ld = n; this.push(); } const t = this.env.now();
    for (;;) { if (this.x !== x || this.n !== n || !this.peer) return false; const now = this.env.now(); if (back) { if (x.got1) break; if (now - this.said > 1000) { this.said = now; this.tx({ k: 'rj', n }, 1); } if (now - t > 20000) return this.gone('That match is over.'), false; } else { if (this.their?.ld === n || x.ta) break; if (now - this.said > 1000) this.push(); if (now - this.heard > 30000) return this.gone('Your friend’s game didn’t load.'), false; } await this.nap(30); }
    x.live = 1; this.heard = this.env.now(); this.keep(-1e9); return true;
  }
  pump(M, dt) { const x = this.x; if (x && x.M === M) x.pump(dt); else { this.steps = 0; this.frac = 1; } M.ping = x ? Math.round(x.rtt) : 0; }
  get over() { return this.x ? !!this.x.C.over : false; }
  // enough to find the way back after the page was closed
  keep(now) { if (now - (this.kept || -1e9) < 4000 && now > 0) return; this.kept = now; try { this.env.store?.setItem('parcadia.match', JSON.stringify({ code: this.code, id: this.id, peer: this.peer, host: this.host, n: this.n, t: Date.now() })); } catch {} }
  forget() { try { this.env.store?.removeItem('parcadia.match'); } catch {} }
  // called when the page opens: true when there was a match to go back to
  resume() {
    let s; try { s = JSON.parse(this.env.store?.getItem('parcadia.match') || 'null'); } catch {} if (!s || Date.now() - s.t > HOLD) { this.forget(); return false; } this.turn = (this.turn || 0) + 1; this.id = s.id; this.peer = s.peer; this.host = s.host; this.code = s.code; this.n = s.n; this.joined = true; this.busy = 'back'; this.back = 1; this.was = 'join'; this.err = ''; this.t0 = this.env.now(); this.up(s.code); return true;
  }
}
