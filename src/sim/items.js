// The shop. Every name, number and idea here is our own; Mobile Legends is the reference for how a build grows
// (small parts, then a middle piece, then a finished item with its own trick).
// stats: hp mp ad ap ar mr as(%) cc(crit %) cd(crit damage %) ls(lifesteal %) sv(spell vamp %) pen apen(%) mpen ampen(%) cdr(%) ms msp(%) hpr mpr
export const ITEMS = [];
export const ITEM = {};
function item(id, name, cat, cost, stats, from = [], text = '', extra = {}) {
  const it = { id, name, cat, cost, stats, from, text, n: ITEMS.length + 1, tier: from.length ? (cost > 1300 ? 3 : 2) : 1, ...extra };
  ITEMS.push(it);
  ITEM[id] = it;
}
// ---------- first pieces ----------
item('blade1', 'Whittled Blade', 'atk', 260, { ad: 14 });
item('loop1', 'Quick Loop', 'atk', 260, { as: 10 });
item('tooth1', 'Lucky Tooth', 'atk', 300, { cc: 6 });
item('fang1', 'Leech Fang', 'atk', 340, { ls: 7 });
item('page1', 'Old Page', 'mag', 260, { ap: 18 });
item('bead1', 'Blue Bead', 'mag', 220, { mp: 220, mpr: 2 });
item('vest1', 'Quilted Vest', 'def', 230, { ar: 13 });
item('wool1', 'Wool Charm', 'def', 230, { mr: 13 });
item('heart1', 'Red Bead', 'def', 300, { hp: 200 });
item('boots1', 'Worn Boots', 'boot', 250, { ms: 0.4 }, [], '', { boot: 1 });
item('knife1', 'Forager’s Knife', 'jng', 300, { ad: 6, ap: 8 }, [], 'Deals 45% more damage to monsters. Monster kills give 25% more gold.', { p: 'forage' });
// ---------- middle pieces ----------
item('blade2', 'Soldier’s Edge', 'atk', 700, { ad: 32 }, ['blade1']);
item('barb2', 'Piercing Barb', 'atk', 760, { ad: 18, pen: 10 }, ['blade1']);
item('loop2', 'Twin Loops', 'atk', 660, { as: 22 }, ['loop1']);
item('tooth2', 'Keen Tooth', 'atk', 720, { cc: 14 }, ['tooth1']);
item('fang2', 'Red Fang', 'atk', 800, { ad: 16, ls: 11 }, ['fang1']);
item('page2', 'Bound Pages', 'mag', 740, { ap: 42 }, ['page1']);
item('lens2', 'Clear Lens', 'mag', 760, { ap: 24, mpen: 10 }, ['page1']);
item('calm2', 'Calm Stone', 'mag', 640, { mp: 350, mpr: 4, cdr: 6, ap: 14 }, ['bead1']);
item('mail2', 'Ring Mail', 'def', 660, { ar: 32 }, ['vest1']);
item('cloak2', 'Warding Cloak', 'def', 660, { mr: 32 }, ['wool1']);
item('belt2', 'Stout Belt', 'def', 760, { hp: 480 }, ['heart1']);
// ---------- boots ----------
item('boots_ar', 'Marching Boots', 'boot', 720, { ms: 0.65, ar: 22 }, ['boots1'], '', { boot: 1 });
item('boots_mr', 'Warded Boots', 'boot', 720, { ms: 0.65, mr: 22 }, ['boots1'], '', { boot: 1 });
item('boots_as', 'Swift Boots', 'boot', 720, { ms: 0.65, as: 16 }, ['boots1'], '', { boot: 1 });
item('boots_mp', 'Glass Slippers', 'boot', 720, { ms: 0.65, mpen: 10 }, ['boots1'], '', { boot: 1 });
item('boots_cd', 'Restless Boots', 'boot', 720, { ms: 0.65, cdr: 10 }, ['boots1'], '', { boot: 1 });
item('boots_fast', 'Courier’s Boots', 'boot', 700, { ms: 1.0 }, ['boots1'], '', { boot: 1 });
// ---------- finished attack ----------
item('kingbreaker', 'Kingbreaker', 'atk', 1980, { ad: 45, as: 25 }, ['blade2', 'loop2'], 'Basic attacks also deal 7% of the target’s current HP (at most 60 to monsters).', { p: 'kingbreaker' });
item('sundown', 'Sundown Edge', 'atk', 2250, { ad: 95 }, ['blade2', 'blade2'], 'Gain 14% more attack.', { p: 'sundown' });
item('cuts', 'Thousand Cuts', 'atk', 1850, { as: 32, cc: 10, ad: 14 }, ['loop2', 'tooth1'], 'Each basic attack gives 6% attack speed for 3 s, up to 6 times.', { p: 'cuts' });
item('storm', 'Storm Knuckle', 'atk', 1900, { as: 25, cc: 20 }, ['loop2', 'tooth2'], 'Every third basic attack throws lightning at 3 enemies for 90 + 25% attack.', { p: 'storm' });
item('grin', 'Grinning Skull', 'atk', 2050, { ad: 45, cc: 22, cd: 35 }, ['tooth2', 'blade2'], 'Critical hits deal 35% more.');
item('drink', 'Widow’s Drink', 'atk', 1950, { ad: 55, ls: 18 }, ['fang2', 'blade2'], 'Below 40% HP, lifesteal is doubled.', { p: 'drink' });
item('splitter', 'Splitter', 'atk', 1880, { ad: 48, apen: 32 }, ['barb2', 'blade1'], 'Ignores 32% of the target’s armour.');
item('oath', 'Hunter’s Oath', 'atk', 1780, { ad: 50, cdr: 10, msp: 4, mp: 250 }, ['blade2', 'calm2'], 'After a skill, the next basic attack deals 65% attack more. Once every 1.5 s.', { p: 'oath' });
item('drum', 'War Drum', 'atk', 1820, { ad: 38, hp: 480, cdr: 10 }, ['blade2', 'belt2'], 'Each hit on a hero adds 3% damage for 4 s, up to 5 times.', { p: 'drum' });
item('shears', 'Night Shears', 'atk', 1840, { ad: 58, pen: 16, msp: 4 }, ['barb2', 'blade2'], 'The first hit on a hero after 5 s without fighting deals 110 + 30% attack more.', { p: 'shears' });
item('leash', 'Last Leash', 'atk', 1790, { ad: 42, hp: 300, as: 12 }, ['blade2', 'heart1'], 'Basic attacks slow by 18% for 1 s and cut the target’s healing by 40% for 3 s.', { p: 'leash' });
// ---------- finished magic ----------
item('lantern', 'Deep Lantern', 'mag', 2200, { ap: 88 }, ['page2', 'page2'], 'Gain 20% more magic power.', { p: 'lantern' });
item('cinder', 'Cinder Crown', 'mag', 1900, { ap: 62, hp: 350 }, ['page2', 'heart1'], 'Skills burn for 2.4% of the target’s max HP over 3 s.', { p: 'cinder' });
item('thunder', 'Quiet Thunder', 'mag', 1850, { ap: 68, mp: 300, msp: 4 }, ['page2', 'calm2'], 'A skill hit calls a bolt for 110 + 30% magic power. Once every 6 s.', { p: 'thunder' });
item('needle', 'Glass Needle', 'mag', 1880, { ap: 58, ampen: 35 }, ['lens2', 'page1'], 'Ignores 35% of the target’s magic resistance.');
item('chime', 'Frost Chime', 'mag', 1780, { ap: 55, hp: 420, cdr: 5 }, ['page2', 'heart1'], 'Skills slow by 16% for 1.5 s.', { p: 'chime' });
item('clock', 'Hourless Clock', 'mag', 1760, { ap: 52, hp: 260, mp: 400, cdr: 10 }, ['calm2', 'page1'], 'Grows with every minute it’s held: 4 magic power and 25 HP, up to 8 times.', { p: 'clock' });
item('ladle', 'Soul Ladle', 'mag', 1820, { ap: 60, sv: 18, hp: 260 }, ['page2', 'fang1'], 'Skills heal for 18% of the damage they deal.');
item('stillwater', 'Stillwater Charm', 'mag', 1780, { ap: 48, ar: 28, cdr: 8 }, ['page2', 'vest1'], 'Use: turn to still water for 2 s. Nothing can touch you, and you can’t act. 80 s cooldown.', { p: 'stillwater', act: 80 });
// ---------- finished defence ----------
item('bramble', 'Bramble Coat', 'def', 1700, { ar: 72, hp: 200 }, ['mail2', 'mail2'], 'Sends back 28% of each basic attack’s damage.', { p: 'bramble' });
item('bulwark', 'Cold Bulwark', 'def', 1760, { ar: 52, hp: 380, cdr: 10, mp: 200 }, ['mail2', 'calm2'], 'Enemies within reach of you attack 25% slower.', { p: 'bulwark' });
item('mantle', 'Evening Mantle', 'def', 1760, { mr: 58, hp: 500, hpr: 6 }, ['cloak2', 'belt2'], 'Each magic hit cuts the next by 6% for 5 s, up to 5 times.', { p: 'mantle' });
item('heartwood', 'Heartwood Plate', 'def', 1800, { hp: 1150 }, ['belt2', 'belt2'], 'Out of combat, heal 2% of max HP a second.', { p: 'heartwood' });
item('dawn', 'Second Dawn', 'def', 1900, { ar: 34, mr: 24, hp: 300, ad: 12 }, ['mail2', 'heart1'], 'When you’d fall, rise again after 2.5 s with 35% HP. 180 s cooldown.', { p: 'dawn' });
item('seal', 'Dominion Seal', 'def', 1720, { ar: 48, hp: 420, cdr: 10 }, ['mail2', 'heart1'], 'Enemies near you heal 45% less.', { p: 'seal' });
item('ember', 'Ember Mail', 'def', 1680, { hp: 700, ar: 28 }, ['belt2', 'vest1'], 'Burns everything near you for 28 + 1.3% of your max HP a second.', { p: 'ember' });
item('gravel', 'Gravel Heart', 'def', 1780, { hp: 780, mr: 34 }, ['belt2', 'cloak2'], 'Falling under 40% HP gives a shield of 22% max HP. 60 s cooldown.', { p: 'gravel' });
for (const it of ITEMS) it.sum = it.from.reduce((a, f) => a + ITEM[f].cost, 0);
export const byN = (n) => ITEMS[n - 1];
export const SLOTS = 6;
