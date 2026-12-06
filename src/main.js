import * as THREE from 'three';
import { CAMERA, COLORS, VIEW } from './config.js';
import { Input } from './input.js';
import { Starfield } from './starfield.js';
import { Ship } from './ship.js';

const STEP = 1 / 120; // Fixed simulation timestep (s).
const MAX_FRAME = 0.1; // Clamp long frames (tab switches) to avoid spiral of death.

const container = document.getElementById('app');

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(COLORS.background);

const camera = new THREE.PerspectiveCamera(
  CAMERA.fov,
  window.innerWidth / window.innerHeight,
  CAMERA.near,
  CAMERA.far,
);
camera.position.set(0, 0, CAMERA.distance);

scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(40, 80, 120);
scene.add(keyLight);

function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  // Keep the 320x240 playfield fully visible: pull back if the window is narrow.
  const halfFov = ((CAMERA.fov / 2) * Math.PI) / 180;
  const fitWidth = VIEW.width / 2 / Math.tan(halfFov) / camera.aspect;
  camera.position.z = Math.max(CAMERA.distance, fitWidth);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const input = new Input();
const starfield = new Starfield(scene);
const ship = new Ship(scene);

function update(dt) {
  starfield.update(dt);
  ship.update(dt, input);
  input.endFrame();
}

let last = performance.now();
let accumulator = 0;

function frame(now) {
  const elapsed = Math.min(MAX_FRAME, (now - last) / 1000);
  last = now;
  accumulator += elapsed;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
