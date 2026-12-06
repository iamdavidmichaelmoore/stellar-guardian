import * as THREE from 'three';
import { PLAYER, VIEW } from './config.js';

// The player ship: the original v1.0.0 pixel map extruded into voxel blocks.
const PIXEL_MAP = [
  '.....W.....',
  '....WCW....',
  '....WCW....',
  '...WWCWW...',
  '..WWCYCWW..',
  '.WWWCCCWWW.',
  'WCW.WCW.WCW',
  'WCW.WYY.WCW',
  'WCW..W..WCW',
  '.C....W...C',
];

const PALETTE = { W: 0xf8f8f8, C: 0x40b0f8, Y: 0xf8d038 };

export class Ship {
  constructor(scene) {
    this.group = new THREE.Group();
    this.velocity = { x: 0, y: 0 };

    const blocks = [];
    PIXEL_MAP.forEach((row, r) => {
      [...row].forEach((ch, c) => {
        if (ch !== '.' && PALETTE[ch]) blocks.push({ ch, r, c });
      });
    });

    const rows = PIXEL_MAP.length;
    const cols = PIXEL_MAP[0].length;
    const geometry = new THREE.BoxGeometry(1, 1, 1.4);
    const material = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.25 });
    const mesh = new THREE.InstancedMesh(geometry, material, blocks.length);

    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();
    blocks.forEach((block, i) => {
      const x = block.c - (cols - 1) / 2;
      const y = (rows - 1) / 2 - block.r;
      matrix.makeTranslation(x, y, 0);
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, color.setHex(PALETTE[block.ch]));
    });

    this.group.add(mesh);
    this.group.position.y = PLAYER.spawnY;
    scene.add(this.group);
  }

  update(dt, input) {
    let dx = 0;
    let dy = 0;
    if (input.isHeld('ArrowLeft', 'KeyA')) dx -= 1;
    if (input.isHeld('ArrowRight', 'KeyD')) dx += 1;
    if (input.isHeld('ArrowUp', 'KeyW')) dy += 1;
    if (input.isHeld('ArrowDown', 'KeyS')) dy -= 1;
    if (dx !== 0 && dy !== 0) {
      dx *= 0.7071;
      dy *= 0.7071;
    }

    const pos = this.group.position;
    pos.x = THREE.MathUtils.clamp(
      pos.x + dx * PLAYER.speed * dt,
      -VIEW.width / 2 + PLAYER.marginX,
      VIEW.width / 2 - PLAYER.marginX,
    );
    pos.y = THREE.MathUtils.clamp(pos.y + dy * PLAYER.speed * dt, PLAYER.minY, PLAYER.maxY);

    // Bank into turns for a bit of 3D life.
    const targetRoll = -dx * 0.45;
    this.group.rotation.z += (targetRoll - this.group.rotation.z) * Math.min(1, dt * 12);
  }

  dispose(scene) {
    scene.remove(this.group);
    this.group.traverse((obj) => {
      if (obj.isMesh) {
        obj.geometry.dispose();
        obj.material.dispose();
      }
    });
  }
}
