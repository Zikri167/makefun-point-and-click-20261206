# makefun-point-and-click-20261206

[![Make the best point and click game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Zikri167/makefun-point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Zikri167/makefun-point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

## The Lantern Keeper of Karang Bay

Dusk is falling on the harbour of Karang Bay, and the Great Lantern has gone dark — yet a ship is due with the dawn. You are Mira, the lantern keeper's apprentice, and the light is yours to mend before the tide turns.

Old Bram the fisherman knows what went wrong: the oil can slipped into the water by the crate, and Sinta the harbour gull stole the workbench drawer key. Sinta, however, would trade the world for a dried fish. From that one knot the whole evening unties — a brass hook fishes out the oil, a fish ransoms the key, the drawer gives up its wick, and oil, wick, and a match wake Mira's own lantern at the workbench. By that small light the tide cave mural can finally be read: first the wave that carries, then the moon that pulls, last the shell that listens. Press the stones in the tide's order, open the gate, and light the Great Lantern before dawn.

Bram remembers everything you do — his conversation changes as the evening unfolds, and at the end he names your own deeds back to you: the fish you fed Sinta, the hook trick at the water's edge, the order you read on the cave wall. Every hotspot rewards a second look, from the tide board's chalked poem to the keepers' verse carved under the mural. There are no dead ends in Karang Bay; a wrong stone simply rises again, patient as the tide, and Mira's hint (press H) always points at the next thread.

The game is painted entirely in canvas layers — indigo dusk melting to amber, a haloed moon, reflection-streaked water, dock planks in perspective, a warm workshop, and a teal cave cut by lantern light — and every sound, from the harbour waves to Sinta's cry to the dawn bell, is synthesized in WebAudio. No libraries, no network, no fonts to fetch: it plays offline from plain static files.

Controls: click the ground to walk and click people and things to act; the cursor chip always names the verb. Click a satchel item to pick it up, click where to use it, click it again to examine it. Arrow keys or A/D walk, E interacts with the nearest thing, 1–7 pick items, Esc cancels, H asks Mira for a hint, M mutes, and Enter advances dialogue.

## Run it

Play the game by serving the `game/` folder with any static file server and opening it in a desktop browser, for example:

```sh
cd game
python3 -m http.server 8000
```

Then open `http://localhost:8000/` and click to begin. To verify the entry the way the grader does, run the hand-in program from the repository root:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `game/` and `screenshots/` into `out/` and writes `out/dossier.json`. The game also carries its own proof: open `http://localhost:8000/?selftest=1` and it plays its full solution through the same puzzle code a player's clicks use, ending in PASS.

---

<sub>Entered on [make.fun](https://make.fun/?ref=63s6rw9w&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)</sub>
