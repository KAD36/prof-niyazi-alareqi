import { drawAxis } from './axis';

export interface PlotCtx {
  ctx: CanvasRenderingContext2D;
  leftCx: number;
  leftCy: number;
  ox: number;
  oy: number;
  aw: number;
  ah: number;
  animStage: number;
}

export function drawBimevoxPlot({ ctx, leftCx, leftCy, ox, oy, aw, ah, animStage }: PlotCtx) {
  const slabOffset = 46;
  const spread = 32 + animStage * 6;
  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(leftCx - 64, leftCy - slabOffset);
  ctx.lineTo(leftCx + 64, leftCy - slabOffset);
  ctx.moveTo(leftCx - 64, leftCy + slabOffset);
  ctx.lineTo(leftCx + 64, leftCy + slabOffset);
  ctx.stroke();

  const pts = [
    [leftCx, leftCy - 30],
    [leftCx + spread, leftCy],
    [leftCx, leftCy + 30],
    [leftCx - spread, leftCy],
  ];
  ctx.fillStyle = 'rgba(23, 59, 107, 0.07)';
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  pts.forEach(([px, py], idx) => {
    const isVac = idx === 0 && animStage > 0.5;
    ctx.fillStyle = isVac ? '#FFFFFF' : '#8F351A';
    ctx.beginPath();
    ctx.arc(px, py, 4.2, 0, Math.PI * 2);
    ctx.fill();
    if (isVac) {
      ctx.strokeStyle = '#8F351A';
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });

  ctx.fillStyle = '#173B6B';
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('[Bi₂O₂]²⁺ slab', leftCx, leftCy - slabOffset - 9);
  ctx.fillText('γ-VO₄₋₆ sheet', leftCx, leftCy + slabOffset + 16);

  drawAxis(ctx, ox, oy, aw, ah, "Z' (kΩ·cm)", "-Z'' (kΩ·cm)");
  const baseY = oy + ah;
  const rRef = Math.min(aw * 0.38, ah * 0.74);
  const rAct = rRef * (1 - animStage * 0.22);
  const rStart = ox + 16;

  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const theta = Math.PI - (i / 40) * Math.PI;
    const px = rStart + rRef + Math.cos(theta) * rRef;
    const py = baseY - Math.sin(theta) * (rRef * 0.88);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const theta = Math.PI - (i / 48) * Math.PI;
    const px = rStart + rAct + Math.cos(theta) * rAct;
    const py = baseY - Math.sin(theta) * (rAct * 0.84);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  const spikeStart = rStart + rAct * 2;
  const tail = Math.min(aw - (rStart - ox + rAct * 2) - 10, 52);
  if (tail > 10) ctx.lineTo(spikeStart + tail, baseY - tail * 0.88);
  ctx.stroke();

  ctx.fillStyle = '#8F351A';
  ctx.beginPath();
  ctx.arc(spikeStart, baseY, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'end';
  ctx.fillText('R_b+gb', spikeStart - 8, baseY - 12);

  ctx.fillStyle = '#55616D';
  ctx.textAlign = 'end';
  ctx.fillText('Dashed: α-Bi₄V₂O₁₁ ref.', ox + aw - 4, oy + 12);
}
