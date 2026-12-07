import type { Locale } from '../../data/site';
import type { AtomKind, AtomNode, BondStyle, CrystalModel } from './models';

export type StageMode = 'explore' | 'explain';

export interface StageCalloutMeta {
  anchorIndex: number;
  label: string;
  preferSide: 'left' | 'right' | 'top' | 'bottom';
}

export interface StageSystemMeta {
  id: string;
  accent: string;
  callouts: StageCalloutMeta[];
}

export interface StageState {
  width: number;
  height: number;
  rotY: number;
  rotX: number;
  dragVelX: number;
  dragVelY: number;
  hoverTargetX: number;
  hoverTargetY: number;
  hoverX: number;
  hoverY: number;
  dragging: boolean;
  activeIndex: number;
  mode: StageMode;
  locale: Locale;
  userPaused: boolean;
  reduced: boolean;
  snapToOptimal: boolean;
  models: CrystalModel[];
  specs: StageSystemMeta[];
  livePos: AtomNode[];
}

interface ProjectedPt {
  sx: number;
  sy: number;
  z: number;
  scale: number;
}

interface AtomPalette {
  light: string;
  mid: string;
  dark: string;
  rim: string;
  stroke: string;
}

// High-luminance Dark Synchrotron Observatory palettes
const ATOM_PALETTES: Record<AtomKind, AtomPalette> = {
  bi: {
    light: '#DCEBFF',
    mid: '#4C84CA',
    dark: '#173A6B',
    rim: 'rgba(182, 218, 255, 0.72)',
    stroke: '#8AB7ED',
  },
  vanadium: {
    light: '#FFF2D6',
    mid: '#D8A368',
    dark: '#6D4311',
    rim: 'rgba(255, 224, 170, 0.65)',
    stroke: '#EBC084',
  },
  iron: {
    light: '#FFE7BD',
    mid: '#E0922C',
    dark: '#744006',
    rim: 'rgba(255, 214, 150, 0.62)',
    stroke: '#F2B85E',
  },
  oxygen: {
    light: '#FFFFFF',
    mid: '#D9E4F2',
    dark: '#7589A3',
    rim: 'rgba(235, 243, 255, 0.55)',
    stroke: '#A7BACF',
  },
  vacancy: {
    light: '#FFE8D8',
    mid: '#E57A50',
    dark: '#7E2B11',
    rim: 'rgba(255, 200, 170, 0.78)',
    stroke: '#F4A685',
  },
  ion: {
    light: '#F3E5FF',
    mid: '#AC7CE6',
    dark: '#4F2C7A',
    rim: 'rgba(220, 188, 255, 0.72)',
    stroke: '#CDA7FA',
  },
  carbon: {
    light: '#D0D8E4',
    mid: '#677487',
    dark: '#2A3342',
    rim: 'rgba(195, 212, 232, 0.45)',
    stroke: '#8A99AE',
  },
  nitrogen: {
    light: '#D3FCFE',
    mid: '#42BCC4',
    dark: '#115459',
    rim: 'rgba(165, 240, 244, 0.65)',
    stroke: '#7AE2E8',
  },
  sulfur: {
    light: '#FFF4C2',
    mid: '#D9AF38',
    dark: '#6B500B',
    rim: 'rgba(250, 228, 155, 0.55)',
    stroke: '#F0CA60',
  },
  protein: {
    light: '#D6F5F7',
    mid: '#4BA4AA',
    dark: '#1D5054',
    rim: 'rgba(176, 234, 238, 0.55)',
    stroke: '#7DCACF',
  },
};

const LUMINOUS_ACCENTS: Record<string, string> = {
  '#173B6B': '#8AB8EF',
  '#945B12': '#EBC084',
  '#51316E': '#C69CF4',
  '#12585E': '#63CED5',
  '#8F351A': '#E89274',
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

function getObservatoryAccent(hex: string): string {
  return LUMINOUS_ACCENTS[hex.toUpperCase()] || LUMINOUS_ACCENTS[hex] || '#D8A368';
}

function getObservatoryFaceColors(fill: string, stroke: string) {
  if (fill.includes('143, 53, 26') || stroke.includes('143, 53, 26')) {
    return { fill: 'rgba(232, 146, 116, 0.16)', stroke: 'rgba(244, 174, 148, 0.46)' };
  }
  if (fill.includes('148, 91, 18') || stroke.includes('148, 91, 18')) {
    return { fill: 'rgba(235, 192, 132, 0.16)', stroke: 'rgba(235, 192, 132, 0.48)' };
  }
  if (fill.includes('81, 49, 110') || stroke.includes('81, 49, 110')) {
    return { fill: 'rgba(182, 136, 240, 0.16)', stroke: 'rgba(198, 156, 244, 0.46)' };
  }
  if (fill.includes('18, 88, 94') || stroke.includes('18, 88, 94')) {
    return { fill: 'rgba(71, 188, 194, 0.16)', stroke: 'rgba(99, 206, 213, 0.48)' };
  }
  return { fill: 'rgba(110, 168, 240, 0.15)', stroke: 'rgba(148, 198, 255, 0.44)' };
}

function shortestAngleDiff(current: number, target: number): number {
  const twoPi = Math.PI * 2;
  let diff = ((target - current) % twoPi + twoPi) % twoPi;
  if (diff > Math.PI) diff -= twoPi;
  return diff;
}

function rotatePoint(vx: number, vy: number, vz: number, rotX: number, rotY: number) {
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const x1 = vx * cy - vz * sy;
  const z1 = vx * sy + vz * cy;
  const y2 = vy * cx - z1 * sx;
  const z2 = vy * sx + z1 * cx;
  return { x: x1, y: y2, z: z2 };
}

function projectCoord(
  vx: number,
  vy: number,
  vz: number,
  rotX: number,
  rotY: number,
  st: StageState
): ProjectedPt {
  const r = rotatePoint(vx, vy, vz, rotX, rotY);
  const focal = Math.min(st.width, st.height) * (st.width < 380 ? 0.35 : 0.375);
  const depth = 3.6 / (3.6 - r.z);
  const centerY = st.height * 0.495;
  return {
    sx: st.width * 0.5 + r.x * focal * depth,
    sy: centerY + r.y * focal * depth,
    z: r.z,
    scale: depth,
  };
}

function drawAtomSphere(
  ctx: CanvasRenderingContext2D,
  pt: ProjectedPt,
  node: AtomNode,
  accent: string,
  timeMs: number,
  animatePulse: boolean
) {
  const radius = Math.max(2.5, node.r * pt.scale * 1.2);
  const pal = ATOM_PALETTES[node.kind] || ATOM_PALETTES.bi;
  const fog = clamp((0.72 - pt.z) / 2.25, 0, 0.42);
  const pulse = animatePulse ? Math.sin(timeMs * 0.0032) * 0.2 : 0;

  if (node.kind === 'vacancy') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(pt.sx, pt.sy, radius * (1.72 + pulse), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(235, 192, 132, ${(0.22 * (1 - fog)).toFixed(2)})`;
    ctx.fill();

    const grad = ctx.createRadialGradient(
      pt.sx - radius * 0.28,
      pt.sy - radius * 0.28,
      radius * 0.1,
      pt.sx,
      pt.sy,
      radius
    );
    grad.addColorStop(0, '#FFF6ED');
    grad.addColorStop(0.55, '#F5BC96');
    grad.addColorStop(1, '#CC5B36');

    ctx.beginPath();
    ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.lineWidth = 1.45;
    ctx.strokeStyle = '#FFD3B0';
    ctx.setLineDash([2.8, 2.2]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(pt.sx, pt.sy, Math.max(1.8, radius * 0.36), 0, Math.PI * 2);
    ctx.fillStyle = accent === '#51316E' ? '#D4B0FF' : '#FFF4E6';
    ctx.fill();
    ctx.restore();
    return;
  }

  const grad = ctx.createRadialGradient(
    pt.sx - radius * 0.34,
    pt.sy - radius * 0.36,
    radius * 0.08,
    pt.sx,
    pt.sy,
    radius
  );
  grad.addColorStop(0, pal.light);
  grad.addColorStop(0.58, pal.mid);
  grad.addColorStop(0.92, pal.dark);
  grad.addColorStop(1, pal.rim);

  ctx.beginPath();
  ctx.arc(pt.sx, pt.sy, radius, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 0.9;
  ctx.strokeStyle = pal.stroke;
  ctx.stroke();

  if (fog > 0.02) {
    ctx.beginPath();
    ctx.arc(pt.sx, pt.sy, radius + 0.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(8, 17, 32, ${fog.toFixed(3)})`;
    ctx.fill();
  }
}

function drawBondEdge(
  ctx: CanvasRenderingContext2D,
  pa: ProjectedPt,
  pb: ProjectedPt,
  style: BondStyle = 'covalent',
  accent: string
) {
  const depthAvg = (pa.z + pb.z) * 0.5;
  const alpha = clamp(0.48 + depthAvg * 0.28, 0.18, 0.9);
  const dx = pb.sx - pa.sx;
  const dy = pb.sy - pa.sy;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;

  ctx.save();
  ctx.lineCap = 'round';

  if (style === 'hbond') {
    ctx.strokeStyle = `rgba(235, 192, 132, ${(alpha * 0.82).toFixed(2)})`;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
  } else if (style === 'crosslink') {
    ctx.strokeStyle = `rgba(232, 146, 116, ${alpha.toFixed(2)})`;
    ctx.lineWidth = 2.0;
    ctx.setLineDash([5, 2.5]);
    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
  } else if (style === 'double') {
    const nx = (-dy / len) * 1.9;
    const ny = (dx / len) * 1.9;
    ctx.strokeStyle =
      accent === '#51316E'
        ? `rgba(198, 156, 244, ${(alpha * 0.92).toFixed(2)})`
        : `rgba(155, 200, 248, ${(alpha * 0.88).toFixed(2)})`;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(pa.sx + nx, pa.sy + ny);
    ctx.lineTo(pb.sx + nx, pb.sy + ny);
    ctx.moveTo(pa.sx - nx, pa.sy - ny);
    ctx.lineTo(pb.sx - nx, pb.sy - ny);
    ctx.stroke();
  } else if (style === 'coordination') {
    ctx.strokeStyle = `rgba(176, 202, 232, ${(alpha * 0.68).toFixed(2)})`;
    ctx.lineWidth = depthAvg > 0 ? 1.5 : 1.1;
    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
  } else {
    ctx.strokeStyle = `rgba(138, 184, 239, ${(alpha * 0.82).toFixed(2)})`;
    ctx.lineWidth = depthAvg > 0 ? 1.9 : 1.35;
    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
  }

  ctx.restore();
}

function drawAxisTriad(ctx: CanvasRenderingContext2D, st: StageState, rotX: number, rotY: number) {
  const ox = 28;
  const oy = st.height - 24;
  const axLen = 22;
  const axes: Array<{ vec: [number, number, number]; label: string; color: string }> = [
    { vec: [1, 0, 0], label: 'a', color: '#E89274' },
    { vec: [0, -1, 0], label: 'c', color: '#8AB8EF' },
    { vec: [0, 0, 1], label: 'b', color: '#A9B9CE' },
  ];
  ctx.save();
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  axes.forEach((ax) => {
    const p = rotatePoint(ax.vec[0], ax.vec[1], ax.vec[2], rotX, rotY);
    ctx.strokeStyle = ax.color;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + p.x * axLen, oy + p.y * axLen);
    ctx.stroke();
    ctx.fillStyle = ax.color;
    ctx.fillText(ax.label, ox + p.x * (axLen + 8), oy + p.y * (axLen + 8) + 3);
  });
  ctx.restore();
}

function addPhenomenaCommands(
  model: CrystalModel,
  projected: ProjectedPt[],
  rotX: number,
  rotY: number,
  st: StageState,
  timeMs: number,
  queue: Array<{ z: number; draw: () => void }>
) {
  const phase = st.reduced || st.userPaused || st.mode === 'explain' ? 0.38 : (timeMs * 0.0005) % 1;

  if (model.id === 'aurivillius') {
    const pStart = projected[37];
    const pVac = projected[36];
    const pEnd = projected[38];
    const ctrl = projectCoord(0.88, -0.18, 0.36, rotX, rotY, st);
    const ctrl2 = projectCoord(0.88, 0.16, -0.36, rotX, rotY, st);
    if (pStart && pVac && pEnd) {
      queue.push({
        z: (pStart.z + pVac.z) * 0.5 + 0.18,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          ctx.strokeStyle = '#EBC084';
          ctx.lineWidth = 1.85;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(pStart.sx, pStart.sy);
          ctx.quadraticCurveTo(ctrl.sx, ctrl.sy, pVac.sx, pVac.sy);
          ctx.quadraticCurveTo(ctrl2.sx, ctrl2.sy, pEnd.sx, pEnd.sy);
          ctx.stroke();
          ctx.setLineDash([]);

          const u = phase;
          const inv = 1 - u;
          const hx = inv * inv * pStart.sx + 2 * inv * u * ctrl.sx + u * u * pVac.sx;
          const hy = inv * inv * pStart.sy + 2 * inv * u * ctrl.sy + u * u * pVac.sy;
          ctx.beginPath();
          ctx.arc(hx, hy, 5.2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(235, 192, 132, 0.32)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hx, hy, 3.6, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF5E4';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#D8A368';
          ctx.stroke();
          ctx.restore();
        },
      });
    }
  } else if (model.id === 'photocatalysis') {
    const pApex = projected[17];
    const pFe = projected[0];
    const pTi = projected[7];
    const pElec = projected[18];
    if (pApex && pFe && pTi && pElec) {
      const waveStart = projectCoord(-1.32, -1.06, 0.28, rotX, rotY, st);
      queue.push({
        z: pFe.z + 0.35,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          const dx = pFe.sx - waveStart.sx;
          const dy = pFe.sy - waveStart.sy;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const px = -uy;
          const py = ux;
          const waveEndDist = Math.max(18, len - 14);
          const steps = 28;
          const waveShift = st.reduced || st.userPaused || st.mode === 'explain' ? 0 : timeMs * 0.008;

          ctx.strokeStyle = '#F5C76B';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const along = t * waveEndDist;
            const env = Math.sin(t * Math.PI);
            const amp = Math.sin(t * Math.PI * 5 - waveShift) * 6.5 * env;
            const x = waveStart.sx + ux * along + px * amp;
            const y = waveStart.sy + uy * along + py * amp;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();

          const ax = waveStart.sx + ux * waveEndDist;
          const ay = waveStart.sy + uy * waveEndDist;
          ctx.fillStyle = '#F5C76B';
          ctx.beginPath();
          ctx.moveTo(ax + ux * 6, ay + uy * 6);
          ctx.lineTo(ax - ux * 4 + px * 4, ay - uy * 4 + py * 4);
          ctx.lineTo(ax - ux * 4 - px * 4, ay - uy * 4 - py * 4);
          ctx.closePath();
          ctx.fill();

          const ringR = 13 + Math.sin(phase * Math.PI * 2) * 1.5;
          ctx.strokeStyle = 'rgba(245, 199, 107, 0.65)';
          ctx.lineWidth = 1.25;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.ellipse(pFe.sx, pFe.sy, ringR, ringR * 0.65, -0.25, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(138, 184, 239, 0.72)';
          ctx.beginPath();
          ctx.ellipse(pElec.sx, pElec.sy, ringR * 0.85, ringR * 0.55, 0.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        },
      });
    }
  } else if (model.id === 'nuclear') {
    const pTop = projected[28];
    const pMid = projected[29];
    const pBot = projected[30];
    if (pTop && pMid && pBot) {
      const segs = 10;
      const rad = 0.24;
      const topRing: ProjectedPt[] = [];
      const botRing: ProjectedPt[] = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const rx = Math.cos(a) * rad;
        const rz = Math.sin(a) * rad;
        topRing.push(projectCoord(-0.14 + rx, -0.76, 0.07 + rz, rotX, rotY, st));
        botRing.push(projectCoord(0.14 + rx, 0.76, -0.07 + rz, rotX, rotY, st));
      }
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        const avgZ = (topRing[i].z + topRing[j].z + botRing[j].z + botRing[i].z) * 0.25;
        queue.push({
          z: avgZ,
          draw: () => {
            const ctx = st._ctx!;
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(topRing[i].sx, topRing[i].sy);
            ctx.lineTo(topRing[j].sx, topRing[j].sy);
            ctx.lineTo(botRing[j].sx, botRing[j].sy);
            ctx.lineTo(botRing[i].sx, botRing[i].sy);
            ctx.closePath();
            ctx.fillStyle = 'rgba(176, 130, 240, 0.2)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(198, 156, 244, 0.36)';
            ctx.lineWidth = 0.9;
            ctx.stroke();
            ctx.restore();
          },
        });
      }

      queue.push({
        z: pMid.z + 0.24,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          ctx.strokeStyle = '#C99FF8';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(pTop.sx, pTop.sy);
          ctx.lineTo(pBot.sx, pBot.sy);
          ctx.stroke();

          [-0.62, 0, 0.62].forEach((yy, idx) => {
            const c = projectCoord(yy * -0.19, yy, yy * 0.095, rotX, rotY, st);
            const r = (idx === 1 ? 24 : 18) * c.scale;
            ctx.strokeStyle = idx === 1 ? 'rgba(205, 165, 252, 0.72)' : 'rgba(185, 145, 238, 0.45)';
            ctx.lineWidth = 1.3;
            ctx.setLineDash([3, 2.5]);
            ctx.beginPath();
            ctx.ellipse(c.sx, c.sy, r, r * 0.42, 0, 0, Math.PI * 2);
            ctx.stroke();
          });
          ctx.setLineDash([]);
          ctx.restore();
        },
      });
    }
  } else if (model.id === 'dft') {
    const helixPts = projected.slice(14, 26);
    const pRingA = projected[1];
    const pRingB = projected[11];
    if (helixPts.length >= 2 && pRingA && pRingB) {
      const avgHelixZ = helixPts.reduce((acc, p) => acc + p.z, 0) / helixPts.length;
      queue.push({
        z: avgHelixZ - 0.05,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = 'rgba(99, 206, 213, 0.24)';
          ctx.lineWidth = 10;
          ctx.beginPath();
          helixPts.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.sx, pt.sy);
            else ctx.lineTo(pt.sx, pt.sy);
          });
          ctx.stroke();
          ctx.strokeStyle = 'rgba(122, 226, 232, 0.72)';
          ctx.lineWidth = 2.0;
          ctx.stroke();
          ctx.restore();
        },
      });

      queue.push({
        z: (pRingA.z + pRingB.z) * 0.5 - 0.04,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          const drawLobe = (cx: number, cy: number, rx: number, ry: number, ang: number, fill: string, stroke: string) => {
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, ang, 0, Math.PI * 2);
            ctx.fillStyle = fill;
            ctx.fill();
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 1.1;
            ctx.setLineDash([3, 3]);
            ctx.stroke();
            ctx.setLineDash([]);
          };
          drawLobe(pRingA.sx - 8, pRingA.sy - 6, 26 * pRingA.scale, 16 * pRingA.scale, -0.35, 'rgba(99, 206, 213, 0.2)', 'rgba(122, 226, 232, 0.6)');
          drawLobe(pRingB.sx + 6, pRingB.sy + 4, 23 * pRingB.scale, 14 * pRingB.scale, 0.45, 'rgba(235, 192, 132, 0.18)', 'rgba(235, 192, 132, 0.58)');
          ctx.restore();
        },
      });
    }
  } else if (model.id === 'polymers') {
    const pSorp = projected[24];
    if (pSorp) {
      queue.push({
        z: pSorp.z + 0.1,
        draw: () => {
          const ctx = st._ctx!;
          ctx.save();
          const rad = (14 + Math.sin(phase * Math.PI * 2) * 1.4) * pSorp.scale;
          ctx.strokeStyle = 'rgba(244, 166, 133, 0.72)';
          ctx.lineWidth = 1.35;
          ctx.setLineDash([3, 2.5]);
          ctx.beginPath();
          ctx.arc(pSorp.sx, pSorp.sy, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        },
      });
    }
  }
}

interface PlacedPill {
  callout: StageCalloutMeta;
  ax: number;
  ay: number;
  px: number;
  py: number;
  pw: number;
  ph: number;
}

function drawExplainCallouts(
  ctx: CanvasRenderingContext2D,
  st: StageState,
  projected: ProjectedPt[],
  spec: StageSystemMeta
) {
  if (st.mode !== 'explain' || !spec.callouts?.length) return;

  const isAr = st.locale === 'ar';
  const brightAccent = getObservatoryAccent(spec.accent);
  ctx.save();
  ctx.font = isAr
    ? '600 10.5px "IBM Plex Sans Arabic", Tahoma, sans-serif'
    : '600 10.5px "IBM Plex Sans", system-ui, sans-serif';
  ctx.direction = isAr ? 'rtl' : 'ltr';

  const padX = 9;
  const pillH = 23;
  const margin = 8;
  const bottomMargin = 28;
  const cx = st.width * 0.5;
  const cy = st.height * 0.495;

  const avoidTriad = (p: PlacedPill) => {
    if (p.px < 66 && p.py + p.ph > st.height - 62) {
      if (p.px + p.pw + 12 < st.width - margin && st.width > 300) {
        p.px = Math.min(68, st.width - p.pw - margin);
      } else {
        p.py = Math.max(margin, st.height - 64 - p.ph);
      }
    }
  };

  const pills: PlacedPill[] = spec.callouts.map((c) => {
    const pt = projected[c.anchorIndex] || projected[0];
    const ax = pt ? pt.sx : cx;
    const ay = pt ? pt.sy : cy;
    const text = c.label;
    const textW = ctx.measureText(text).width;
    const pw = Math.min(st.width - margin * 2, Math.ceil(textW + padX * 2 + 8));

    let targetX = ax;
    let targetY = ay;
    if (c.preferSide === 'left') {
      targetX = Math.min(ax - pw - 22, cx - pw - 26);
      targetY = ay - pillH * 0.5 - 6;
    } else if (c.preferSide === 'right') {
      targetX = Math.max(ax + 22, cx + 26);
      targetY = ay - pillH * 0.5 - 6;
    } else if (c.preferSide === 'top') {
      targetX = ax - pw * 0.5;
      targetY = Math.min(ay - pillH - 22, 14);
    } else {
      targetX = ax - pw * 0.5;
      targetY = Math.max(ay + 22, st.height - bottomMargin - pillH - 8);
    }

    const placed: PlacedPill = {
      callout: c,
      ax,
      ay,
      px: clamp(targetX, margin, st.width - pw - margin),
      py: clamp(targetY, margin, st.height - pillH - bottomMargin),
      pw,
      ph: pillH,
    };
    avoidTriad(placed);
    return placed;
  });

  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < pills.length; i++) {
      for (let j = i + 1; j < pills.length; j++) {
        const a = pills[i];
        const b = pills[j];
        const overlapX = a.px < b.px + b.pw + 6 && a.px + a.pw + 6 > b.px;
        const overlapY = a.py < b.py + b.ph + 6 && a.py + a.ph + 6 > b.py;
        if (overlapX && overlapY) {
          const push = (a.ph + 8 - Math.abs(a.py - b.py)) * 0.55;
          if (a.py <= b.py) {
            a.py = clamp(a.py - push, margin, st.height - a.ph - bottomMargin);
            b.py = clamp(b.py + push, margin, st.height - b.ph - bottomMargin);
          } else {
            b.py = clamp(b.py - push, margin, st.height - b.ph - bottomMargin);
            a.py = clamp(a.py + push, margin, st.height - a.ph - bottomMargin);
          }
          avoidTriad(a);
          avoidTriad(b);
        }
      }
    }
  }

  for (const p of pills) {
    const pillCenterX = p.px + p.pw * 0.5;
    const pillCenterY = p.py + p.ph * 0.5;
    const edgeX = p.ax < p.px ? p.px : p.ax > p.px + p.pw ? p.px + p.pw : pillCenterX;
    const edgeY = p.ay < p.py ? p.py : p.ay > p.py + p.ph ? p.py + p.ph : pillCenterY;
    const elbowX = edgeX === pillCenterX ? p.ax : (p.ax + edgeX) * 0.5;

    ctx.strokeStyle = brightAccent;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(p.ax, p.ay);
    ctx.lineTo(elbowX, edgeY);
    ctx.lineTo(edgeX, edgeY);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(p.ax, p.ay, 4.6, 0, Math.PI * 2);
    ctx.fillStyle = '#0B1628';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.ax, p.ay, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = brightAccent;
    ctx.fill();

    // Sleek Dark Obsidian Callout Plate
    ctx.fillStyle = 'rgba(11, 22, 40, 0.94)';
    ctx.fillRect(p.px, p.py, p.pw, p.ph);
    ctx.strokeStyle = 'rgba(216, 163, 104, 0.42)';
    ctx.lineWidth = 1;
    ctx.strokeRect(p.px, p.py, p.pw, p.ph);

    const stripeX = isAr ? p.px + p.pw - 3 : p.px;
    ctx.fillStyle = brightAccent;
    ctx.fillRect(stripeX, p.py, 3, p.ph);

    ctx.fillStyle = '#F7F5EF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.callout.label, p.px + p.pw * 0.5, p.py + p.ph * 0.5 + 0.5, p.pw - 12);
  }

  ctx.restore();
}

export interface RenderResult {
  settled: boolean;
}

export function renderCrystalFrame(
  ctx: CanvasRenderingContext2D,
  st: StageState & { _ctx?: CanvasRenderingContext2D },
  timeMs: number
): RenderResult {
  st._ctx = ctx;

  // Deep Synchrotron Sapphire Observatory Viewport
  const bg = ctx.createRadialGradient(
    st.width * 0.5,
    st.height * 0.48,
    10,
    st.width * 0.5,
    st.height * 0.48,
    Math.max(st.width, st.height) * 0.72
  );
  bg.addColorStop(0, '#162C4D');
  bg.addColorStop(0.56, '#0C1A30');
  bg.addColorStop(1, '#07101E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, st.width, st.height);

  // Subtle gold calibration reticles
  ctx.save();
  ctx.strokeStyle = 'rgba(216, 163, 104, 0.28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(12, 12);
  ctx.lineTo(22, 12);
  ctx.moveTo(12, 12);
  ctx.lineTo(12, 22);
  ctx.moveTo(st.width - 12, 12);
  ctx.lineTo(st.width - 22, 12);
  ctx.moveTo(st.width - 12, 12);
  ctx.lineTo(st.width - 12, 22);
  ctx.stroke();
  ctx.restore();

  const model = st.models[st.activeIndex];
  const spec = st.specs[st.activeIndex];
  const easeRate = st.reduced ? 1 : 0.14;
  let posSettled = true;

  for (let i = 0; i < st.livePos.length; i++) {
    const target = model.nodes[i % model.nodes.length];
    const dx = target.x - st.livePos[i].x;
    const dy = target.y - st.livePos[i].y;
    const dz = target.z - st.livePos[i].z;
    if (Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002 || Math.abs(dz) > 0.002) {
      posSettled = false;
    }
    st.livePos[i].x = lerp(st.livePos[i].x, target.x, easeRate);
    st.livePos[i].y = lerp(st.livePos[i].y, target.y, easeRate);
    st.livePos[i].z = lerp(st.livePos[i].z, target.z, easeRate);
    st.livePos[i].kind = target.kind;
    st.livePos[i].r = target.r;
    st.livePos[i].element = target.element;
  }

  let angleSettled = true;
  if (!st.dragging) {
    if (st.mode === 'explain' || st.snapToOptimal) {
      if (st.reduced) {
        st.rotX = model.optimalRotX;
        st.rotY = model.optimalRotY;
        st.snapToOptimal = false;
      } else if (st.snapToOptimal) {
        const dY = shortestAngleDiff(st.rotY, model.optimalRotY);
        const dX = model.optimalRotX - st.rotX;
        st.rotY += dY * 0.14;
        st.rotX += dX * 0.14;
        if (Math.abs(dY) > 0.003 || Math.abs(dX) > 0.003) {
          angleSettled = false;
        } else {
          st.rotY = model.optimalRotY;
          st.rotX = model.optimalRotX;
          st.snapToOptimal = false;
        }
      }
      st.dragVelX = 0;
      st.dragVelY = 0;
    } else if (!st.reduced && !st.userPaused) {
      st.rotY += 0.003 + st.dragVelX;
      st.rotX = clamp(model.optimalRotX + Math.sin(timeMs * 0.00045) * 0.06 + st.dragVelY, -1.05, 1.05);
      st.dragVelX *= 0.9;
      st.dragVelY *= 0.9;
      angleSettled = false;
    } else if (!st.reduced) {
      st.rotY += st.dragVelX;
      st.rotX = clamp(st.rotX + st.dragVelY, -1.05, 1.05);
      st.dragVelX *= 0.9;
      st.dragVelY *= 0.9;
      if (Math.abs(st.dragVelX) > 0.0005 || Math.abs(st.dragVelY) > 0.0005) {
        angleSettled = false;
      }
    }
  }

  const hoverGoalX = st.mode === 'explore' && !st.reduced ? st.hoverTargetX : 0;
  const hoverGoalY = st.mode === 'explore' && !st.reduced ? st.hoverTargetY : 0;
  st.hoverX = lerp(st.hoverX, hoverGoalX, st.reduced ? 1 : 0.09);
  st.hoverY = lerp(st.hoverY, hoverGoalY, st.reduced ? 1 : 0.09);
  const hoverSettled =
    Math.abs(st.hoverX - hoverGoalX) < 0.002 && Math.abs(st.hoverY - hoverGoalY) < 0.002;

  const effRotY = st.rotY + st.hoverX * 0.09;
  const effRotX = clamp(st.rotX + st.hoverY * 0.065, -1.08, 1.08);

  drawAxisTriad(ctx, st, effRotX, effRotY);

  const projected = model.nodes.map((_, i) =>
    projectCoord(st.livePos[i].x, st.livePos[i].y, st.livePos[i].z, effRotX, effRotY, st)
  );

  const queue: Array<{ z: number; draw: () => void }> = [];

  for (const face of model.faces) {
    const pts = face.indices.map((idx) => projected[idx]).filter(Boolean);
    if (pts.length < 3) continue;
    const avgZ = pts.reduce((acc, p) => acc + p.z, 0) / pts.length;
    const facePal = getObservatoryFaceColors(face.fill, face.stroke);
    queue.push({
      z: avgZ,
      draw: () => {
        ctx.save();
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        });
        ctx.closePath();
        ctx.fillStyle = facePal.fill;
        ctx.fill();
        ctx.strokeStyle = facePal.stroke;
        ctx.lineWidth = 0.95;
        ctx.stroke();
        ctx.restore();
      },
    });
  }

  for (const edge of model.edges) {
    const pa = projected[edge.a];
    const pb = projected[edge.b];
    if (!pa || !pb) continue;
    const avgZ = (pa.z + pb.z) * 0.5 - 0.015;
    queue.push({
      z: avgZ,
      draw: () => drawBondEdge(ctx, pa, pb, edge.style, model.accent),
    });
  }

  const animatePulse = !st.reduced && !st.userPaused && st.mode !== 'explain';
  for (let i = 0; i < model.nodes.length; i++) {
    const pt = projected[i];
    const node = st.livePos[i];
    queue.push({
      z: pt.z,
      draw: () => drawAtomSphere(ctx, pt, node, model.accent, timeMs, animatePulse),
    });
  }

  addPhenomenaCommands(model, projected, effRotX, effRotY, st, timeMs, queue);

  queue.sort((a, b) => a.z - b.z);
  for (const item of queue) item.draw();

  drawExplainCallouts(ctx, st, projected, spec);

  return {
    settled: posSettled && angleSettled && hoverSettled && !st.dragging,
  };
}
