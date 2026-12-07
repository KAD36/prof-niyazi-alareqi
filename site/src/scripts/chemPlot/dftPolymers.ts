import { drawAxis } from './axis';
import type { PlotCtx } from './bimevox';

export function drawDftPlot({ ctx, leftCx, leftCy, ox, oy, aw, ah, animStage }: PlotCtx) {
  const rRing = 44;
  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i <= 6; i++) {
    const ang = (i * Math.PI) / 3 + animStage * 0.15;
    const px = leftCx + Math.cos(ang) * rRing;
    const py = leftCy + Math.sin(ang) * rRing;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.fillStyle = '#8F351A';
  ctx.beginPath();
  ctx.arc(leftCx, leftCy, 6 + animStage, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#173B6B';
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('Cefepime–HSA Complex', leftCx, leftCy + 68);

  drawAxis(ctx, ox, oy, aw, ah, 'Orbital State', 'Energy (eV)');
  const gap = 82 - animStage * 12;
  const mid = oy + ah * 0.5;
  const homoY = mid + gap / 2;
  const lumoY = mid - gap / 2;
  const barL = ox + 36;
  const barR = ox + aw - 36;

  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(barL, homoY);
  ctx.lineTo(barR, homoY);
  ctx.stroke();

  ctx.strokeStyle = '#8F351A';
  ctx.beginPath();
  ctx.moveTo(barL, lumoY);
  ctx.lineTo(barR, lumoY);
  ctx.stroke();

  const arrowX = (barL + barR) / 2;
  ctx.strokeStyle = '#121820';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(arrowX, homoY);
  ctx.lineTo(arrowX, lumoY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#173B6B';
  ctx.textAlign = 'start';
  ctx.fillText('HOMO', barL, homoY + 13);
  ctx.fillStyle = '#8F351A';
  ctx.fillText('LUMO', barL, lumoY - 6);
  ctx.fillStyle = '#121820';
  ctx.fillText(`ΔE = ${(4.1 - animStage * 0.35).toFixed(2)} eV`, arrowX + 10, mid + 4);
}

export function drawPolymerPlot({ ctx, leftCx, leftCy, ox, oy, aw, ah, animStage }: PlotCtx) {
  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 1.8;
  for (let row = -1; row <= 1; row++) {
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const px = leftCx - 58 + k * 9.5;
      const py = leftCy + row * 24 + (k % 2 === 0 ? -7 : 7);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.fillStyle = '#8F351A';
  ctx.beginPath();
  ctx.arc(leftCx, leftCy, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#173B6B';
  ctx.font = '600 10.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('γ-Crosslinked Polyolefin', leftCx, leftCy + 56);

  drawAxis(ctx, ox, oy, aw, ah, 'T (°C)', 'DSC Heat Flow');
  const midY = oy + ah * 0.45;
  const peakPos = 0.45 + animStage * 0.1;

  ctx.strokeStyle = '#173B6B';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    const px = ox + 8 + t * (aw - 20);
    const endo = Math.exp(-Math.pow((t - peakPos) / 0.08, 2)) * (ah * 0.36);
    const py = midY + endo;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const peakPx = ox + 8 + peakPos * (aw - 20);
  ctx.fillStyle = '#8F351A';
  ctx.beginPath();
  ctx.arc(peakPx, midY + ah * 0.36, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'end';
  ctx.fillText(`Tm shift +${Math.round(animStage * 8)}°C`, peakPx - 8, midY + ah * 0.32);
}
