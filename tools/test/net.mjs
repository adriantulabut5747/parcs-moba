// Two friends on a bad line: whole matches through the real online code, on a pretend clock, network and server.
// node tools/test/net.mjs [case]     cases run side by side when none is named
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { HERO } from '../../src/sim/heroes/index.js';
import { newMatch, hash } from '../../src/sim/sim.js';
import { makeBot, botStep } from '../../src/sim/bot.js';
import { Net } from '../../src/client/net.js';

const CASES = {
  near: { rtc: 1, lat: 18, jit: 6, loss: 0, h: [8, 7], map: 0 },
  far: { rtc: 1, lat: 95, jit: 30, loss: 0.05, h: [0, 5], map: 1 },
  awful: { rtc: 1, lat: 170, jit: 90, loss: 0.2, h: [4, 9], map: 2 },
  relay: { rtc: 0, lat: 55, jit: 20, loss: 0, h: [3, 6], map: 0 },
  drop: { rtc: 1, lat: 40, jit: 10, loss: 0.01, h: [1, 10], map: 1, cuts: [[60, 6], [140, 14]] },
  reload: { rtc: 0, lat: 50, jit: 10, loss: 0, h: [2, 8], map: 2, reload: [[70, 1], [150, 0]] },
  split: { rtc: 1, lat: 45, jit: 10, loss: 0, h: [5, 0], map: 0, split: [50, 120] },
  quit: { rtc: 1, lat: 45, jit: 10, loss: 0, h: [5, 4], map: 0, quit: 80 },
};
function run(name) {
  const c = CASES[name]; let now = 1000, rs = 7; const rnd = () => ((rs = (Math.imul(rs, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff), Q = []; let ids = 1;
  const at = (t, f, ev) => { const o = { t, f, ev, id: ids++ }; Q.push(o); return o; }, lag = () => c.lat + rnd() * c.jit; const cut = () => (c.cuts || []).some(([a, l]) => now / 1000 > T0 + a && now / 1000 < T0 + a + l); let T0 = 1e9;
  const stat = { relay: 0, rtc: 0, bytes: 0, big: 0 };
  // the server
  const rooms = new Map(), socks = [];
  class WS { constructor() { this.up = 1; socks.push(this); at(now + 40, () => this.up && this.onopen?.()); } send(s) { const m = JSON.parse(s); at(now + lag() / 2, () => { if (!this.up || (cut() && m.event !== 'phx_join')) return; if (m.event === 'phx_join') { this.room = m.topic; if (!rooms.has(m.topic)) rooms.set(m.topic, new Set()); rooms.get(m.topic).add(this); this.back({ topic: m.topic, event: 'phx_reply', payload: { status: 'ok' } }); } else if (m.event === 'heartbeat') this.back({ topic: 'phoenix', event: 'phx_reply', payload: { status: 'ok' } }); else if (m.event === 'broadcast') { stat.relay++; stat.big = Math.max(stat.big, s.length); for (const o of rooms.get(this.room) || []) if (o !== this) o.back({ topic: m.topic, event: 'broadcast', payload: m.payload }); } }); } back(m) { const s = JSON.stringify(m); at(now + lag() / 2, () => { if (this.up && !cut()) this.onmessage?.({ data: s }); }); } close() { this.up = 0; rooms.get(this.room)?.delete(this); } }
  // straight lines between two machines
  const pcs = []; class Ch { constructor(label, o) { this.label = label; this.o = o || {}; this.readyState = 'connecting'; this.last = 0; } send(s) { stat.rtc++; stat.bytes += s.length; const p = this.peer; if (!p) return; const un = this.o.maxRetransmits === 0; if (un && (rnd() < c.loss || cut())) return; let t = now + lag(); if (cut()) return; if (!un) { t = Math.max(t, this.last + 0.1); this.last = t; } at(t, () => p.readyState === 'open' && p.onmessage?.({ data: s })); } }
  class RTC { constructor() { this.n = pcs.push(this) - 1; this.chs = []; } createDataChannel(l, o) { const x = new Ch(l, o); this.chs.push(x); return x; } async createOffer() { return { type: 'offer', sdp: String(this.n) }; } async createAnswer() { return { type: 'answer', sdp: String(this.n) }; } async setLocalDescription() { at(now + 5, () => this.onicecandidate?.({ candidate: { a: 1 } })); } async setRemoteDescription(d) { this.remoteDescription = d; const o = pcs[+d.sdp]; if (d.type === 'answer') at(now + 300, () => { if (this.dead || o.dead) return; this.chs.forEach((a) => { const b = new Ch(a.label, a.o); a.peer = b; b.peer = a; a.readyState = b.readyState = 'open'; o.chs.push(b); o.ondatachannel?.({ channel: b }); a.onopen?.(); b.onopen?.(); }); }); } async addIceCandidate() {} close() { this.dead = 1; for (const x of this.chs) { x.readyState = 'closed'; if (x.peer) x.peer.readyState = 'closed'; } } }
  // two people
  const mk = (i, store) => {
    const p = { i, store, end: 0, says: [], stall: 0, frames: 0, seen: {}, sure: {} }; p.env = { WebSocket: WS, RTC: c.rtc ? RTC : null, now: () => now, rnd, store: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; }, removeItem: (k) => { delete store[k]; } }, later: (f, ms) => at(now + ms, () => p.dead || f()), every: (f, ms) => { const go = () => { if (p.dead) return; f(); at(now + ms, go); }; at(now + ms, go); }, stop() {} };
    p.app = { ui: {}, maps: () => [0, 1, 2], set: { pick: { me: c.h[i], spell: HERO[c.h[i]].spell, map: c.map } }, menu: { name: 'online', go(n) { this.name = n; } }, play: async ({ online: o }) => {
      const S = newMatch({ seed: o.seed, map: o.map, heroes: o.heroes }), bot = makeBot(2, 40 + i + (p.k || 0)); const M = { S, me: o.me, ents: 0, hud: { cmd: () => (M.S.over ? { m: -1, a: 0, t: 0, x: null } : botStep(M.S, M.S.u[M.me], bot)) }, view: { tick: (S2, ev) => { for (const e of ev) p.seen[e.k] = (p.seen[e.k] || 0) + 1; M.jump = 0; for (const u of S2.u) if (u.k === 0) { const w = u.t; M.at ||= []; const q = M.at[w]; if (q && !u.dead) { const d = Math.hypot(u.x - q[0], u.y - q[1]); if (d > 0.6 && d < 3 && !u.dash) p.jumps = (p.jumps || 0) + 1; } M.at[w] = [u.x, u.y]; } }, shift: (A, B) => { const d = [0, 1].map((k) => Math.hypot(A.u[k].x - B.u[k].x, A.u[k].y - B.u[k].y)); p.fix = (p.fix || 0) + 1; p.off = (p.off || 0) + d[1 - M.me]; p.mine = (p.mine || 0) + d[M.me]; } }, tell: (ev) => { for (const e of ev) p.sure[e.k] = (p.sure[e.k] || 0) + 1; }, frame() { const n = p.net; n.pump(M, dtF); p.frames++; if (n.wait) { p.stall++; if (!p.says.includes(n.wait)) p.says.push(n.wait); } if (n.steps > 3) p.rush = (p.rush || 0) + 1; } };
      await new Promise((r) => p.env.later(r, 300 + i * 900)); p.state = 'begin'; const ok = await p.net.begin(M); p.state = ok ? 'play' : 'fail'; p.M = M; if (ok && T0 > 1e8) T0 = now / 1000;
    } }; p.net = new Net(p.app, { url: 'https://x', publishableKey: 'k' }, p.env); return p;
  };
  const dtF = 1 / 60, st = [{}, {}], P = [mk(0, st[0]), mk(1, st[1])]; const log = [];
  const spin = async (ms, until) => { const end = now + ms; while (now < end) { now += 1000 / 60; Q.sort((a, b) => a.t - b.t || a.id - b.id); while (Q.length && Q[0].t <= now) { Q.shift().f(); } for (let k = 0; k < 6; k++) await null; for (const p of P) if (p.state === 'play' && !p.dead && p.M) p.M.frame(); if (until?.()) return true; } return false; };
  return (async () => {
    P[0].net.make(); await spin(6000, () => P[0].net.code && !P[0].net.busy); P[1].net.join(P[0].net.code); await spin(8000, () => P[0].net.their && P[1].net.their); if (!P[1].net.their) return { name, err: 'never met ' + P[1].net.err };
    P[1].net.setReady(true); await spin(500); P[0].net.setReady(true); await spin(20000, () => P.every((p) => p.state === 'play')); if (!P.every((p) => p.state === 'play')) return { name, err: 'never began ' + P.map((p) => p.state) }; const t0 = now; let rel = [...(c.reload || [])], sp = [...(c.split || [])], same = 0, diff = 0; const C = (p) => p.net.x?.C, rttS = [];
    while (now - t0 < 30 * 60e3) {
      await spin(1000); const s = (now - t0) / 1000; const A = C(P[0]), B = C(P[1]); if (P[0].net.x) rttS.push(P[0].net.x.rtt);
      for (const [t, h] of P[0].net.x?.sums || []) { const g = P[1].net.x?.sums.get(t); if (g != null) g === h ? same++ : diff++; }
      if (rel.length && s > rel[0][0]) { const w = rel.shift()[1], o = P[w]; o.dead = 1; for (const k of socks) if (k.up && o.net.rl?.s === k) k.close(); log.push(`side ${w} closed the page at ${s | 0}s`); await spin(3000); const q = mk(w, st[w]); q.k = 100; P[w] = q; const ok = q.net.resume(); const t = now; const back = await spin(20000, () => q.state === 'play'); log.push(`back ${ok} ${back} in ${((now - t) / 1000).toFixed(1)}s, both at ${C(P[0])?.tick} ${C(P[1])?.tick}`); }
      if (sp.length && s > sp[0]) { sp.shift(); P[1].net.x.C.u[0].hp -= 37; P[1].net.x.C.u[1].x += 0.7; P[1].net.x.settle(1); log.push(`made side 1 wrong at ${s | 0}s`); await spin(9000); const a = P[0].net.x.sums, b = P[1].net.x.sums, k = [...a.keys()].filter((t) => b.has(t)).at(-1); log.push(`after 9 s: step ${k} ${a.get(k) === b.get(k) ? 'agree' : 'DISAGREE'}, letters ${P[0].net.x.fixes}`); same = diff = 0; }
      if (c.quit && s > c.quit) { P[1].net.leave(); await spin(1500); log.push(`side 1 left: over ${P[0].net.over}, win ${P[0].M.S.win}, "${P[0].M.left}"`); break; }
      if (P.every((p) => p.net.over)) { await spin(500); break; }
    }
    const A = C(P[0]), B = C(P[1]), min = (now - t0) / 60e3; const r = { name, min: +min.toFixed(1), over: P.map((p) => p.net.over), win: [A?.win, B?.win], tick: [A?.tick, B?.tick], agree: `${same} same ${diff} different`, rtt: rttS.length ? Math.round(rttS.reduce((a, b) => a + b, 0) / rttS.length) : 0, replays: P.map((p) => (p.fix / p.M.S.tick * 30).toFixed(1) + '/s'), friendOff: P.map((p) => (p.off / p.fix).toFixed(3)), ownOff: P.map((p) => (p.mine / p.fix).toFixed(3)), jumps: P.map((p) => p.jumps || 0), stall: P.map((p) => ((p.stall / p.frames) * 100).toFixed(1) + '%'), rush: P.map((p) => p.rush || 0), says: P.map((p) => p.says.join(' / ')), relayPerSec: +(stat.relay / (min * 60)).toFixed(1), rtcPerSec: +(stat.rtc / (min * 60)).toFixed(1), rtcBytes: stat.rtc ? Math.round(stat.bytes / stat.rtc) : 0, biggest: stat.big, sure: P.map((p) => JSON.stringify({ kill: p.sure.kill, tower: p.sure.tower, win: p.sure.win })), shown: P.map((p) => ['hit', 'cast', 'fire', 'dmg', 'atk'].map((k) => k + p.seen[k]).join(' ')), log };
    // and back to the room for another
    if (!c.quit && !c.reload) { for (const p of P) { p.state = ''; p.net.again(); } await spin(2500); P[0].net.setReady(true); P[1].net.setReady(true); r.again = await spin(15000, () => P.every((p) => p.state === 'play')); }
    return r;
  })();
}
if (!isMainThread) run(workerData).then((r) => parentPort.postMessage(r), (e) => parentPort.postMessage({ name: workerData, err: e.stack })); else {
  const names = process.argv[2] ? process.argv[2].split(',') : Object.keys(CASES); let bad = 0; const todo = [...names]; await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) { const n = todo.shift(); await new Promise((ok) => { const w = new Worker(new URL(import.meta.url), { workerData: n }); w.on('message', (r) => { console.log(JSON.stringify(r, null, 1).replace(/\n\s+/g, ' ')); if (r.err) bad++; ok(); }); w.on('error', (e) => { console.log(n, e); bad++; ok(); }); }); } })); console.log(bad ? bad + ' failed' : 'all ran');
}
