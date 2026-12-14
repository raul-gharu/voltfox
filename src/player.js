import { PHYSICS, clamp } from './physics.js';

export class Player {
  constructor(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.radius = 18;
    this.reset();
  }

  reset() {
    this.x = this.spawnX;
    this.y = this.spawnY;
    this.groundSpeed = 0;
    this.vx = 0;
    this.vy = 0;
    this.angle = 0;
    this.facing = 1; // 1 = right, -1 = left
  }

  update(input, tilemap) {
    if (input.reset) {
      this.reset();
      return;
    }

    // 1. Apply slope gravity (positive sin(angle) = downhill to the right)
    this.groundSpeed += PHYSICS.SLOPE_FACTOR * Math.sin(this.angle);

    // 2. Apply player input (acceleration, braking, or friction)
    if (input.left && !input.right) {
      this.facing = -1;
      if (this.groundSpeed > 0) {
        this.groundSpeed -= PHYSICS.DECEL;
        if (this.groundSpeed < 0) this.groundSpeed = -0.5;
      } else if (this.groundSpeed > -PHYSICS.TOP_SPEED) {
        this.groundSpeed = Math.max(this.groundSpeed - PHYSICS.ACCEL, -PHYSICS.TOP_SPEED);
      }
    } else if (input.right && !input.left) {
      this.facing = 1;
      if (this.groundSpeed < 0) {
        this.groundSpeed += PHYSICS.DECEL;
        if (this.groundSpeed > 0) this.groundSpeed = 0.5;
      } else if (this.groundSpeed < PHYSICS.TOP_SPEED) {
        this.groundSpeed = Math.min(this.groundSpeed + PHYSICS.ACCEL, PHYSICS.TOP_SPEED);
      }
    } else {
      // Natural friction when coasting
      const drag = Math.min(Math.abs(this.groundSpeed), PHYSICS.FRICTION);
      this.groundSpeed -= drag * Math.sign(this.groundSpeed);
    }

    this.groundSpeed = clamp(this.groundSpeed, -PHYSICS.MAX_SPEED, PHYSICS.MAX_SPEED);

    // 3. Convert ground speed into X/Y velocity along the slope
    this.vx = this.groundSpeed * Math.cos(this.angle);
    this.vy = this.groundSpeed * Math.sin(this.angle);

    this.x = clamp(this.x + this.vx, this.radius, tilemap.worldWidth - this.radius);

    // 4. Snap to terrain height and update slope angle
    const ground = tilemap.getGroundAt(this.x);
    this.y = ground.y - this.radius;
    this.angle = ground.angle;
  }

  draw(ctx, camera) {
    ctx.save();
    ctx.translate(this.x - camera.x, this.y - camera.y);
    ctx.rotate(this.angle);

    // Kestrel placeholder body (amber courier fox)
    ctx.fillStyle = '#ff8c2b';
    ctx.fillRect(-14, -18, 28, 28);

    // Fox ears
    ctx.beginPath();
    ctx.moveTo(-12, -18);
    ctx.lineTo(-6, -28);
    ctx.lineTo(-1, -18);
    ctx.moveTo(1, -18);
    ctx.lineTo(6, -28);
    ctx.lineTo(12, -18);
    ctx.fill();

    // Magnetic boots (cyan)
    ctx.fillStyle = '#38e8ff';
    ctx.fillRect(-12, 10, 10, 8);
    ctx.fillRect(2, 10, 10, 8);

    // Facing visor indicator
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(this.facing > 0 ? 4 : -10, -11, 6, 4);

    ctx.restore();
  }
}
