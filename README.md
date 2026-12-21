# The Ninth Bell — a tide-locked escape room

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/acakacak099-creator/escaperoom-20261221-repo/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/acakacak099-creator/escaperoom-20261221-repo/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

One room, one frame, one chained door. You are the relief bell keeper,
locked in by the storm tide with the causeway under water. Everything you
need is in the room — and the room's clues answer each other:

1. Something lumps up the **rug** → a brass screwdriver.
2. Four brass screws hold the **vent** → the keeper's note.
3. The note points at the **painting**: count what flies over each bell,
   left to right → the three **dials** of the desk drawer.
4. The drawer holds an **oil can** and a torn log page: the safe code is
   the hour the storm **stopped the clock**, then the day **circled red**
   on the calendar → six digits on the **keypad safe**.
5. The safe holds the **iron key** — but the chain is rusted solid.
   Oil first, then the key, then dawn.

Click to search and zoom; inventory along the bottom; `H` for a hint when
the room stalls you; digits type straight into the keypad. Synthesized
rain, bell and lock sounds — no audio files, no network, no libraries.

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

## Layout

- `game/index.html` + `game/style.css` — the page shell
- `game/src/main.js` — input, zoom panels (dials/keypad/notes), HUD, inventory
- `game/src/room-art.js` — the room painted each frame on one canvas
- `game/src/puzzles.js` — the lock chain, codes, hotspots, hints
- `game/src/audio.js` — synthesized rain, bell and lock sounds
- `main.ts` — hands `game/` + `screenshots/` to `/output` with the dossier
- `screenshots/` — four real renders of the game (room, dials, keypad, out)
