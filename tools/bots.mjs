// Plays whole matches with nobody watching, on every core.
// node tools/bots.mjs [level] [rounds] [map|all] [heroes a,b,c] [v]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { ROSTER, HERO } from '../src/sim/heroes/index.js';
import { newMatch, step } from '../src/sim/sim.js';
import { makeBot, botStep } from '../src/sim/bot.js';
import { TICK } from '../src/sim/math.js';
const play = (j) => {
  const { a, b, map, seed, la, lb } = j;
  const S = newMatch({ seed, map, heroes: [{ h: a, spell: HERO[a].spell }, { h: b, spell: HERO[b].spell }] });
  const bots = [makeBot(la, seed * 3 + 1), makeBot(lb, seed * 5 + 2)];
  const casts = [[0, 0, 0], [0, 0, 0]];
  try {
    while (!S.over && S.tick < 30 * 60 * TICK) {
      step(S, [botStep(S, S.u[0], bots[0]), botStep(S, S.u[1], bots[1])]);
      for (const e of S.ev) if (e.k === 'fire' && e.u < 3) casts[e.u - 1][e.s]++;
      if (S.tick % 300 === 0) for (const u of S.u) if (!Number.isFinite(u.x + u.y + u.hp)) throw new Error('NaN ' + u.k + ' ' + u.n + ' ' + u.h);
    }
  } catch (e) { return { ...j, err: e.stack.split('\n').slice(0, 4).join('\n'), tick: S.tick }; }
  return { ...j, tick: S.tick, over: S.over, win: S.win, kills: S.kills, tk: S.tk, bosses: S.boss[0], u: [0, 1].map((i) => { const u = S.u[i]; return { k: u.kk, d: u.kd, g: u.made, cs: u.lh, dmg: u.dmg, lv: u.lv, tdm: u.tdm, casts: casts[i], x: Math.round(u.x), y: Math.round(u.y) }; }) };
};
if (!isMainThread) { for (const j of workerData) parentPort.postMessage(play(j)); } else {
  const lv = String(process.argv[2] ?? 2).split(':').map(Number), rounds = +(process.argv[3] ?? 1), mp = process.argv[4] ?? 'all';
  const only = process.argv[5] && process.argv[5] !== 'all' ? process.argv[5].split(',').map(Number) : ROSTER;
  const jobs = [];
  for (let r = 0; r < rounds; r++) for (const a of only) for (const b of ROSTER) {
    if (a === b && ROSTER.length > 1 && !process.argv[5]) continue;
    const sw = r % 2;
    jobs.push({ a: sw ? b : a, b: sw ? a : b, map: mp === 'all' ? (a + b + r) % 3 : +mp, seed: 1000 + r * 131 + a * 17 + b, la: lv[0], lb: lv[1] ?? lv[0] });
  }
  const t0 = Date.now(), res = [];
  await Promise.all([0, 1, 2, 3].map((k) => new Promise((ok) => { const w = new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % 4 === k), argv: process.argv.slice(2) }); w.on('message', (m) => res.push(m)); w.on('exit', ok); w.on('error', (e) => { console.log(e); ok(); }); })));
  const st = {}; for (const h of ROSTER) st[h] = { n: 0, w: 0, k: 0, d: 0, g: 0, cs: 0, dmg: 0, lv: 0, c: [0, 0, 0] };
  let sum = 0, n = 0, bad = 0; const side = [0, 0], lens = []; let boss = 0;
  for (const m of res) {
    if (m.err) { bad++; console.log('CRASH', HERO[m.a].name, HERO[m.b].name, m.tick, m.err); continue; }
    if (!m.over) { bad++; console.log('LONG', HERO[m.a].name, HERO[m.b].name, 'map', m.map, JSON.stringify(m.u)); }
    if (process.argv[6]) console.log(HERO[m.a].name, 'v', HERO[m.b].name, 'map', m.map, (m.tick / 1800).toFixed(1) + 'min', 'win', m.win, 'kills', m.kills.join('-'), 'towers', m.tk.join('-'), 'lv', m.u[0].lv, m.u[1].lv);
    n++; const mi = m.tick / 1800; sum += mi; lens.push(mi); boss += m.bosses; if (m.win >= 0) side[m.win]++;
    [m.a, m.b].forEach((h, i) => { const q = st[h], u = m.u[i]; q.n++; if (m.win === i) q.w++; q.k += u.k; q.d += u.d; q.g += u.g / mi; q.cs += u.cs / mi; q.dmg += u.dmg / mi; q.lv += u.lv; u.casts.forEach((c, j) => (q.c[j] += c)); });
  }
  lens.sort((x, y) => x - y);
  console.log(`level ${lv.join(' v ')}: ${n} matches, ${(sum / n).toFixed(1)} min on average (${lens[Math.floor(n * 0.1)]?.toFixed(1)} to ${lens[Math.floor(n * 0.9)]?.toFixed(1)}), ${bad} crashed or never ended, left/right wins ${side.join('/')}, boss kills ${(boss / n).toFixed(1)}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  for (const h of ROSTER) { const q = st[h], g = q.n || 1; console.log(HERO[h].name.padEnd(12), 'win', ((100 * q.w) / g).toFixed(0).padStart(3) + '%', 'k/d', (q.k / g).toFixed(1), (q.d / g).toFixed(1), 'gold/min', (q.g / g).toFixed(0), 'cs/min', (q.cs / g).toFixed(1), 'dmg/min', (q.dmg / g).toFixed(0), 'lv', (q.lv / g).toFixed(1), 'casts', q.c.map((c) => (c / g).toFixed(0)).join('/')); }
}
