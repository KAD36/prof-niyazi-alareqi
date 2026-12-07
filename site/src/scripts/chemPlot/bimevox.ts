import {
  drawAxis,
  drawHoverInspector,
  drawLegend,
  drawPanelChrome,
  type PlotCtx,
  type PlotPoint,
} from './axis';

export type { PlotCtx };

export function drawBimevoxPlot(p: PlotCtx): void {
  const { ctx, leftCx, leftCy, leftW, leftH, ox, oy, aw, ah, animStage } = p;
  const accent = '#173B6B';
  const oxAccent = '#8F351A';

  drawPanelChrome(
    p,
    { en: 'AURIVILLIUS LAYER', ar: 'البنية الطبقية' },
    { en: 'NYQUIST IMPEDANCE Z*', ar: 'مطيافية المعاوقة نايكويست' },
    accent
  );

  // Left Schematic: Scaled [Bi2O2]2+ slabs + VO6/VO4-delta octahedra
  const sc = Math.min(leftW / 240, (leftH - 36) / 165, 1.08);
  const cy = leftCy + 7;
  const slabW = 148 * sc;
  const slabH = 14 * sc;
  const slabOff = 44 * sc;

  ctx.save();
  for (const dir of [-1, 1]) {
    const sy = cy + dir * slabOff - slabH * 0.5;
    ctx.fillStyle = 'rgba(23, 59, 107, 0.11)';
    ctx.fillRect(leftCx - slabW * 0.5, sy, slabW, slabH);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(leftCx - slabW * 0.5, sy, slabW, slabH);

    // Bi3+ nodes along fluorite slab
    for (let k = -2; k <= 2; k++) {
      const bx = leftCx + k * (30 * sc);
      const by = cy + dir * slabOff;
      ctx.beginPath();
      ctx.arc(bx, by, 3.6 * sc, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
    }
  }

  // Central corner-sharing VO6 / VO4-delta octahedra
  const tilt = (1 - Math.min(1, animStage * 0.5)) * 4 * sc;
  const octR = 23 * sc;
  const centers = [leftCx - octR, leftCx + octR];

  centers.forEach((cxOct, ci) => {
    const pts: [number, number][] = [
      [cxOct + (ci === 0 ? -tilt : tilt * 0.4), cy - octR],
      [cxOct + octR, cy],
      [cxOct - (ci === 0 ? -tilt : tilt * 0.4), cy + octR],
      [cxOct - octR, cy],
    ];
    ctx.fillStyle = ci === 1 && animStage > 0.6 ? 'rgba(143, 53, 26, 0.11)' : 'rgba(23, 59, 107, 0.09)';
    ctx.strokeStyle = ci === 1 && animStage > 0.6 ? oxAccent : accent;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Central V5+ ion
    ctx.beginPath();
    ctx.arc(cxOct, cy, 4.1 * sc, 0, Math.PI * 2);
    ctx.fillStyle = '#9B5F1C';
    ctx.fill();

    // Vertices
    pts.forEach(([px, py], vi) => {
      const isVac = ci === 1 && vi === 1 && animStage > 0.45;
      ctx.beginPath();
      ctx.arc(px, py, isVac ? 4.3 * sc : 3.1 * sc, 0, Math.PI * 2);
      ctx.fillStyle = isVac ? '#FFFFFF' : '#ECE8DF';
      ctx.fill();
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = isVac ? oxAccent : accent;
      if (isVac) ctx.setLineDash([2.2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  });

  // Hopping arc when in beta/gamma stages
  if (animStage > 0.35) {
    const vx = leftCx + octR * 2;
    const oxTop = leftCx + octR;
    ctx.strokeStyle = oxAccent;
    ctx.lineWidth = 1.3;
    ctx.setLineDash([3, 2.5]);
    ctx.beginPath();
    ctx.moveTo(oxTop, cy - octR);
    ctx.quadraticCurveTo(vx + 8 * sc, cy - octR * 0.85, vx, cy);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Clean schematic labels
  ctx.direction = 'ltr';
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.fillStyle = accent;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText('[Bi₂O₂]²⁺ slab', leftCx, cy - slabOff - slabH * 0.5 - 4);
  ctx.textBaseline = 'top';
  const phaseLabel =
    animStage < 0.5
      ? 'α-Bi₄V₂O₁₁ (ordered)'
      : animStage < 1.5
        ? 'β-phase transition'
        : 'γ-BIMEVOX (Vₒ••)';
  ctx.fillStyle = animStage >= 1.5 ? oxAccent : accent;
  ctx.fillText(phaseLabel, leftCx, cy + slabOff + slabH * 0.5 + 5);
  ctx.restore();

  // Right Plot: Quantitative Nyquist AC Impedance (0..60 kOhm.cm vs 0..30 kOhm.cm)
  drawAxis(ctx, ox, oy, aw, ah, {
    xLabel: "Z' (kΩ·cm)",
    yLabel: "-Z'' (kΩ·cm)",
    xTicks: ['0', '15', '30', '45', '60'],
    yTicks: ['0', '10', '20', '30'],
  });

  drawLegend(ctx, ox, oy, aw, [
    { label: 'α-ref', color: '#8A94A0', dashed: true },
    { label: 'Active', color: accent },
  ]);

  const toX = (zPrime: number) => ox + (zPrime / 60) * aw;
  const toY = (negZDoublePrime: number) => oy + ah - (negZDoublePrime / 30) * ah;
  const pts: PlotPoint[] = [];

  // Reference undoped alpha-Bi4V2O11 depressed arc (R = 46 kOhm.cm)
  const rRef = 23;
  const zOffset = 3;
  ctx.save();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 3.5]);
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) {
    const theta = Math.PI - (i / 48) * Math.PI;
    const zp = zOffset + rRef + Math.cos(theta) * rRef;
    const zpp = Math.sin(theta) * (rRef * 0.86);
    const px = toX(zp);
    const py = toY(zpp);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Active phase arc: contracts smoothly across alpha (46) -> beta (27) -> gamma (13)
  const rTotal = 46 - animStage * 16.5; // 46 -> 29.5 -> 13
  const rAct = rTotal * 0.5;
  const depression = 0.85 + animStage * 0.03;

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i <= 50; i++) {
    const theta = Math.PI - (i / 50) * Math.PI;
    const zp = zOffset + rAct + Math.cos(theta) * rAct;
    const zpp = Math.sin(theta) * (rAct * depression);
    const px = toX(zp);
    const py = toY(zpp);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    pts.push({
      x: px,
      y: py,
      text: `Z'=${zp.toFixed(1)}, -Z''=${zpp.toFixed(1)} kΩ·cm`,
    });
  }

  // Low-frequency electrode blocking Warburg tail
  const interceptZ = zOffset + rTotal;
  const tailLenZ = 7 + animStage * 4.5;
  const tailSlope = 0.72 + animStage * 0.28;
  for (let j = 1; j <= 10; j++) {
    const f = j / 10;
    const zp = interceptZ + f * tailLenZ;
    const zpp = f * tailLenZ * tailSlope;
    const px = toX(zp);
    const py = toY(zpp);
    ctx.lineTo(px, py);
    pts.push({
      x: px,
      y: py,
      text: `Z'=${zp.toFixed(1)}, -Z''=${zpp.toFixed(1)} kΩ·cm`,
    });
  }
  ctx.stroke();

  // R_b+gb intercept marker with crisp paper halo
  const intPx = toX(interceptZ);
  const intPy = toY(0);
  ctx.fillStyle = oxAccent;
  ctx.beginPath();
  ctx.arc(intPx, intPy, 4.3, 0, Math.PI * 2);
  ctx.fill();
  const rbText = `Rb+gb ≈ ${interceptZ.toFixed(1)}`;
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  const rbWidth = ctx.measureText(rbText).width;
  const placeLeft = interceptZ > 22;
  const labelX = placeLeft ? intPx - 7 : intPx + 10;
  const labelY = placeLeft ? intPy - 8 : intPy - 6;
  ctx.fillStyle = 'rgba(252, 251, 248, 0.92)';
  ctx.fillRect(placeLeft ? labelX - rbWidth - 2 : labelX - 2, labelY - 11, rbWidth + 4, 12);
  ctx.fillStyle = oxAccent;
  ctx.textAlign = placeLeft ? 'right' : 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(rbText, labelX, labelY);

  ctx.restore();
  drawHoverInspector(p, pts, accent);
}
