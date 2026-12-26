// Fine weights from thousands of test matches (tools/tune.mjs): how much HP and how much damage each hero has against what the kit file says.
// Everything the player reads is worked out after this, so the numbers in the game are the real ones.
export const TRIM = {
  0: [1.078, 1.242], // Onyx
  1: [1.111, 1.306], // Ken
  2: [1.201, 1.286], // Emman
  3: [0.788, 0.751], // Bourbon
  4: [0.818, 0.791], // Harry
  5: [1.42, 1.465], // Shade
  6: [0.908, 0.924], // William
  7: [0.969, 1.039], // Mae
  8: [0.846, 0.822], // Kalpe
  9: [0.98, 1.06], // Calli
  10: [0.877, 0.882], // King Henry
  11: [0.945, 0.903], // Allam
  12: [1.198, 1.327], // Shifter
  13: [1.168, 1.277], // Santa
  14: [1.187, 1.301], // Aquilles
  15: [0.904, 0.822], // Euan
  16: [1.035, 1.03], // Rime
  17: [1.252, 1.424], // Tether
  18: [1.169, 1.276], // Seedea
  19: [0.97, 0.927], // Cassio
  20: [1.25, 1.414], // Dextar
  21: [0.981, 0.949], // VI
};
const raw = {};
export function trim(HERO, T) {
  for (const h in T) {
    const D = HERO[h]; if (!D) continue; const [a, b] = T[h], r = raw[h] ||= { hp: D.base.hp, gh: D.grow.hp, ad: D.base.ad, ga: D.grow.ad, n: D.skills.map((s) => (s.n && Array.isArray(s.n.d) ? s.n.d.slice() : 0)) };
    D.base.hp = Math.round(r.hp * a); D.grow.hp = Math.round(r.gh * a); D.base.ad = Math.round(r.ad * (0.5 + b / 2)); D.grow.ad = Math.round(r.ga * (0.5 + b / 2) * 10) / 10;
    D.skills.forEach((s, i) => { if (r.n[i]) s.n.d = r.n[i].map((x) => Math.round(x * b)); });
  }
}
