# 🥌 Button! — Curling

An original, complete top-down curling game in a single static HTML file.
No dependencies, no build step, no network requests — it plays fully
offline in a desktop browser.

![Sweeping a draw into the house](screenshots/01-sweeping-draw.jpg)

## Play

- Open `game/index.html` in any desktop browser, **or**
- run `node main.ts serve` (Node 22+) and visit <http://localhost:3000>, **or**
- run `node main.ts` to hand in: it copies `game/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-game.ts`, copied unchanged from the official kit).

## How to play

You are **red**, the CPU is **yellow**. A match is **4 ends**, 6 stones per
side per end.

1. **Aim** — move the mouse; the dotted line previews the stone's path
   including curl. Press **A** / **D** (or the buttons) to choose curl
   direction: the stone bends that way as it slows.
2. **Throw** — hold the mouse button (or **Space**) to charge the power
   meter, release to deliver. The meter is zoned by weight: guard, draw,
   hit / takeout.
3. **Sweep** — while your stone slides, hold the mouse button (or **S**) to
   sweep in front of it. Sweeping cuts friction and curl, so the stone runs
   farther and straighter — and leaves a visible brush trail on the ice.
4. **Score** — after all 12 stones, the team with the stone closest to the
   button scores one point for every stone nearer than the opponent's best.
   Only stones in the house count.
5. **Hammer** — the team that did not score throws last next end (the
   hammer); a blank end keeps the hammer where it is. The HUD always shows
   the end, the score, who holds the hammer, and stones remaining.

Rules honoured: stones that stop short of the far hog line without touching
another stone are removed, as are stones crossing the back line or a side
line. Stone-on-stone collisions are near-elastic, so takeouts, hit-and-rolls
and guards all work. The CPU reads the house: it draws to the button,
guards its shot stone, and plays takeout weight when you sit shot.

Extras: synthesised sound (stone rumble, collision clack, sweeping, score
chime — **M** to mute), 2× fast-forward (**F**), restart (**R**).

## Screenshots

| | |
|---|---|
| ![Sweeping](screenshots/01-sweeping-draw.jpg) | ![Aiming and power](screenshots/02-aiming-power.jpg) |
| ![Takeout, final end](screenshots/03-takeout-final-end.jpg) | ![End scored](screenshots/04-end-scored.jpg) |

Screenshots are real renders of the game (deterministic demo poses via
`game/index.html?demo=1` … `?demo=4`).

## Tech

- `game/index.html` — the whole game: canvas rendering, custom physics
  (friction, curl, sweeping, collisions), CPU opponent, WebAudio sound.
  Zero external assets or requests.
- `main.ts` — Node 22 entry point: hands in `game/` + `screenshots/` + `dossier.json` (via `vendor/makefun-game.ts`); `serve` runs a local static server.
- `screenshots/` — 1280×800 captures of the running game.

## License

MIT — see [LICENSE](LICENSE).
