// Fine weights from thousands of test matches (tools/tune.mjs): how much HP and how much damage each hero has against what the kit file says.
// Everything the player reads is worked out after this, so the numbers in the game are the real ones.
export const TRIM = {
  0: [1.021, 1.134], // Onyx
  1: [1.123, 1.330], // Ken
  2: [1.211, 1.305], // Emman
  3: [0.795, 0.756], // Bourbon
  4: [0.789, 0.746], // Harry
  5: [1.405, 1.450], // Shade
  6: [0.881, 0.888], // William
  7: [1.002, 1.099], // Mae
  8: [0.830, 0.803], // Kalpe
  9: [0.978, 1.057], // Calli
  10: [0.902, 0.924], // King Henry
  11: [0.991, 0.967], // Allam
  12: [1.194, 1.321], // Shifter
  13: [1.196, 1.323], // Santa
  14: [1.164, 1.260], // Aquilles
  15: [0.917, 0.842], // Euan
  16: [1.038, 1.046], // Rime
  17: [1.226, 1.375], // Tether
  18: [1.170, 1.278], // Seedea
  19: [0.990, 0.961], // Cassio
  20: [1.236, 1.387], // Dextar
  21: [0.972, 0.935], // VI
};
const raw = {};
export function trim(HERO, T) {
  for (const h in T) {
    const D = HERO[h]; if (!D) continue; const [a, b] = T[h], r = raw[h] ||= { hp: D.base.hp, gh: D.grow.hp, ad: D.base.ad, ga: D.grow.ad, n: D.skills.map((s) => (s.n && Array.isArray(s.n.d) ? s.n.d.slice() : 0)) };
    D.base.hp = Math.round(r.hp * a); D.grow.hp = Math.round(r.gh * a); D.base.ad = Math.round(r.ad * (0.5 + b / 2)); D.grow.ad = Math.round(r.ga * (0.5 + b / 2) * 10) / 10;
    D.skills.forEach((s, i) => { if (r.n[i]) s.n.d = r.n[i].map((x) => Math.round(x * b)); });
  }
}
