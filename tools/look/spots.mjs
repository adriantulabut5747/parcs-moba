// node spots.mjs out_prefix "x:y,x:y,…" [W H] [desk]   the match camera over chosen places of the jungle map, no HUD
import { stage, run, save, DESK, PHONE } from './stage.mjs';
const [out, at, W = 1600, H = 740, d] = process.argv.slice(2);
const st = await stage({ map: 2, heroes: [8, 7], W: +W, H: +H, q: d ? DESK : PHONE }), S = st.S, idle = (u) => ({ m: [0, 0], a: 0 }); let n = 0, on = 0;
const { makeBot, botStep, step } = await import('./stage.mjs'); const b = [makeBot(2, 11), makeBot(2, 12)], cm = (S) => [botStep(S, S.u[0], b[0]), botStep(S, S.u[1], b[1])];
while (S.tick < 1290) step(S, cm(S)); st.v.start(S, 0);
for (const p of at.split(',')) { const [x, y] = p.split(':').map(Number); S.u[0].x = x; S.u[0].y = y; if (S.u[0].hp) S.u[0].hp = S.u[0].mhp || S.u[0].hp; st.v.start(S, 0); for (let i = 0; i < 8; i++) { S.u[0].x = x; S.u[0].y = y; run(st, 1, cm); } save(st.draw(), `${out}${n++}.jpg`); }
process.exit(0);
