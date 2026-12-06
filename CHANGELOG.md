# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-06

### Added

- Initial release of Stellar Guardian, a single-file browser space shooter in
  classic Super Nintendo style.
- Authentic 320×240 SNES-resolution rendering with pixel-perfect integer
  upscaling and a CRT scanline overlay.
- Pixel-art player ship, three enemy types (grunts, weavers, asteroids), and a
  procedurally drawn end-of-level boss with three attack patterns.
- Endless escalating levels with "WARNING!!" boss encounters and scaling
  difficulty.
- Power-up drops: weapon spread upgrade (`P`), rapid fire (`R`), and extra
  smart bombs (`B`).
- Smart bombs that clear enemy fire and damage all on-screen threats.
- Synthesized chiptune music loop and retro sound effects via the Web Audio API.
- Lives system with respawn invincibility, screen shake, particle explosions,
  pause, mute, and persistent high score via `localStorage`.
