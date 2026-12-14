import { Input } from './input.js';
import { Tilemap } from './tilemap.js';
import { Player } from './player.js';
import { Camera } from './camera.js';
import { UI } from './ui.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const input = new Input();
const tilemap = new Tilemap();
const player = new Player(120, 400);
const camera = new Camera(canvas.width, canvas.height);
const ui = new UI();

// Fixed 60 FPS timestep
const FIXED_DT = 1000 / 60;
let lastTime = performance.now();
let accumulator = 0;

function update() {
  player.update(input, tilemap);
  camera.update(player, tilemap);
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  tilemap.draw(ctx, camera);
  player.draw(ctx, camera);
  ui.draw(ctx, player);
}

function loop(now) {
  const frameTime = Math.min(now - lastTime, 100); // Cap spiral of death
  lastTime = now;
  accumulator += frameTime;

  while (accumulator >= FIXED_DT) {
    update();
    accumulator -= FIXED_DT;
  }

  render();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
