export function drawAxis(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  aw: number,
  ah: number,
  xLabel: string,
  yLabel: string
) {
  ctx.strokeStyle = 'rgba(217, 211, 199, 0.52)';
  ctx.lineWidth = 0.85;
  for (let i = 1; i <= 5; i++) {
    const x = ox + (aw / 5) * i;
    ctx.beginPath();
    ctx.moveTo(x, oy);
    ctx.lineTo(x, oy + ah);
    ctx.stroke();
  }
  for (let j = 0; j < 4; j++) {
    const y = oy + (ah / 4) * j;
    ctx.beginPath();
    ctx.moveTo(ox, y);
    ctx.lineTo(ox + aw, y);
    ctx.stroke();
  }

  ctx.strokeStyle = '#121820';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(ox, oy + ah);
  ctx.lineTo(ox + aw, oy + ah);
  ctx.stroke();

  ctx.fillStyle = '#4B5563';
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'end';
  ctx.fillText(xLabel, ox + aw, oy + ah + 15);
  ctx.textAlign = 'start';
  ctx.fillText(yLabel, ox + 6, oy + 11);
}
