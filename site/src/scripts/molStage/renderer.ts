import type { AtomNode, CrystalModel } from './models';

export interface StageState {
  width: number;
  height: number;
  rotY: number;
  rotX: number;
  dragVelX: number;
  dragVelY: number;
  dragging: boolean;
  activeIndex: number;
  userPaused: boolean;
  reduced: boolean;
  models: CrystalModel[];
  livePos: AtomNode[];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function rotateVec(vx: number, vy: number, vz: number, rotX: number, rotY: number) {
  const cy = Math.cos(rotY);
  const sy = Math.sin(rotY);
  const cx = Math.cos(rotX);
  const sx = Math.sin(rotX);
  const x1 = vx * cy - vz * sy;
  const z1 = vx * sy + vz * cy;
  const y2 = vy * cx - z1 * sx;
  return { x: x1, y: y2 };
}

function projectNode(p: AtomNode, st: StageState) {
  const cy = Math.cos(st.rotY);
  const sy = Math.sin(st.rotY);
  const cx = Math.cos(st.rotX);
  const sx = Math.sin(st.rotX);

  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;

  const focal = Math.min(st.width, st.height) * 0.43;
  const depth = 3.3 / (3.3 - z2);
  return {
    sx: st.width * 0.5 + x1 * focal * depth,
    sy: st.height * 0.5 + y2 * focal * depth,
    z: z2,
    scale: depth,
  };
}

export function renderCrystalFrame(ctx: CanvasRenderingContext2D, st: StageState, timeMs: number) {
  ctx.clearRect(0, 0, st.width, st.height);

  const ox = 28;
  const oy = st.height - 24;
  const axLen = 24;
  const axes: Array<{ vec: [number, number, number]; label: string; color: string }> = [
    { vec: [1, 0, 0], label: 'a', color: '#8F351A' },
    { vec: [0, -1, 0], label: 'c', color: '#173B6B' },
    { vec: [0, 0, 1], label: 'b', color: '#55616D' },
  ];
  ctx.font = '600 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  axes.forEach((ax) => {
    const p = rotateVec(ax.vec[0], ax.vec[1], ax.vec[2], st.rotX, st.rotY);
    ctx.strokeStyle = ax.color;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + p.x * axLen, oy + p.y * axLen);
    ctx.stroke();
    ctx.fillStyle = ax.color;
    ctx.fillText(ax.label, ox + p.x * (axLen + 8), oy + p.y * (axLen + 8) + 3);
  });

  const model = st.models[st.activeIndex];
  const easeRate = st.reduced ? 1 : 0.085;
  for (let i = 0; i < st.livePos.length; i++) {
    const target = model.nodes[i % model.nodes.length];
    st.livePos[i].x = lerp(st.livePos[i].x, target.x, easeRate);
    st.livePos[i].y = lerp(st.livePos[i].y, target.y, easeRate);
    st.livePos[i].z = lerp(st.livePos[i].z, target.z, easeRate);
    st.livePos[i].kind = target.kind;
    st.livePos[i].r = target.r;
  }

  if (!st.dragging && !st.reduced && !st.userPaused) {
    st.rotY += 0.0036;
    st.rotX = 0.34 + Math.sin(timeMs * 0.0005) * 0.06;
  } else if (!st.dragging) {
    st.rotY += st.dragVelX;
    st.rotX = Math.max(-1.0, Math.min(1.0, st.rotX + st.dragVelY));
    st.dragVelX *= 0.9;
    st.dragVelY *= 0.9;
  }

  const projected = model.nodes.map((_, i) => ({
    ...projectNode(st.livePos[i], st),
    kind: st.livePos[i].kind,
    r: st.livePos[i].r,
  }));

  for (const [a, b] of model.edges) {
    const pa = projected[a];
    const pb = projected[b];
    if (!pa || !pb) continue;
    const depthAvg = (pa.z + pb.z) * 0.5;
    const alpha = Math.max(0.2, Math.min(0.82, 0.5 + depthAvg * 0.25));
    ctx.strokeStyle =
      pa.kind === 'vacancy' || pb.kind === 'vacancy'
        ? `rgba(143, 53, 26, ${(alpha * 0.9).toFixed(2)})`
        : `rgba(23, 59, 107, ${alpha.toFixed(2)})`;
    ctx.lineWidth = depthAvg > 0 ? 1.35 : 0.95;
    ctx.beginPath();
    ctx.moveTo(pa.sx, pa.sy);
    ctx.lineTo(pb.sx, pb.sy);
    ctx.stroke();
  }

  projected.sort((a, b) => a.z - b.z);
  for (const node of projected) {
    const radius = Math.max(2.1, node.r * node.scale);
    ctx.beginPath();
    ctx.arc(node.sx, node.sy, radius, 0, Math.PI * 2);
    ctx.fillStyle = node.kind === 'vacancy' ? '#8F351A' : node.kind === 'oxygen' ? '#FFFFFF' : '#173B6B';
    ctx.fill();
    ctx.lineWidth = 1.25;
    ctx.strokeStyle = node.kind === 'oxygen' ? '#173B6B' : '#FFFFFF';
    ctx.stroke();
  }
}
