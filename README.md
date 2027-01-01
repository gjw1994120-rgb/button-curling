# Button!

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/gjw1994120-rgb/button-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/gjw1994120-rgb/button-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

Built for the [make.fun “Make the best curling game” bounty](https://make.fun/bounty/best-curling-game-20261228-2125).

A tiny curling duel that runs offline in a single HTML file. You throw the red
stones, the CPU throws yellow. Four ends, four stones each per end — land
closest to the button (the centre of the house) to score.

## How to play

- **Aim** — drag on the ice, or use the Aim slider. The dotted line previews
  the slide and the dashed ring marks where the stone should come to rest
  (collisions can still change everything).
- **Power** — the Power slider runs from a soft guard, through draw weight,
  up to takeout weight. Dragging higher up the sheet also adds power.
- **Curl** — give the stone rotation and it will bend sideways as it slows,
  just like on real ice. Positive curl bends right, negative bends left.
- **Throw** — press *Throw stone* (or Enter).
- **Sweep** — while your stone is sliding, hold *Hold to sweep*, hold Space,
  or press-and-hold on the ice. Sweeping cuts friction, so the stone runs
  farther and curls less. Time it to carry a draw into the house or to hold
  a line past a guard.

## Rules in brief

- Throws alternate. The team with the **hammer** throws last in the end.
  Score an end and the hammer passes to the other team; a blank end (nobody
  in the house) leaves the hammer where it is.
- Only the team holding the stone closest to the button scores: one point
  for every stone closer than the opponent's best stone.
- A stone that stops short of the hog line without touching another stone,
  or that slides out past a side or back line, is removed from play.
- The CPU draws, guards its shot stone, and attempts takeouts on yours — and
  it sweeps its own stones when they look like falling short.
- After four ends the higher total wins. *Restart match* starts over.

Sound effects (delivery, stone contact, sweeping, scoring) are synthesised
live with WebAudio; there are no audio files. The sound toggle is in the
side panel.

## Running it

The game itself is one self-contained file with no external resources:

- Open `game/index.html` in any modern desktop or mobile browser, or
- run the local server and visit the printed address:

```sh
node main.ts serve          # http://localhost:5173/
```

`main.ts` needs Node 22 and nothing else (no install, no build step).
Running it without arguments packages the entry: it copies `game/` and
`screenshots/` into `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes a
`dossier.json` for that directory using the vendored `buildDossier` helper
in `vendor/makefun-game.ts`.

## Project layout

- `game/index.html` — the whole game: markup, styles, physics, CPU, sound.
- `main.ts` — publish / local-server entry point.
- `vendor/makefun-game.ts` — the bounty kit's dossier builder, used as-is.
- `screenshots/` — renders of the game.

## License

MIT. You may use, copy, modify, and distribute this game, including
commercially, as long as the copyright and permission notice are kept with
it. The game is provided "as is", without warranty of any kind.
