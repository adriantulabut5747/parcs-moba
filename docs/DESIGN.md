# Parcadia: how it was designed

A one-lane 1v1 MOBA in the browser, with Parcade's characters. Mobile Legends (MLBB) is the reference for how a match works; names, art, maps, music and code are this game's own.

## What was looked up, and what it became

| Reference | What it says | In Parcadia |
|---|---|---|
| MLBB 1v1 modes [1][2] | One lane, two players, short games | One lane, two towers and a core each. Break the core to win |
| Battlefield guide [3] | Creep waves every 30 s from the first half minute; melee creep about 45 to 50 gold, siege creep 100+; a little gold every few seconds; solo kill 200, more on a streak | Waves every 25 s from 0:10, with a siege creep every third wave; 42/36/70 gold for a last hit, a share for being near; streaks pay more, and ending one pays most |
| Tower rules [3][4] | A tower shoots creeps first and turns on you when you hit an enemy hero under it; each hit in a row hurts more; the outer tower starts with a shield; heroes do little to a tower with no creeps near | The same four rules. The outer tower's plate also pays gold when it breaks. 30% damage to towers when you have no creep there |
| Jungle [3] | Two buffs, small camps, a crab, a turtle, a lord that walks the lane | Tidehorn (cheaper, quicker skills), Emberback (burn and slow), ridge pack, a lurker that shows the enemy, and one great beast at 3:00 that marches down the lane for whoever fells it |
| Items [5] | Three tiers built from parts, boots, one passive of each name | 55 items in three tiers, four boots, a recommended build for each hero, one tap to buy the next part |
| Battle spells [6] | One extra spell picked before the match | Eight spells |
| Basic attacks, brush [7][8] | Wind up, hit, recover; brush hides you until you attack or someone steps in | The same |
| Hit feel [9] | Freeze a few frames on big hits, shake a little, flash, sound at the same instant | Hit stop only on ultimates, small camera kicks, flashes, one sound per hit |
| Online play [10][11] | Predict your own side, correct quietly; the free Realtime plan passes 100 messages a second for a whole project | Both phones run the same match step by step and send only their orders, straight from phone to phone when the network allows it and through Realtime at 7.5 a second when it does not |

Sources: [1] lapakgaming.com, Mobile Legends 1v1 mode. [2] sportsdunia.com, new 1v1 mode. [3] mobile-legends.fandom.com/wiki/Battlefield_Guide. [4] nxpgame.com, turret targeting guide. [5] mlbbhub.com/md/items. [6] playnews.gg, battle spells. [7] mobile-legends.fandom.com, Basic attack. [8] pinoytechsaga.com, bush rules. [9] gamedesignskills.com/game-feel. [10] docs.colyseus.io/netcode. [11] supabase.com/docs/guides/realtime/limits.

## Rules of the house

- No guns. The man in black keeps his patience and his long shot, with a war bow. The game calls him Onyx.
- Nobody wins by shoving someone off an edge. It is HP, damage, control and gold.
- Heroes are people now, drawn the way big phone MOBAs draw them: real proportions, a stylised face, layered clothes, one bright color each. Kalpe is the first; the other heroes still wear the old big round heads until each is redrawn. Everyone is an adult. Bourbon stays a stone giant.
- Quiet black and gold for everything you press.
- Every texture, picture, sound and piece of music is made by the scripts in `tools/`, and so is every model but for one starting point: the bare human body under the redrawn heroes begins as the MakeHuman base mesh, which its makers gave to everyone (CC0 1.0, github.com/makehumancommunity/makehuman, LICENSE.md section C). We reshape that body and make the face, hair, hands, clothes, armor, weapon, textures and moves ourselves. Mae starts from another one: the bare body and hand joints of pixiv's free sample figure, under its own open licence (see `docs/BODY.md`), with her face, eyes, hair, clothes, umbrella, textures and moves made here. No other game's models, pictures or names are in here.
- The scripts that made the redrawn Kalpe are in `tools/art/person/kalpe`. They keep the paths of the machine they ran on and want the base mesh beside them, so read them as the record of how he was made.
- Bots get no extra gold, damage or sight. Harder ones only think faster and miss less.

## A match

- Levels 1 to 15. Skills go up at each level; the ultimate at 4, 8 and 12.
- Going home takes 5 s standing still. The shop opens there or while you are down.
- From minute 5 creeps grow faster, from 7 a heavy one joins each wave, and from 13 the walls begin to crumble by themselves, so nothing goes on forever.
- If one side goes quiet online the match holds for 60 s. After that the one who stayed wins. Reloading the page puts you back in.

## Maps

All three share the same distances, so a match is equally fair on each; walls, brush, camps and pits differ.

- **Crownfall:** a golden autumn forest high in the hills. Copper crowns, warm low sun, grey cliffs, dry leaves on the wind.
- **Lantern Deep:** a sunken forest under the moon that makes its own light. Glowing ferns, hanging lamps on the trees, a stream that lights up where it is stirred.
- **Rootwild:** a deep green jungle at midday. Mossy cliffs, giant roots, sun shafts, a stream with a waterfall at each end.

## How it is made

- `src/sim`: the match itself. No drawing, no clock, no chance from outside: the same orders always give the same match, which is what makes online play and thousands of test matches possible.
- `src/client`: three.js drawing, menus, sound, online play.
- `tools/art`: models, textures and baked light, made with Blender from Python. `tools/snd`: sounds and music, made from scratch.
- `tools/bots.mjs`: whole matches with nobody watching. `tools/tune.mjs`: finds each hero's weights from them. `tools/test/net.mjs`: two players over a bad line. `tools/look`: pictures of heroes, skills, maps and screens.

The heroes and items are listed in [HEROES.md](HEROES.md) and [ITEMS.md](ITEMS.md), written from the game's own numbers by `node tools/docs.mjs`.
