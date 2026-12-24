# How a map is laid out and drawn

The three maps share one framework, taken from the one-lane modes players already know (Howling Abyss in League of Legends, Brawl in Mobile Legends). We copy proportions, not art: every rock, leaf, picture and name here is ours.

## Layout, in lane widths
- One lane, corner to corner. The game counts along a straight line; only the eye is turned 45 degrees, so it climbs from bottom left to top right for both players.
- Heart to heart is about 7 lane widths, outer tower to outer tower about 2.
- Towers stand on the middle line. Two for each side, then the heart.
- Grass grows in notches on both sides of the middle, where Brawl keeps it.
- Our own part: three small camps for each side in rock pockets right beside the lane, and a way behind the rocks from there to a pit at each end of the stream.

## What makes ground look natural (from studying Wild Rift and Mobile Legends stills)
- Ground is painted soft: broad strokes, few pebbles, greens that drift from teal to yellow.
- Rock is big tilted slabs with pale chipped edges, blue-grey in shade, moss on top.
- Water is dark and calm with little foam.
- Leaves stand in layers, cool below and bright on top, with small flowers as accents.
- Edges fall away into forest and mist, never into a wall or a void.

## How it is made (tools/art/wild)
1. `lay.py` where the ways, stream and grass run; `place.py` where every tree, bush, vine, flower and root stands.
2. `flora.py`, `stones.py`, `fine.py` make the plants, a dozen rocks and the close-up moss.
3. `bake.py plants | light | ground` renders them with real light; `export.py` and `gather.py` pack them for the game.
4. `tools/look/mini.mjs 2` draws the small map from the finished place.

In the game `src/client/wild.js` lights all of it again: a height picture of the whole map gives shade from rock and leaf at any point, so heroes, stones, trunks, leaves and ground share one sun.
