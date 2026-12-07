# makefun-point-and-click-20261206

[![Make the best point and click game](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Zikri167/makefun-point-and-click-20261206/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Zikri167/makefun-point-and-click-20261206/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

## The Post Office at the End of the World

On a cliff at the edge of the map stands the last post office, delivering letters across a sea of clouds by mail balloon. Tonight the balloon is grounded and its burner cold — and one letter, addressed in a child's hand to someone across the clouds, must fly before dawn. You are Wren, the young postmistress, and the evening is yours to untie.

Old Tomas the ferryman knows the winds, but his flint stays in his pocket until the ghost customer at the counter has his letter sorted. So the night begins with glyphs: wave carries, moon pulls, shell listens, star guides — read the signpost and the wall chart, then sort three loose letters into the pigeonholes that wear their glyphs. The ghost, a hundred years polite, answers kindness and bluntness down different roads to the same stick of sealing wax; one road runs through a pair of lost spectacles and the office cat, Postmark, who knows where everything small and shiny has rolled. Seal the child's letter with wax and the brass stamp, tie the parcel with its string, mend the burner in Tomas's order — oil, wick, flint — and read the wind ribbons as the sun sets: gold, red, teal. Then cast off into the dawn.

Every character remembers the evening: Tomas names your deeds back to you, the ghost's farewell changes with the tone you chose, and every hotspot rewards a second look. There are no dead ends at the end of the world; a wrong pigeonhole simply explains itself, and Wren's hint (press H) always points at the next thread.

The game is painted entirely in canvas layers — indigo dusk melting to amber over a sea of clouds, a crooked post office with a lit window, a striped mail balloon, a warm sorting room of pigeonholes, and a gold dawn ascent — and every sound, from the cliff wind to the burner's roar, is synthesized in WebAudio. No libraries, no network, no fonts to fetch: it plays offline from plain static files.

Controls: click the ground to walk and click people and things to act; the cursor chip always names the verb. Click a satchel item to pick it up, click where to use it, click another item to combine them, or click the same item again to examine it. Arrow keys or A/D walk, E interacts with the nearest thing, 1–8 pick items, Esc cancels, H asks Wren for a hint, M mutes, and Enter advances dialogue.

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
