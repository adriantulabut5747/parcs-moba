// Numbers and names put into words: shared by the shop, the hero pages and the match.
import { HERO } from '../sim/registry.js';
import { val, power, SPELLS, skillOf } from '../sim/sim.js';
import { ITEMS, ITEM, byN } from '../sim/items.js';

export const STAT = { ad: ['Attack', ''], ap: ['Magic', ''], hp: ['Health', ''], mp: ['Mana', ''], ar: ['Armor', ''], mr: ['Magic armor', ''], as: ['Attack speed', '%'], cc: ['Crit chance', '%'], cd: ['Crit damage', '%'], ls: ['Lifesteal', '%'], sv: ['Skill lifesteal', '%'], pen: ['Armor pierce', ''], apen: ['Armor pierce', '%'], mpen: ['Magic pierce', ''], ampen: ['Magic pierce', '%'], cdr: ['Faster skills', '%'], ms: ['Speed', ''], msp: ['Speed', '%'], hpr: ['Health back', ''], mpr: ['Mana back', ''] };
export const statLine = (k, v) => [STAT[k]?.[0] || k, '+' + (k === 'ms' ? Math.round(v * 20) : v) + (STAT[k]?.[1] || '')];
const r1 = (v) => (v < 10 && v % 1 ? Math.round(v * 10) / 10 : Math.round(v));
// {d} in a skill's text becomes a number: yours right now in a match, first and last level elsewhere
export function skillText(sk, lv, u) {
  const top = !sk.cd ? 1 : sk.cd.length === 3 ? 3 : 6;
  return (sk.text || '').replace(/\{(\w+)\}/g, (_, k) => { const n = sk.n?.[k]; if (n == null) return ''; if (typeof n === 'number') return r1(n); if (u && lv) return r1(sk.r?.[k] ? power(u, sk, k, lv) : val(sk, k, lv)); const a = r1(val(sk, k, 1)), b = r1(val(sk, k, top)); return a === b ? a : `${a} to ${b}`; });
}
export const ROLE = { Marksman: ['Marksman', 'Hits from far away, falls quickly'], Fighter: ['Fighter', 'Trades blows up close and lasts'], Tank: ['Tank', 'Hard to kill, hard to get away from'], Assassin: ['Assassin', 'In, kill, out'], Mage: ['Mage', 'Fights with skills, keeps a distance'] };
export const BARS = ['Damage', 'Toughness', 'Control', 'Moving'];
export const TIPS = [
  'The last hit on a creep gives the most gold. Wait for the health bar to be nearly empty.',
  'Towers shoot creeps first. Walk in behind your wave, never ahead of it.',
  'Hit a hero under their tower and the tower turns on you.',
  'Brush hides you until you attack. It hides them too.',
  'The blue beast gives mana and quicker skills. The red one makes your hits burn and slow.',
  'The big one in the pit joins your creeps and walks for their core.',
  'Going home takes five seconds and heals you fast. Any hit stops it.',
  'Each tower shot in a row hurts more. Step out, let it forget you, step back in.',
  'Glowing item by the map? You can afford it. One tap buys it, wherever you stand.',
  'Skills need levels: tap the plus. The last one opens at level 4.',
];
export const SPELL_KEY = (n) => 'sp_' + SPELLS[n].key;
export { HERO, SPELLS, ITEMS, ITEM, byN, skillOf };
