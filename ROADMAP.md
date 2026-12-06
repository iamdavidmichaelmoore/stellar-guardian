# Stellar Guardian 3D — Remake Roadmap

Goal: re-imagine the single-file SNES-style shooter as a **full 3D browser game**
built on [three.js](https://threejs.org), while preserving the original feel:
Gradius-style vertical scrolling, three enemy archetypes, a three-phase boss,
power-ups, lives/weapon-downgrade rules, and live-synthesized chiptune audio.

The legacy v1.0.0 single-file game remains available from git history and the
`v1.0.0` tag.

---

## Working agreements (CI/CD)

- **Never work directly on `main`.** All changes land through a branch + pull request.
- Every PR must pass CI before merge: **ESLint**, **Prettier format check**, and a
  **production build** (`vite build`). These are the required status checks.
- `main` is a protected branch: no force pushes, PRs required, required checks must
  pass (branch protection is enabled in repo settings; CI workflows ship with M0).
- Deploys: `dist/` is published to GitHub Pages by GitHub Actions on every push to
  `main`.
- Commit style: [Conventional Commits](https://www.conventionalcommits.org)
  (`feat:`, `fix:`, `chore:`, `docs:`, `ci:`, …).
- One milestone = one or more focused PRs; each PR leaves the game in a working state.

---

## Milestones

### M0 — Project foundation _(this PR series)_

- Vite + three.js project scaffold (ES modules, no legacy single-file entrypoint).
- ESLint 9 flat config + Prettier.
- GitHub Actions: `ci.yml` (lint → format check → build) on every PR to `main` and
  push to `main`; `pages.yml` deploys `dist/` to GitHub Pages.
- Enable branch protection on `main` (required checks = CI job).

**Acceptance:** `npm run dev` serves the app; CI green on PRs; pushing to `main`
publishes a Pages build; `main` rejects direct pushes and PRs with failing checks.

### M1 — Engine core

- Fixed-timestep game loop (accumulator + interpolation) decoupled from render.
- Module layout: `config`, `input`, `audio`, `scene`, entity systems.
- Input manager: keyboard (WASD/arrows/Z/X/P/M/Enter) + Gamepad API stub.
- Scene bootstrap: perspective camera framing a 320×240-unit playfield, resize &
  devicePixelRatio handling, lighting rig.
- Unit tests (Vitest) for pure logic modules (movement math, level progression).

**Acceptance:** placeholder ship flies responsively at any refresh rate/window size;
lint/build/test green.

### M2 — World & visuals (the "3D-ification")

- 3D parallax starfield (`THREE.Points`, depth-layered) + shader nebula background.
- **Pixel-voxel sprites**: existing pixel-map sprite data extruded into instanced
  block meshes, preserving SNES identity in 3D (player, grunt, weaver, rock).
- Low-poly boss model built procedurally; pulsing core, blinking lights.
- Materials/lighting pass: emissive bullets, toon-ish shading, engine glow.

**Acceptance:** every original entity has a 3D counterpart that reads clearly at a
glance; frame time budget met on integrated graphics.

### M3 — Gameplay port

- Player: movement on the play plane, bounds, 4-level spread fire, smart bomb,
  respawn invincibility + weapon downgrade, lives.
- Bullets: object pooling + `InstancedMesh` for player/enemy fire and debris.
- Enemy AI: grunts (sine weave), weavers (patrol + aimed shots), rocks (tanky
  drifters); spawn tables and level escalation ported 1:1 from v1.0.0 constants.
- Boss: 3 rotating attack patterns (aimed triple / fan / cannon rain), HP bar,
  multi-explosion death sequence.
- Power-ups (P/R/B) with drop rates; collisions via play-plane distances.
- Score, hiscore (`localStorage`), level banners.

**Acceptance:** a full level + boss can be played start-to-finish with the same
rules and pacing as v1.0.0 (spot-checked against original constants).

### M4 — Juice & post-processing

- `EffectComposer` + UnrealBloom pass (neon bullets/explosions), optional CRT
  scanline/vignette toggle.
- GPU particle explosions (pooled `Points` system) replacing per-particle sprites;
  thruster trails, hit sparks, bomb shockwave.
- Camera shake & hit-flash; title / pause / game-over screens; DOM HUD overlay
  (score, lives, bombs, weapon level, boss bar).

**Acceptance:** deaths, bombs and boss kills feel _better_ than v1.0.0; bloom/CRT
toggles default sensibly and hold 60fps.

### M5 — Audio & input polish

- Port the Web Audio chiptune scheduler (Am–F–C–G loop) + SFX bank to an `audio`
  module; music/SFX mute, pause ducking.
- Full Gamepad API support; touch controls (virtual stick + fire/bomb) for mobile.
- Settings persisted in `localStorage` (mute, CRT toggle, sensitivity).

**Acceptance:** playable with keyboard, gamepad, or touch; audio never blocks the
main thread.

### M6 — Release & performance

- Performance pass: draw-call audit (instancing everywhere it counts), DPR caps,
  mobile QA.
- README/CHANGELOG rewritten for the 3D remake; versioned Pages deploy.
- Bug triage against the parity checklist from M3.

**Acceptance:** `v2.0.0` tag, Pages deploy green, README documents controls and
architecture.

---

## Explicit non-goals (for now)

- Server-side anything (leaderboards, accounts) — hiscore stays local.
- Rewriting gameplay design: this is a remake, not a redesign. Mechanics port 1:1;
  only presentation goes 3D.
