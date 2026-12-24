// Finds each hero's weights: every pairing on every map, then a small push toward an even win rate, again and again.
// node tools/tune.mjs [rounds] [level] [workers]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readFileSync, writeFileSync } from 'node:fs';
import { ROSTER, HERO } from '../src/sim/heroes/index.js';
import { TRIM, trim } from '../src/sim/heroes/trim.js';
import { newMatch, step } from '../src/sim/sim.js';
import { makeBot, botStep } from '../src/sim/bot.js';
if (!isMainThread) {
  parentPort.on('message', ({ T, jobs, lv }) => { trim(HERO, T); const out = []; for (const [a, b, map, seed] of jobs) { const S = newMatch({ seed, map, heroes: [{ h: a, spell: HERO[a].spell }, { h: b, spell: HERO[b].spell }] }), B = [makeBot(lv, seed * 3 + 1), makeBot(lv, seed * 5 + 2)]; while (!S.over && S.tick < 45000) step(S, [botStep(S, S.u[0], B[0]), botStep(S, S.u[1], B[1])]); out.push([a, b, S.win, S.tick / 1800, S.u[0].kk + S.u[1].kk]); } parentPort.postMessage(out); });
} else {
  const N = +(process.argv[2] ?? 8), lv = +(process.argv[3] ?? 2), W = +(process.argv[4] ?? 3), ws = Array.from({ length: W }, () => new Worker(new URL(import.meta.url))), T = JSON.parse(JSON.stringify(TRIM)), run = (w, m) => new Promise((ok) => { w.once('message', ok); w.postMessage(m); }), hist = {}; const cl = (x) => Math.max(0.74, Math.min(1.55, x)), sum = {};
  for (let r = 0; r < N; r++) {
    const jobs = []; for (const a of ROSTER) for (const b of ROSTER) if (a !== b && (ROSTER.length < 14 || (a + b + r + (a < b ? 1 : 0)) % 2)) jobs.push([a, b, (a + b * 2 + r) % 3, 5000 + r * 977 + a * 31 + b * 7]); const t0 = Date.now();
    const res = (await Promise.all(ws.map((w, i) => run(w, { T, lv, jobs: jobs.filter((_, j) => j % W === i) })))).flat(), win = {}, n = {}; let len = 0, k = 0;
    for (const [a, b, v, mi, kk] of res) { n[a] = (n[a] || 0) + 1; n[b] = (n[b] || 0) + 1; if (v === 0) win[a] = (win[a] || 0) + 1; if (v === 1) win[b] = (win[b] || 0) + 1; len += mi; k += kk; }
    const g = +(process.argv[5] ?? 0.22) / (1 + r * 0.28); console.log(`round ${r + 1}: ${(len / res.length).toFixed(1)} min, ${(k / res.length).toFixed(1)} kills, ${((Date.now() - t0) / 1000).toFixed(0)} s  ` + ROSTER.map((h) => `${HERO[h].name.split(' ').pop()} ${Math.round((100 * (win[h] || 0)) / n[h])}`).join('  '));
    for (const h of ROSTER) { const d = 0.5 - (win[h] || 0) / n[h]; T[h][1] = cl(T[h][1] * (1 + d * g)); T[h][0] = cl(T[h][0] * (1 + d * g * 0.6)); if (r >= N - 4) (sum[h] ||= [0, 0, 0]), (sum[h][0] += T[h][0]), (sum[h][1] += T[h][1]), sum[h][2]++; }
  }
  const F = {}; for (const h of ROSTER) F[h] = [+(sum[h][0] / sum[h][2]).toFixed(3), +(sum[h][1] / sum[h][2]).toFixed(3)];
  const p = new URL('../src/sim/heroes/trim.js', import.meta.url), s = readFileSync(p, 'utf8'); writeFileSync(p, s.replace(/export const TRIM = \{[\s\S]*?\n\};/, 'export const TRIM = {\n' + ROSTER.map((h) => `  ${h}: [${F[h].join(', ')}], // ${HERO[h].name}`).join('\n') + '\n};')); console.log('saved', JSON.stringify(F)); process.exit(0);
}
