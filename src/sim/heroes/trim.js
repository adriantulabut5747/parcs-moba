// Fine weights from thousands of test matches (tools/tune.mjs): how much HP and how much damage each hero has against what the kit file says.
// Everything the player reads is worked out after this, so the numbers in the game are the real ones.
export const TRIM = {
  0: [1.054, 1.198], // Onyx
  1: [1.09, 1.267], // Ken
  2: [1.228, 1.337], // Emman
  3: [0.839, 0.819], // Bourbon
  4: [0.902, 0.924], // Harry
  5: [1.339, 1.34], // Shade
  6: [0.915, 0.949], // William
  7: [0.994, 1.088], // Mae
  8: [0.838, 0.818], // Kalpe
  9: [0.969, 1.042], // Calli
  10: [0.918, 0.952], // King Henry
};
const raw = {};
export function trim(HERO, T) {
  for (const h in T) {
    const D = HERO[h]; if (!D) continue; const [a, b] = T[h], r = raw[h] ||= { hp: D.base.hp, gh: D.grow.hp, ad: D.base.ad, ga: D.grow.ad, n: D.skills.map((s) => (s.n && Array.isArray(s.n.d) ? s.n.d.slice() : 0)) };
    D.base.hp = Math.round(r.hp * a); D.grow.hp = Math.round(r.gh * a); D.base.ad = Math.round(r.ad * (0.5 + b / 2)); D.grow.ad = Math.round(r.ga * (0.5 + b / 2) * 10) / 10;
    D.skills.forEach((s, i) => { if (r.n[i]) s.n.d = r.n[i].map((x) => Math.round(x * b)); });
  }
}
