import { clamp } from './physics.js';

export class Camera {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.x = 0;
    this.y = 0;
  }

  update(player, tilemap) {
    const targetX = player.x - this.width * 0.35;
    const targetY = player.y - this.height * 0.6;

    // Smoothly interpolate toward target
    this.x += (targetX - this.x) * 0.12;
    this.y += (targetY - this.y) * 0.12;

    this.x = clamp(this.x, 0, Math.max(0, tilemap.worldWidth - this.width));
  }
}
