# The Lighthouse Keeper's Last Light

[![Make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Make.fun Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/oliversmith74928-oss/point-and-click-game-20261207/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Make.fun Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/oliversmith74928-oss/point-and-click-game-20261207/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

An original point and click adventure game, built for the
[Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000)
bounty on make.fun. It plays offline in a desktop browser from static files, with no
network request and no vendored library — every scene is painted in code.

## The story

Keeper Maren's lighthouse lamp has gone dark and dawn is coming. With her cat Brine
supervising from the windowsill, she must find the brass key, fill the lamp with oil,
and light it with candle and flint before the ships reach the reef.

## How to play

- **Mouse:** click a glowing hotspot and Maren walks over and uses it at once.
  Hovering names what answers back; selecting an inventory item changes the verb.
- **Keyboard:** `Tab` cycles hotspots, `Enter` uses the highlighted one, `1`–`4`
  selects an inventory item, `U` uses the selected item, `Esc` closes dialogue.
- **The puzzle chain** (solved from the story, not by combining everything):
  take the **Brass Key** → unlock the **Lamp-Room Door** → fill the lamp with the
  **Oil Can** → light it with the **Lit Candle** (candle + flint striker).
  Brine the cat remembers what you did, and says so.

## Run it

```sh
node --version   # 22.18 or later
```

Serve `game/` with any static server and open `game/index.html`, for example:

```sh
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080 in desktop Chrome.

## Layout

- `game/index.html` — canvas stage, dialogue bar and inventory strip
- `game/style.css` — dusk palette and HUD styling
- `game/src/main.js` — boot, game loop, mouse and keyboard input, walking
- `game/src/scene.js` — paints the seascape: sky, stars, moon, sea, cliffs, cottage, lighthouse
- `game/src/character.js` — keeper Maren and her cat Brine
- `game/src/hotspots.js` — the three usable hotspots, their glow and labels
- `game/src/dialogue.js` — what Maren and Brine say; Brine remembers
- `game/src/inventory.js` — Maren's satchel, starting with two objects
- `game/src/puzzle.js` — the puzzle chain and the win
- `game/src/audio.js` — procedural WebAudio sounds, no sound files
- `game/src/shots.js` — screenshot presets (`?shot=start|mid|end`) for the maker's own screenshots
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — three screenshots of the game itself, the first by name the cover

## License

MIT — see [LICENSE](LICENSE).
