# Parcadia

A 1v1, one lane MOBA in the browser, with the heroes of Parcade. Play it at **https://adriantulabut5747.github.io/parcs-moba/**

Two heroes, one lane, two towers and a core on each side. Kill creeps for gold, buy items, take the jungle, break the core.

- **22 heroes**, each with their own weapon, a passive, two skills and an ultimate. No guns.
- **Three maps**: Crownfall, Lantern Deep and Rootwild.
- **55 items** and eight battle spells.
- **Four bot levels**, or a friend online by a five-digit room number.
- Phones (held sideways) and computers. Nothing to install and no sign-in.

## Playing

| | Phone | Computer |
|---|---|---|
| Walk | drag on the left side | W A S D, or right mouse |
| Attack | hold the gold button | left mouse or Space |
| Skills | tap, or drag to aim | Q, E, R |
| Battle spell | round button | F |
| Learn a skill | the plus over it | 1, 2, 3 |
| Go home | house button | B |
| Shop, score | top buttons | P, Tab |

## How it is built

- `src/sim` is the whole match: plain JavaScript, 30 steps a second, no randomness of its own. The same orders always give the same match, which is what online play and the bot tests stand on.
- `src/client` draws and plays it: three.js, our own shaders, one canvas for the whole interface, sounds and music from two small sheets.
- `tools/art` models, paints and bakes every hero, map, item and picture. `tools/snd` makes every sound and the music. No bought or public-domain art or audio is used. The three typefaces (Sora, Cinzel, Barlow Condensed) are open ones, under the SIL Open Font License.
- `tools/bots.mjs` plays bot matches, `tools/tune.mjs` balances heroes, `tools/test/net.mjs` checks online play over a bad connection.

```
npm install
node tools/build.mjs      # writes js/, index.html and the packed art
python3 -m http.server    # then open http://localhost:8000
```

`docs/DESIGN.md` has the rules and where they come from, `docs/HEROES.md` every hero and number, `docs/ITEMS.md` every item.

`net-config.json` holds the public address and the publishable key of the realtime server. Both are meant to be public. Never put a secret or service key there.
