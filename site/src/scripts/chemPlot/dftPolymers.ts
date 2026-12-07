import {
  drawAxis,
  drawHoverInspector,
  drawLegend,
  drawPanelChrome,
  type PlotCtx,
  type PlotPoint,
} from './axis';

export function drawDftPlot(p: PlotCtx): void {
  const { ctx, leftCx, leftCy, leftW, leftH, ox, oy, aw, ah, animStage } = p;
  const teal = '#12585E';
  const cobalt = '#173B6B';
  const oxide = '#8F351A';

  drawPanelChrome(
    p,
    { en: 'CEFEPIME–HSA COMPLEX', ar: 'معقد السيفبيم–HSA' },
    { en: 'DFT FRONTIER ORBITALS', ar: 'مستويات المدارات الأمامية' },
    teal
  );

  // Left Schematic: Bicyclic ligand + HOMO/LUMO density lobes + HSA helical pocket arc
  const sc = Math.min(leftW / 240, (leftH - 36) / 160, 1.08);
  const cy = leftCy + 4;
  const lx = leftCx - 12 * sc;

  ctx.save();
  // HSA binding pocket curved ribbon on right/bottom
  if (animStage > 0.25) {
    const alpha = Math.min(1, animStage * 0.75);
    ctx.strokeStyle = `rgba(18, 88, 94, ${(0.22 * alpha).toFixed(2)})`;
    ctx.lineWidth = 9 * sc;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(lx + 10 * sc, cy + 2 * sc, 56 * sc, -0.95, 1.15);
    ctx.stroke();

    ctx.strokeStyle = `rgba(18, 88, 94, ${(0.72 * alpha).toFixed(2)})`;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(lx + 10 * sc, cy + 2 * sc, 56 * sc, -0.95, 1.15);
    ctx.stroke();
  }

  // Dual-lobe HOMO/LUMO frontier orbital contours (prominent in stages 1-2)
  const lobeScale = (0.85 + Math.min(1, animStage) * 0.25) * sc;
  ctx.fillStyle = 'rgba(18, 88, 94, 0.14)';
  ctx.strokeStyle = 'rgba(18, 88, 94, 0.45)';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 2.5]);
  ctx.beginPath();
  ctx.ellipse(lx - 18 * sc, cy - 12 * sc, 24 * lobeScale, 15 * lobeScale, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(143, 53, 26, 0.13)';
  ctx.strokeStyle = 'rgba(143, 53, 26, 0.42)';
  ctx.beginPath();
  ctx.ellipse(lx + 14 * sc, cy + 12 * sc, 21 * lobeScale, 13 * lobeScale, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.setLineDash([]);

  // 6-membered dihydrothiazine ring + fused 4-membered beta-lactam
  const r = 22 * sc;
  const ringPts: [number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    ringPts.push([lx - 12 * sc + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  ctx.strokeStyle = cobalt;
  ctx.lineWidth = 1.65;
  ctx.beginPath();
  ringPts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.closePath();
  ctx.stroke();

  // Fused beta-lactam square sharing right edge (indices 0, 1)
  const p0 = ringPts[0];
  const p1 = ringPts[1];
  const bx1 = p0[0] + 19 * sc;
  const by1 = p0[1] + 2 * sc;
  const bx2 = p1[0] + 19 * sc;
  const by2 = p1[1] + 2 * sc;
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  ctx.lineTo(bx1, by1);
  ctx.lineTo(bx2, by2);
  ctx.lineTo(p1[0], p1[1]);
  ctx.stroke();

  // H-bond bridge to HSA pocket
  if (animStage > 0.7) {
    ctx.strokeStyle = oxide;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(bx2, by2);
    ctx.lineTo(lx + 54 * sc, cy + 14 * sc);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Pharmacophore heteroatom markers
  ctx.fillStyle = teal;
  ctx.beginPath();
  ctx.arc(p0[0], p0[1], 3.4 * sc, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = oxide;
  ctx.beginPath();
  ctx.arc(bx2, by2, 3.4 * sc, 0, Math.PI * 2);
  ctx.fill();

  ctx.direction = 'ltr';
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.fillStyle = teal;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('Cefepime–HSA', leftCx, cy + 52 * sc);
  ctx.restore();

  // Right Plot: Frontier MO Energy Levels (-8..0 eV) + Gaussian DOS curve
  drawAxis(ctx, ox, oy, aw, ah, {
    xLabel: 'Orbital / DOS',
    yLabel: 'Energy (eV)',
    xTicks: ['MO', '0.5', '1.0'],
    yTicks: ['-8', '-6', '-4', '-2', '0'],
  });

  drawLegend(ctx, ox, oy, aw, [
    { label: 'HOMO', color: cobalt },
    { label: 'LUMO', color: oxide },
    { label: 'DOS', color: teal },
  ]);

  const toY = (eV: number) => oy + ((0 - eV) / 8) * ah;
  const homoE = -6.12 + animStage * 0.14; // -6.12 -> -5.84
  const lumoE = -2.02 - animStage * 0.08; // -2.02 -> -2.18
  const homo1E = -6.95;
  const lumo1E = -1.18;

  const barL = ox + 18;
  const barR = ox + aw * 0.62;
  const levels = [
    { label: 'HOMO-1', e: homo1E, color: '#64748B', w: 1.5 },
    { label: 'HOMO', e: homoE, color: cobalt, w: 2.6 },
    { label: 'LUMO', e: lumoE, color: oxide, w: 2.6 },
    { label: 'LUMO+1', e: lumo1E, color: '#64748B', w: 1.5 },
  ];

  const pts: PlotPoint[] = [];
  ctx.save();

  // Gaussian DOS envelope on right 35% of plot
  const dosBaseX = ox + aw * 0.68;
  const dosSpan = aw * 0.28;
  ctx.fillStyle = 'rgba(18, 88, 94, 0.1)';
  ctx.strokeStyle = teal;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(dosBaseX, oy + ah);
  for (let i = 0; i <= 60; i++) {
    const e = -8 + (i / 60) * 8;
    const dos =
      Math.exp(-Math.pow((e - homo1E) / 0.35, 2)) * 0.65 +
      Math.exp(-Math.pow((e - homoE) / 0.3, 2)) * 0.95 +
      Math.exp(-Math.pow((e - lumoE) / 0.3, 2)) * 0.92 +
      Math.exp(-Math.pow((e - lumo1E) / 0.35, 2)) * 0.6;
    const px = dosBaseX + dos * dosSpan;
    const py = toY(e);
    ctx.lineTo(px, py);
    pts.push({ x: px, y: py, text: `E = ${e.toFixed(2)} eV (DOS)` });
  }
  ctx.lineTo(dosBaseX, oy);
  ctx.stroke();
  ctx.lineTo(dosBaseX, oy + ah);
  ctx.closePath();
  ctx.fill();

  // MO energy level bars
  levels.forEach((lv) => {
    const ly = toY(lv.e);
    ctx.strokeStyle = lv.color;
    ctx.lineWidth = lv.w;
    ctx.beginPath();
    ctx.moveTo(barL, ly);
    ctx.lineTo(barR, ly);
    ctx.stroke();

    ctx.direction = 'ltr';
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    ctx.fillStyle = lv.color;
    ctx.textAlign = 'left';
    ctx.textBaseline = lv.e < -4 ? 'top' : 'bottom';
    ctx.fillText(`${lv.label} (${lv.e.toFixed(2)})`, barL, lv.e < -4 ? ly + 3 : ly - 3);

    pts.push({
      x: (barL + barR) * 0.5,
      y: ly,
      text: `${lv.label}: ${lv.e.toFixed(2)} eV`,
    });
  });

  // Gap bracket between HOMO and LUMO
  const gapX = (barL + barR) * 0.56;
  const homoY = toY(homoE);
  const lumoY = toY(lumoE);
  ctx.strokeStyle = '#121820';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([3, 2.5]);
  ctx.beginPath();
  ctx.moveTo(gapX, homoY);
  ctx.lineTo(gapX, lumoY);
  ctx.stroke();
  ctx.setLineDash([]);

  const deltaE = lumoE - homoE;
  ctx.fillStyle = '#11161C';
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`ΔE = ${deltaE.toFixed(2)} eV`, gapX + 6, (homoY + lumoY) * 0.5);

  ctx.restore();
  drawHoverInspector(p, pts, teal);
}

export function drawPolymerPlot(p: PlotCtx): void {
  const { ctx, leftCx, leftCy, leftW, leftH, ox, oy, aw, ah, animStage } = p;
  const oxide = '#8F351A';
  const cobalt = '#173B6B';

  drawPanelChrome(
    p,
    { en: 'CROSSLINKED NETWORK', ar: 'شبكة البوليمر المتشابكة' },
    { en: 'DSC MELTING THERMOGRAM', ar: 'التحليل الحراري DSC' },
    oxide
  );

  // Left Schematic: HDPE/PANI parallel chains + gamma crosslinks + active sorption site
  const sc = Math.min(leftW / 240, (leftH - 36) / 160, 1.08);
  const cy = leftCy + 5;

  ctx.save();
  for (const row of [-1, 1]) {
    ctx.strokeStyle = cobalt;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let k = 0; k <= 10; k++) {
      const px = leftCx - 65 * sc + k * 13 * sc;
      const py = cy + row * 28 * sc + (k % 2 === 0 ? -7 * sc : 7 * sc);
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Aromatic conjugated hexagon unit on top chain
  const ringR = 12 * sc;
  ctx.fillStyle = 'rgba(143, 53, 26, 0.12)';
  ctx.strokeStyle = oxide;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const rx = leftCx + Math.cos(a) * ringR;
    const ry = cy - 28 * sc + Math.sin(a) * ringR;
    if (i === 0) ctx.moveTo(rx, ry);
    else ctx.lineTo(rx, ry);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // gamma-Crosslink covalent bridges (growing across stages 1-2)
  if (animStage > 0.3) {
    const bridgeAlpha = Math.min(1, animStage * 0.9);
    ctx.strokeStyle = `rgba(143, 53, 26, ${bridgeAlpha.toFixed(2)})`;
    ctx.lineWidth = 1.75;
    ctx.setLineDash([4, 2.5]);
    ctx.beginPath();
    ctx.moveTo(leftCx - 39 * sc, cy - 21 * sc);
    ctx.lineTo(leftCx - 39 * sc, cy + 21 * sc);
    ctx.moveTo(leftCx + 39 * sc, cy - 21 * sc);
    ctx.lineTo(leftCx + 39 * sc, cy + 21 * sc);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const bx of [leftCx - 39 * sc, leftCx + 39 * sc]) {
      ctx.fillStyle = oxide;
      ctx.beginPath();
      ctx.arc(bx, cy, 4.2 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Porous zeolite/sorption node in stage 2
  if (animStage > 1.2) {
    ctx.strokeStyle = cobalt;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([2.5, 2.5]);
    ctx.beginPath();
    ctx.arc(leftCx, cy, 13 * sc, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(leftCx, cy, 4.2 * sc, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = cobalt;
    ctx.stroke();
  }

  ctx.direction = 'ltr';
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.fillStyle = cobalt;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(
    animStage < 0.5 ? 'Unirradiated HDPE/PANI' : animStage < 1.5 ? 'γ-Crosslinked Network' : 'Catalytic / Sorption Matrix',
    leftCx,
    cy + 46 * sc
  );
  ctx.restore();

  // Right Plot: DSC Thermal Analysis (T = 80..200 C, Endo down 0..-12 mW/mg)
  drawAxis(ctx, ox, oy, aw, ah, {
    xLabel: 'T (°C)',
    yLabel: 'Heat Flow Endo ↓',
    xTicks: ['80', '110', '140', '170', '200'],
    yTicks: ['-12', '-8', '-4', '0'],
  });

  drawLegend(ctx, ox, oy, aw, [
    { label: 'Unirrad.', color: '#8A94A0', dashed: true },
    { label: 'Treated', color: oxide },
  ]);

  const toX = (temp: number) => ox + ((temp - 80) / 120) * aw;
  const baseTemp = 128;
  const activeTm = 128 + animStage * 5.2; // 128 -> 133.2 -> 138.4 C
  const ampScale = 0.72 + animStage * 0.14;
  const baselineY = oy + ah * 0.22;
  const peakMaxDepth = ah * 0.64;

  // Baseline unirradiated DSC endotherm (dashed)
  ctx.save();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([4, 3.5]);
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const temp = 80 + (i / 60) * 120;
    const endo = Math.exp(-Math.pow((temp - baseTemp) / 8.5, 2)) * (peakMaxDepth * 0.68);
    const px = toX(temp);
    const py = baselineY + endo;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Shaded melting enthalpy ΔHm under active peak
  const pts: PlotPoint[] = [];
  ctx.fillStyle = 'rgba(143, 53, 26, 0.10)';
  ctx.beginPath();
  ctx.moveTo(toX(80), baselineY);
  for (let i = 0; i <= 64; i++) {
    const temp = 80 + (i / 64) * 120;
    const widthSigma = 8.2 - animStage * 0.8;
    const endo = Math.exp(-Math.pow((temp - activeTm) / widthSigma, 2)) * (peakMaxDepth * ampScale);
    const px = toX(temp);
    const py = baselineY + endo;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(toX(200), baselineY);
  ctx.closePath();
  ctx.fill();

  // Active DSC thermogram stroke
  ctx.strokeStyle = oxide;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i <= 64; i++) {
    const temp = 80 + (i / 64) * 120;
    const widthSigma = 8.2 - animStage * 0.8;
    const endo = Math.exp(-Math.pow((temp - activeTm) / widthSigma, 2)) * (peakMaxDepth * ampScale);
    const px = toX(temp);
    const py = baselineY + endo;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
    const mw = -(endo / peakMaxDepth) * 11.2;
    pts.push({
      x: px,
      y: py,
      text: `T=${temp.toFixed(1)} °C, Δq=${mw.toFixed(1)}`,
    });
  }
  ctx.stroke();

  // Peak Tm marker
  const peakX = toX(activeTm);
  const peakY = baselineY + peakMaxDepth * ampScale;
  ctx.fillStyle = cobalt;
  ctx.beginPath();
  ctx.arc(peakX, peakY, 4.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '600 9.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`Tm = ${activeTm.toFixed(1)} °C`, peakX + 7, peakY - 4);

  ctx.restore();
  drawHoverInspector(p, pts, oxide);
}
