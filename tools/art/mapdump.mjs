// Hands a map's shape to the workshop: node mapdump.mjs n out.json
import fs from 'fs';
import { getMap, W, H, GW, GH, CELL } from '../../src/sim/map.js';
import { loops, even } from '../../src/client/contour.js';
const n = +process.argv[2], m = getMap(n);
const lv = {};
for (const l of [0, -0.35, -0.75]) lv[l] = loops(n, l).map((q) => even(q, 0.4, 3).map((p) => p.map((v) => +v.toFixed(4))));
fs.writeFileSync(process.argv[3], JSON.stringify({ key: m.key, W, H, GW, GH, CELL, free: Array.from(m.free, (v) => +v.toFixed(3)), brush: m.brush, camps: m.camps, pits: m.pits, rock: m.rock, walk: m.walk, loops: lv }));
console.log(m.key, Object.entries(lv).map(([k, v]) => k + ': ' + v.map((q) => q.length).join(' ')).join(' | '));
