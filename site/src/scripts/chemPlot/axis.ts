import type { Locale } from '../../data/site';

export interface PlotPoint {
  x: number;
  y: number;
  text: string;
}

export interface PlotCtx {
  ctx: CanvasRenderingContext2D;
  locale: Locale;
  width: number;
  height: number;
  stacked: boolean;
  leftX: number;
  leftY: number;
  leftW: number;
  leftH: number;
  leftCx: number;
  leftCy: number;
  ox: number;
  oy: number;
  aw: number;
  ah: number;
  animStage: number;
  pointer: { x: number; y: number } | null;
}

export interface AxisOptions {
  xLabel: string;
  yLabel: string;
  xTicks?: string[];
  yTicks?: string[];
}

export function drawPanelChrome(
  p: PlotCtx,
  leftTitle: Record<Locale, string>,
  rightTitle: Record<Locale, string>,
  accent: string
): void {
  const { ctx, stacked, leftX, leftY, leftW, leftH, width, height, locale } = p;
  ctx.save();

  // Warm archival instrument paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Tinted schematic plate backdrop
  ctx.fillStyle = '#FBF9F4';
  ctx.fillRect(leftX, leftY, leftW, leftH);

  // Panel divider
  ctx.strokeStyle = '#E2DCD0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  if (stacked) {
    const divY = leftY + leftH;
    ctx.moveTo(0, divY);
    ctx.lineTo(width, divY);
  } else {
    const divX = leftX + leftW;
    ctx.moveTo(divX, 0);
    ctx.lineTo(divX, height);
  }
  ctx.stroke();

  const isAr = locale === 'ar';
  ctx.font = isAr
    ? '700 10px "IBM Plex Sans Arabic", Tahoma, sans-serif'
    : '600 9.5px "JetBrains Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#55616D';

  // Schematic badge
  ctx.fillStyle = accent;
  ctx.fillRect(leftX + 10, leftY + 10, 3, 10);
  ctx.fillStyle = '#4B5563';
  ctx.textAlign = 'start';
  ctx.direction = isAr ? 'rtl' : 'ltr';
  const leftLabelX = isAr ? leftX + leftW - 14 : leftX + 18;
  if (isAr) ctx.textAlign = 'right';
  ctx.fillText(leftTitle[locale], leftLabelX, leftY + 9);

  // Plot badge
  const plotBadgeX = stacked ? 10 : leftX + leftW + 12;
  const plotBadgeY = stacked ? leftY + leftH + 8 : 9;
  ctx.fillStyle = accent;
  ctx.fillRect(plotBadgeX, plotBadgeY + 1, 3, 10);
  ctx.fillStyle = '#4B5563';
  ctx.textAlign = isAr ? 'right' : 'left';
  ctx.fillText(
    rightTitle[locale],
    isAr ? width - 14 : plotBadgeX + 8,
    plotBadgeY
  );

  ctx.restore();
}

export function drawAxis(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  aw: number,
  ah: number,
  opts: AxisOptions
): void {
  const { xLabel, yLabel, xTicks = [], yTicks = [] } = opts;
  ctx.save();

  // Subtle chart frame fill
  ctx.fillStyle = '#FCFBF8';
  ctx.fillRect(ox, oy, aw, ah);

  // Gridlines
  const xCount = Math.max(4, xTicks.length ? xTicks.length - 1 : 4);
  const yCount = Math.max(4, yTicks.length ? yTicks.length - 1 : 4);

  ctx.strokeStyle = 'rgba(217, 211, 199, 0.56)';
  ctx.lineWidth = 0.8;
  for (let i = 1; i <= xCount; i++) {
    const x = ox + (aw / xCount) * i;
    ctx.beginPath();
    ctx.moveTo(x, oy);
    ctx.lineTo(x, oy + ah);
    ctx.stroke();
  }
  for (let j = 0; j < yCount; j++) {
    const y = oy + (ah / yCount) * j;
    ctx.beginPath();
    ctx.moveTo(ox, y);
    ctx.lineTo(ox + aw, y);
    ctx.stroke();
  }

  // Axis spines
  ctx.strokeStyle = '#121820';
  ctx.lineWidth = 1.35;
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(ox, oy + ah);
  ctx.lineTo(ox + aw, oy + ah);
  ctx.stroke();

  // Numeric ticks (always LTR tabular monospace)
  ctx.direction = 'ltr';
  ctx.font = '500 9.5px "JetBrains Mono", monospace';
  ctx.fillStyle = '#55616D';
  ctx.strokeStyle = '#121820';
  ctx.lineWidth = 1;

  if (xTicks.length) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    xTicks.forEach((lbl, idx) => {
      const tx = ox + (aw * idx) / (xTicks.length - 1);
      ctx.beginPath();
      ctx.moveTo(tx, oy + ah);
      ctx.lineTo(tx, oy + ah + 3.5);
      ctx.stroke();
      ctx.fillText(lbl, tx, oy + ah + 5);
    });
  }

  if (yTicks.length) {
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    yTicks.forEach((lbl, idx) => {
      const ty = oy + ah - (ah * idx) / (yTicks.length - 1);
      ctx.beginPath();
      ctx.moveTo(ox - 3.5, ty);
      ctx.lineTo(ox, ty);
      ctx.stroke();
      ctx.fillText(lbl, ox - 6, ty);
    });
  }

  // Axis titles
  ctx.fillStyle = '#1F2730';
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText(xLabel, ox + aw, oy + ah + (xTicks.length ? 18 : 7));

  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(yLabel, ox + 2, oy - 4);

  ctx.restore();
}

export function drawLegend(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  aw: number,
  items: Array<{ label: string; color: string; dashed?: boolean }>,
  align: 'left' | 'right' = 'right'
): void {
  ctx.save();
  ctx.direction = 'ltr';
  ctx.font = '500 9.5px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  const ly = oy + 11;

  if (align === 'left') {
    ctx.textAlign = 'left';
    let cursorX = ox + 10;
    for (const it of items) {
      ctx.strokeStyle = it.color;
      ctx.lineWidth = 1.8;
      if (it.dashed) ctx.setLineDash([3.5, 2.5]);
      ctx.beginPath();
      ctx.moveTo(cursorX, ly);
      ctx.lineTo(cursorX + 14, ly);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#374151';
      ctx.fillText(it.label, cursorX + 19, ly);
      cursorX += 19 + ctx.measureText(it.label).width + 12;
    }
    ctx.restore();
    return;
  }

  ctx.textAlign = 'right';
  let cursorX = ox + aw - 6;

  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i];
    const tw = ctx.measureText(it.label).width;
    ctx.fillStyle = '#374151';
    ctx.fillText(it.label, cursorX, ly);

    const lineEnd = cursorX - tw - 5;
    const lineStart = lineEnd - 14;
    ctx.strokeStyle = it.color;
    ctx.lineWidth = 1.8;
    if (it.dashed) ctx.setLineDash([3.5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(lineStart, ly);
    ctx.lineTo(lineEnd, ly);
    ctx.stroke();
    ctx.setLineDash([]);

    cursorX = lineStart - 12;
  }

  ctx.restore();
}

export function drawHoverInspector(
  p: PlotCtx,
  points: PlotPoint[],
  accent: string
): void {
  const { pointer, ox, oy, aw, ah, ctx } = p;
  if (!pointer || !points.length) return;
  if (
    pointer.x < ox - 10 ||
    pointer.x > ox + aw + 10 ||
    pointer.y < oy - 10 ||
    pointer.y > oy + ah + 10
  ) {
    return;
  }

  let best = points[0];
  let bestDist = Infinity;
  for (const pt of points) {
    const d = Math.hypot(pt.x - pointer.x, pt.y - pointer.y);
    if (d < bestDist) {
      bestDist = d;
      best = pt;
    }
  }
  if (bestDist > Math.max(aw, ah) * 0.48) return;

  ctx.save();
  // Crosshair hairlines
  ctx.strokeStyle = 'rgba(17, 22, 28, 0.25)';
  ctx.lineWidth = 0.9;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(best.x, oy);
  ctx.lineTo(best.x, oy + ah);
  ctx.moveTo(ox, best.y);
  ctx.lineTo(ox + aw, best.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Highlighted snap marker
  ctx.beginPath();
  ctx.arc(best.x, best.y, 4.8, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = accent;
  ctx.stroke();

  // Crisp readout pill
  ctx.direction = 'ltr';
  ctx.font = '600 10px "JetBrains Mono", monospace';
  const tw = ctx.measureText(best.text).width;
  const bw = tw + 16;
  const bh = 21;
  let bx = best.x + 10;
  if (bx + bw > ox + aw - 4) bx = best.x - bw - 10;
  bx = Math.max(ox + 4, Math.min(ox + aw - bw - 4, bx));
  let by = best.y - bh - 8;
  if (by < oy + 4) by = best.y + 10;
  by = Math.max(oy + 4, Math.min(oy + ah - bh - 4, by));

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = 'rgba(17, 22, 28, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = accent;
  ctx.fillRect(bx, by, 3, bh);

  ctx.fillStyle = '#11161C';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(best.text, bx + 8, by + bh * 0.5 + 0.5);

  ctx.restore();
}
