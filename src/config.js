// Central tuning constants for the 3D remake.
// World units match the original SNES pixel space: the playfield is 320x240.

export const VIEW = { width: 320, height: 240 };

export const CAMERA = {
  fov: 50,
  near: 1,
  far: 1000,
  // Distance at which a 240-unit-tall frustum exactly fills the view.
  get distance() {
    return VIEW.height / 2 / Math.tan(((this.fov / 2) * Math.PI) / 180);
  },
};

export const COLORS = {
  background: 0x04040c,
  starTints: [0xffffff, 0x8898c8, 0x485888],
};

// Ported from v1.0.0 player tuning.
export const PLAYER = {
  speed: 150,
  marginX: 8,
  minY: -VIEW.height / 2 + 20,
  maxY: VIEW.height / 2 - 10,
  spawnY: -VIEW.height / 2 + 24,
};
