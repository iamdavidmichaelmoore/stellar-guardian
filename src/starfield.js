import * as THREE from 'three';
import { VIEW, COLORS } from './config.js';

// Depth-layered parallax starfield rendered as a single THREE.Points cloud.
export class Starfield {
  constructor(scene, count = 240) {
    this.count = count;
    this.speeds = new Float32Array(count);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const tint = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * VIEW.width;
      positions[i * 3 + 1] = (Math.random() - 0.5) * VIEW.height;
      // Spread stars behind the play plane for parallax depth.
      positions[i * 3 + 2] = -30 - Math.random() * 240;
      this.speeds[i] = 20 + Math.random() * 90;

      tint.setHex(COLORS.starTints[i % COLORS.starTints.length]);
      colors[i * 3] = tint.r;
      colors[i * 3 + 1] = tint.g;
      colors[i * 3 + 2] = tint.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.9,
    });

    this.points = new THREE.Points(geometry, material);
    scene.add(this.points);
  }

  update(dt) {
    const positions = this.points.geometry.attributes.position;
    const half = VIEW.height / 2;
    for (let i = 0; i < this.count; i += 1) {
      let y = positions.getY(i) - this.speeds[i] * dt;
      if (y < -half) {
        y += VIEW.height;
        positions.setX(i, (Math.random() - 0.5) * VIEW.width);
      }
      positions.setY(i, y);
    }
    positions.needsUpdate = true;
  }

  dispose(scene) {
    scene.remove(this.points);
    this.points.geometry.dispose();
    this.points.material.dispose();
  }
}
