# Stellar Guardian

> [!IMPORTANT]
> **v2.0.0 (3D remake) is in progress.** The repository is being converted to a
> three.js project; see [ROADMAP.md](ROADMAP.md) for the plan. The original
> single-file v1.0.0 game remains available at the [`v1.0.0` tag][v1] and in git
> history.

[v1]: https://github.com/iamdavidmichaelmoore/stellar-guardian/tree/v1.0.0

## Legacy version (v1.0.0)

A Super Nintendo style 2-D space shooter that runs entirely in the browser.
Everything lives in a single HTML file with zero dependencies — authentic
320×240 SNES resolution, pixel-art sprites drawn at runtime, CRT scanlines,
and chiptune music/sound effects synthesized live with the Web Audio API.

> [!NOTE]
> No build step, no server, no install. Download `index.html` and open it in
> any modern browser to play.

## Play Online

With GitHub Pages enabled on this repository (`Settings` → `Pages` →
deploy from `main` branch), the game is available at:

```
https://iamdavidmichaelmoore.github.io/stellar-guardian/
```

## Controls

| Key                 | Action                                                          |
| ------------------- | --------------------------------------------------------------- |
| Arrow keys / `WASD` | Move                                                            |
| `Z` / `Space`       | Fire (hold for auto-fire)                                       |
| `X`                 | Smart bomb — clears enemy fire and damages everything on screen |
| `P`                 | Pause                                                           |
| `M`                 | Mute                                                            |
| `Enter`             | Start / retry                                                   |

## Gameplay

- Gradius-style vertical scrolling shooter with a parallax three-layer starfield.
- Three enemy types: fast grunts, aimed-fire patrol weavers, and tanky asteroids.
- A boss fight at the end of every level with three rotating attack patterns,
  a health bar, and a multi-explosion death sequence.
- Endless escalating levels — more enemies, faster bullets each round.
- Lives system with respawn invincibility; dying downgrades your weapon by one level.
- Persistent high score stored in `localStorage`.

### Power-ups

Dropped by destroyed enemies:

| Pickup | Effect                           |
| ------ | -------------------------------- |
| `P`    | Weapon spread upgrade (4 levels) |
| `R`    | Rapid fire for 8 seconds         |
| `B`    | Extra smart bomb                 |

## Technical Notes

- **Video:** renders to a 320×240 canvas (the real SNES resolution), upscaled
  with nearest-neighbour scaling and a scanline overlay for a CRT feel.
- **Sprites:** defined as pixel maps in the source and rasterized to offscreen
  canvases at startup; the boss is drawn procedurally.
- **Audio:** square/triangle/noise oscillators scheduled through the Web Audio
  API — including a looping Am–F–C–G chiptune driven by a look-ahead scheduler.
- **Game loop:** `requestAnimationFrame` with delta-time updates, screen shake,
  particle explosions, and sprite-blink invincibility frames.

## Development (v2.x)

The 3D remake uses [Vite](https://vite.dev) + [three.js](https://threejs.org):

```sh
npm install
npm run dev      # local dev server
npm run lint     # ESLint
npm run build    # production build -> dist/
```

All changes go through branches and pull requests; CI (lint, format check, build)
is the merge gate. Pushes to `main` deploy to GitHub Pages via Actions.
See [ROADMAP.md](ROADMAP.md) for milestones.

## Project Layout

```
src/                 Game source (v2.x, three.js)
index.html           Vite entrypoint
.github/workflows/   CI + Pages deploy workflows
CHANGELOG.md         Release history
README.md            This file
```
