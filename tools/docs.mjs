// Writes docs/HEROES.md and docs/ITEMS.md from the game's own numbers.
import { writeFileSync } from 'node:fs';
import { ROSTER, HERO } from '../src/sim/heroes/index.js';
import { ITEMS } from '../src/sim/items.js';
import { SPELLS } from '../src/sim/sim.js';
const at = (n, l) => (Array.isArray(n) ? Math.round((n[0] + (n[1] || 0) * l) * 100) / 100 : n), R = (r) => (r ? ' ' + Object.entries(r).map(([k, v]) => `+ ${Math.round(v * 100)}% ${{ ad: 'attack', ap: 'power', hp: 'max HP' }[k] || k}`).join(' ') : '');
const words = (s, top) => s.text.replace(/\{(\w+)\}/g, (_, k) => { const n = s.n?.[k]; return n == null ? '?' : Array.isArray(n) ? `**${at(n, 0)} to ${at(n, top)}**${R(s.r?.[k])}` : `**${n}**${R(s.r?.[k])}`; });
let o = '# The heroes\n\nNumbers go from the first rank to the last.\n';
for (const h of ROSTER) { const D = HERO[h], b = D.base, g = D.grow; o += `\n## ${D.name}, ${D.title}\n\n${D.role} · ${D.kind} · ${D.weapon}\n\nHP ${b.hp} (+${g.hp} a level) · attack ${b.ad} (+${g.ad}) · armor ${b.ar} · speed ${b.ms} · reach ${b.range}\n\n`; D.skills.forEach((s, i) => { const cd = s.cd ? (s.cd.length > 2 ? ` · ${s.cd.join('/')} s` : ` · ${s.cd[0]} s, ${Math.abs(s.cd[1])} s less a rank`) : ''; o += `- **${s.name}** (${['passive', 'first skill', 'second skill', 'ultimate'][i]}${cd}): ${words(s, i === 3 ? 2 : 5)}\n`; }); }
writeFileSync(new URL('../docs/HEROES.md', import.meta.url), o);
const nm = Object.fromEntries(ITEMS.filter(Boolean).map((i) => [i.id, i.name])), C = { atk: 'Attack', mag: 'Magic', def: 'Defence', boot: 'Boots', jun: 'Jungle' }, S = { ad: 'attack', ap: 'power', hp: 'HP', mp: 'mana', ar: 'armor', mr: 'magic resist', as: '% attack speed', cc: '% crit', cd: '% cooldown', ls: '% lifesteal', ms: 'speed', msp: '% speed', hpr: 'HP regen', mpr: 'mana regen', pen: 'armor cut', apen: '% armor cut', mpen: 'magic cut', ampen: '% magic cut', sv: '% skill vamp' };
let q = '# Items\n\n| Item | Kind | Cost | Gives | Built from | What it does |\n|---|---|---|---|---|---|\n';
for (const i of ITEMS.filter(Boolean)) q += `| ${i.name} | ${C[i.cat] || i.cat} ${'I'.repeat(i.tier)} | ${i.cost} | ${Object.entries(i.stats).map(([k, v]) => (S[k]?.[0] === '%' ? `+${v}${S[k]}` : `+${v} ${S[k] || k}`)).join(', ')} | ${i.from.map((f) => nm[f]).join(', ')} | ${i.text || ''} |\n`;
q += '\n# Spells\n\n' + SPELLS.map((s) => `- **${s.name}** (${s.cd} s): ${s.text}`).join('\n') + '\n'; writeFileSync(new URL('../docs/ITEMS.md', import.meta.url), q);
