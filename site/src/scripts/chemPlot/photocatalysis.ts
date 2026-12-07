import {
  drawAxis,
  drawHoverInspector,
  drawLegend,
  drawPanelChrome,
  type PlotCtx,
  type PlotPoint,
} from './axis';

export function drawPhotocatalysisPlot(p: PlotCtx): void {
  const { ctx, leftCx, leftCy, leftW, leftH, ox, oy, aw, ah, animStage } = p;
  const amber = '#945B12';
  const violet = '#51316E';
  const cobalt = '#173B6B';

  drawPanelChrome(
    p,
    { en: 'SHI TRACK & PHOTON hν', ar: 'المسار الأيوني والتحفيز' },
    { en: 'OPTICAL TAUC BANDGAP', ar: 'منحنى تاوك لفجوة الطاقة' },
    amber
  );

  // Left Schematic: SHI Latent Track Cylinder + Visible-light hν excitation
  const sc = Math.min(leftW / 240, (leftH - 36) / 165, 1.08);
  const cy = leftCy + 6;
  const rTrack = (20 + Math.min(1, animStage) * 4) * sc;
  const cylH = 42 * sc;

  ctx.save();
  // Crystal matrix silhouette
  ctx.fillStyle = 'rgba(23, 59, 107, 0.06)';
  ctx.strokeStyle = 'rgba(23, 59, 107, 0.28)';
  ctx.lineWidth = 1;
  ctx.fillRect(leftCx - 64 * sc, cy - cylH + 6 * sc, 128 * sc, (cylH - 6 * sc) * 2);
  ctx.strokeRect(leftCx - 64 * sc, cy - cylH + 6 * sc, 128 * sc, (cylH - 6 * sc) * 2);

  // Cylindrical latent track core (violet #51316E)
  ctx.fillStyle = 'rgba(81, 49, 110, 0.14)';
  ctx.fillRect(leftCx - rTrack, cy - cylH, rTrack * 2, cylH * 2);
  ctx.strokeStyle = violet;
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.ellipse(leftCx, cy - cylH, rTrack, 8 * sc, 0, 0, Math.PI * 2);
  ctx.ellipse(leftCx, cy + cylH, rTrack, 8 * sc, 0, 0, Math.PI * 2);
  ctx.moveTo(leftCx - rTrack, cy - cylH);
  ctx.lineTo(leftCx - rTrack, cy + cylH);
  ctx.moveTo(leftCx + rTrack, cy - cylH);
  ctx.lineTo(leftCx + rTrack, cy + cylH);
  ctx.stroke();

  // Rectilinear swift heavy-ion trajectory
  ctx.strokeStyle = violet;
  ctx.lineWidth = 1.9;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  ctx.moveTo(leftCx, cy - cylH - 18 * sc);
  ctx.lineTo(leftCx, cy + cylH + 18 * sc);
  ctx.stroke();
  ctx.setLineDash([]);

  // Visible-light photon wave hν from upper-left onto lattice
  const wx0 = leftCx - 76 * sc;
  const wy0 = cy - 42 * sc;
  const wx1 = leftCx - 26 * sc;
  const wy1 = cy - 6 * sc;
  const dx = wx1 - wx0;
  const dy = wy1 - wy0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;

  ctx.strokeStyle = amber;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const amp = Math.sin(t * Math.PI * 4) * 4.5 * sc * Math.sin(t * Math.PI);
    const x = wx0 + ux * (t * len) + px * amp;
    const y = wy0 + uy * (t * len) + py * amp;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = amber;
  ctx.beginPath();
  ctx.arc(wx1, wy1, 3.2 * sc, 0, Math.PI * 2);
  ctx.fill();

  // e- / h+ charge carrier separation node in stages 1-2
  if (animStage > 0.45) {
    const rx = leftCx + 42 * sc;
    const ry = cy + 6 * sc;
    ctx.strokeStyle = cobalt;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.arc(rx, ry, 12 * sc, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = cobalt;
    ctx.font = '600 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('e⁻/h⁺', rx, ry);
  }

  ctx.direction = 'ltr';
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillStyle = amber;
  ctx.fillText('hν (vis)', wx0 + 10 * sc, wy0 - 3);
  ctx.textBaseline = 'top';
  ctx.fillStyle = violet;
  ctx.fillText('SHI latent core (Bi₂VO₅.₅)', leftCx, cy + cylH + 20 * sc);
  ctx.restore();

  // Right Plot: Quantitative Tauc Plot (hv 1.6..3.4 eV vs (alpha hv)^2 0..100)
  drawAxis(ctx, ox, oy, aw, ah, {
    xLabel: 'hν (eV)',
    yLabel: '(αhν)² (arb.)',
    xTicks: ['1.6', '2.0', '2.5', '3.0', '3.4'],
    yTicks: ['0', '25', '50', '75', '100'],
  });

  drawLegend(
    ctx,
    ox,
    oy,
    aw,
    [
      { label: 'TiO₂ UV', color: '#8A94A0', dashed: true },
      { label: 'BiFeVOx', color: amber },
    ],
    'left'
  );

  const toX = (hv: number) => ox + ((hv - 1.6) / 1.8) * aw;
  const toY = (val: number) => oy + ah - (val / 100) * ah;

  // Subtle visible-spectrum strip along baseline (1.75..3.1 eV)
  ctx.save();
  const visStart = toX(1.75);
  const visEnd = toX(3.1);
  ctx.fillStyle = 'rgba(148, 91, 18, 0.08)';
  ctx.fillRect(visStart, oy + ah - 6, visEnd - visStart, 6);

  // Reference undoped TiO2 curve (Eg = 3.15 eV)
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 3.5]);
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const hv = 1.6 + (i / 48) * 1.8;
    const edge = Math.max(0, hv - 3.05);
    const val = Math.min(88, Math.pow(edge, 1.32) * 320);
    const px = toX(hv);
    const py = toY(val);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Active BiFeVOx.y Tauc absorption curve (Eg shifts 2.42 -> 2.26 -> 2.12 eV)
  const eg = 2.42 - animStage * 0.15;
  const pts: PlotPoint[] = [];

  ctx.strokeStyle = amber;
  ctx.lineWidth = 2.25;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const hv = 1.6 + (i / 60) * 1.8;
    const tail = Math.exp((hv - eg) * 4.5) * 1.8;
    const linear = Math.max(0, hv - eg) * 104;
    const val = Math.min(88, Math.max(0, tail * 0.35 + Math.pow(linear / 100, 1.18) * 90));
    const px = toX(hv);
    const py = toY(val);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    pts.push({
      x: px,
      y: py,
      text: `hν=${hv.toFixed(2)} eV, y=${val.toFixed(0)}`,
    });
  }
  ctx.stroke();

  // Tangent extrapolation line down to Eg on X-axis
  const egPx = toX(eg);
  const topTangentHv = Math.min(3.32, eg + 0.84);
  ctx.strokeStyle = violet;
  ctx.lineWidth = 1.35;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(egPx, toY(0));
  ctx.lineTo(toX(topTangentHv), toY(88));
  ctx.stroke();
  ctx.setLineDash([]);

  // Eg intercept marker
  ctx.fillStyle = violet;
  ctx.beginPath();
  ctx.arc(egPx, toY(0), 4.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(`Eg ≈ ${eg.toFixed(2)} eV`, egPx - 6, toY(0) - 8);

  ctx.restore();
  drawHoverInspector(p, pts, amber);
}
