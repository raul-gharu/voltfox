export class UI {
  draw(ctx, player) {
    const deg = ((player.angle * 180) / Math.PI).toFixed(1);
    const speed = player.groundSpeed.toFixed(2);

    ctx.fillStyle = 'rgba(9, 13, 26, 0.72)';
    ctx.fillRect(14, 14, 250, 84);

    ctx.fillStyle = '#38e8ff';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('VOLTFOX — STEP 2', 26, 36);

    ctx.fillStyle = '#e6edf7';
    ctx.font = '13px monospace';
    ctx.fillText(`Ground Speed: ${speed} px/f`, 26, 58);
    ctx.fillText(`Slope Angle:  ${deg}°`, 26, 78);

    ctx.fillStyle = '#9fb2d4';
    ctx.fillText('Controls: A/D or Arrows to run | R to reset', 16, 524);
  }
}
