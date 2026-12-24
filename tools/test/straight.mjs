// The straight link between two players, through a real WebRTC engine (npm i @roamhq/wrtc), with a pretend server for finding each other.
// node tools/test/straight.mjs [seconds]
import wrtc from '@roamhq/wrtc';
import { newMatch } from '../../src/sim/sim.js';
import '../../src/sim/heroes/index.js';
import { makeBot, botStep } from '../../src/sim/bot.js';
import { Net } from '../../src/client/net.js';
const secs = +(process.argv[2] || 25), nap = (ms) => new Promise((r) => setTimeout(r, ms)), rooms = new Map(); let relay = 0, cutAt = 0;
class WS {
  constructor() { this.up = 1; setTimeout(() => this.up && this.onopen?.(), 30); }
  send(s) { const m = JSON.parse(s); setTimeout(() => { if (!this.up) return; if (m.event === 'phx_join') { this.room = m.topic; if (!rooms.has(m.topic)) rooms.set(m.topic, new Set()); rooms.get(m.topic).add(this); this.back({ topic: m.topic, event: 'phx_reply', payload: { status: 'ok' } }); } else if (m.event === 'heartbeat') this.back({ topic: 'phoenix', event: 'phx_reply', payload: { status: 'ok' } }); else if (m.event === 'broadcast') { relay++; for (const o of rooms.get(this.room) || []) if (o !== this) o.back({ topic: m.topic, event: 'broadcast', payload: m.payload }); } }, 35); }
  back(m) { const s = JSON.stringify(m); setTimeout(() => this.up && this.onmessage?.({ data: s }), 35); }
  close() { this.up = 0; rooms.get(this.room)?.delete(this); }
}
const mem = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, removeItem: (k) => { delete m[k]; } }; };
const P = [0, 1].map((i) => { const p = { i }; p.app = { ui: {}, set: { pick: { me: [8, 7][i], spell: 0, map: 0 } }, menu: { go() {} }, play: async ({ online: o }) => { const S = newMatch({ seed: o.seed, map: o.map, heroes: o.heroes }), bot = makeBot(2, 5 + i); const M = { S, me: o.me, hud: { cmd: () => botStep(M.S, M.S.u[M.me], bot) }, view: { tick() {}, shift: () => { p.fix = (p.fix || 0) + 1; } }, tell() {} }; p.ok = await p.net.begin(M); p.M = M; } }; p.net = new Net(p.app, { url: 'https://x', publishableKey: 'k' }, { store: mem(), WebSocket: WS, RTC: wrtc.RTCPeerConnection }); return p; });
P[0].net.make(); while (P[0].net.busy) await nap(10); P[1].net.join(P[0].net.code); let t = Date.now(); while (!P[1].net.their) { await nap(10); if (P[1].net.err || Date.now() - t > 8000) { console.log('join failed', P[1].net.err); process.exit(1); } }
t = Date.now(); while (!P[0].net.quick(performance.now()) && Date.now() - t < 9000) await nap(10); console.log('straight link', P[0].net.pc?.connectionState, 'after', Date.now() - t, 'ms, channels', P[0].net.dc?.readyState, P[0].net.dr?.readyState);
P[1].net.setReady(true); P[0].net.setReady(true); t = Date.now(); while (!P.every((p) => p.ok)) { await nap(10); if (Date.now() - t > 20000) { console.log('never began'); process.exit(1); } }
const r0 = relay; let last = performance.now(), n = 0, q = 0, stall = 0; const t0 = last; let healed = '';
while (last - t0 < secs * 1000) { await nap(12); const now = performance.now(), d = (now - last) / 1000; last = now; n++; for (const p of P) p.net.pump(p.M, d); if (P[0].net.quick(now)) q++; if (P[0].net.wait || P[1].net.wait) stall++; if (!cutAt && now - t0 > secs * 400) { cutAt = now; P[1].net.pc?.close(); } if (cutAt && !healed && now - cutAt > 1500 && P[0].net.quick(now) && P[0].net.dc?.readyState === 'open') healed = ((now - cutAt) / 1000).toFixed(1) + ' s'; }
let same = 0, bad = 0; for (const [k, h] of P[0].net.x.sums) { const g = P[1].net.x.sums.get(k); if (g != null) g === h ? same++ : bad++; }
console.log(`${secs} s: steps ${P.map((p) => p.M.S.tick)}, ${same} checks the same, ${bad} different, answer ${P.map((p) => p.net.x.rtt.toFixed(0))} ms, straight ${((q / n) * 100).toFixed(0)}%, waiting ${((stall / n) * 100).toFixed(1)}%, server letters ${((relay - r0) / secs).toFixed(1)} a second, link cut on purpose and back after ${healed || 'NEVER'}`); process.exit(bad ? 1 : 0);
