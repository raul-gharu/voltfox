// Piecewise terrain points: [x, y] in world pixels (y increases downward)
const TERRAIN_POINTS = [
  [0, 420],
  [450, 420],     // Flat start
  [750, 340],     // Gentle uphill
  [1050, 340],    // Mid plateau
  [1400, 480],    // Steep downhill (gain momentum here)
  [1750, 480],    // Canal valley floor
  [2050, 310],    // Steep uphill (test slope slowdown)
  [2350, 310],    // High overlook
  [2750, 430],    // Long downhill run
  [3400, 430]     // Flat finish
];

export class Tilemap {
  constructor() {
    this.points = TERRAIN_POINTS;
    this.worldWidth = TERRAIN_POINTS[TERRAIN_POINTS.length - 1][0];
  }

  // Returns ground Y and surface angle (radians) at any world X
  getGroundAt(x) {
    const clampedX = Math.max(0, Math.min(this.worldWidth - 1, x));

    for (let i = 0; i < this.points.length - 1; i++) {
      const [x1, y1] = this.points[i];
      const [x2, y2] = this.points[i + 1];

      if (clampedX >= x1 && clampedX <= x2) {
        const t = (clampedX - x1) / (x2 - x1);
        const y = y1 + (y2 - y1) * t;
        const angle = Math.atan2(y2 - y1, x2 - x1);
        return { y, angle };
      }
    }

    return { y: 420, angle: 0 };
  }

  draw(ctx, camera) {
    // Dusk sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, camera.height);
    sky.addColorStop(0, '#0b1026');
    sky.addColorStop(1, '#1d2b53');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, camera.width, camera.height);

    // Terrain fill
    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    ctx.beginPath();
    ctx.moveTo(this.points[0][0], this.points[0][1]);
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i][0], this.points[i][1]);
    }
    ctx.lineTo(this.worldWidth, camera.y + camera.height + 300);
    ctx.lineTo(0, camera.y + camera.height + 300);
    ctx.closePath();

    ctx.fillStyle = '#162038';
    ctx.fill();

    // Glowing neon top rail
    ctx.beginPath();
    ctx.moveTo(this.points[0][0], this.points[0][1]);
    for (let i = 1; i < this.points.length; i++) {
      ctx.lineTo(this.points[i][0], this.points[i][1]);
    }
    ctx.strokeStyle = '#38e8ff';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.restore();
  }
}
