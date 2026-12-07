import { drawAxis } from './axis';
import type { PlotCtx } from './bimevox';

export function drawPhotocatalysisPlot({ ctx, leftCx, leftCy, ox, oy, aw, ah, animStage }: PlotCtx) {
  const rTrack = 24 + animStage * 6;
  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.ellipse(leftCx, leftCy - 44, rTrack, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(leftCx, leftCy + 44, rTrack, 10, 0, 0, Math.PI * 2);
  ctx.moveTo(leftCx - rTrack, leftCy - 44);
  ctx.lineTo(leftCx - rTrack, leftCy + 44);
  ctx.moveTo(leftCx + rTrack, leftCy - 44);
  ctx.lineTo(leftCx + rTrack, leftCy + 44);
  ctx.stroke();

  ctx.strokeStyle = '#8F351A';
  ctx.lineWidth = 1.7;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(leftCx, leftCy - 66);
  ctx.lineTo(leftCx, leftCy + 66);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#173B6B';
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SHI latent core (Bi₂VO₅.₅)', leftCx, leftCy + 78);

  drawAxis(ctx, ox, oy, aw, ah, 'hν (eV)', '(αhν)²');
  const baseY = oy + ah;
  const egPos = ox + aw * (0.58 - animStage * 0.06);

  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  for (let i = 0; i <= 50; i++) {
    const t = i / 50;
    const px = ox + 8 + t * (aw - 24);
    const edge = Math.max(0, t - (0.52 - animStage * 0.06));
    const py = baseY - Math.pow(edge, 1.35) * ah * 1.9;
    if (i === 0) ctx.moveTo(px, Math.max(oy + 8, py));
    else ctx.lineTo(px, Math.max(oy + 8, py));
  }
  ctx.stroke();

  ctx.strokeStyle = '#8F351A';
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(egPos, baseY);
  ctx.lineTo(ox + aw * 0.9, oy + 14);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#8F351A';
  ctx.beginPath();
  ctx.arc(egPos, baseY, 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'end';
  ctx.fillText(`Eg ≈ ${(2.42 - animStage * 0.14).toFixed(2)} eV`, egPos - 8, baseY - 12);
}
