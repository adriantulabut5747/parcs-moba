// node match.mjs map a,b out.jpg "sec,sec,…" [level] [W H] [desk]   two bots play, pictures at those seconds
import { stage, run, sheet, save, makeBot, botStep, DESK, PHONE } from './stage.mjs';
const [map = 0, hs = '8,7', out = '/tmp/m.jpg', at = '20,40', lv = 2, W = 1280, H = 592, d] = process.argv.slice(2);
const st = await stage({ map: +map, heroes: hs.split(',').map(Number), W: +W, H: +H, q: d ? DESK : PHONE });
const b = [makeBot(+lv, 11), makeBot(+lv, 12)], T = at.split(',').map(Number), pics = [], lab = []; const cm = (S) => [botStep(S, S.u[0], b[0]), botStep(S, S.u[1], b[1])];
const { step } = await import('./stage.mjs'); let live = 0;
for (const s of T) { const t = s * 30, S = st.S; while (S.tick < t - 75) { step(S, cm(S)); live = 0; } if (!live) { st.v.start(S, 0); live = 1; } run(st, t - S.tick, cm); const t0 = Date.now(); pics.push(st.draw()); const i = st.R.info.render; lab.push(`${s}s  draws ${i.calls} tris ${i.triangles} units ${S.u.length} ${Date.now() - t0}ms`); console.log(lab.at(-1)); }
const cols = pics.length > 1 ? (pics.length > 4 ? 3 : 2) : 1; save(pics.length === 1 ? pics[0] : sheet(pics, cols, 1800 / cols, lab), out); process.exit(0);
