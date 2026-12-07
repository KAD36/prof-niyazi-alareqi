export interface AtomNode {
  x: number;
  y: number;
  z: number;
  kind: 'bi' | 'oxygen' | 'vacancy';
  r: number;
}

export interface CrystalModel {
  nodes: AtomNode[];
  edges: [number, number][];
}

export function buildCrystalModels(): CrystalModel[] {
  const aurivillius = (() => {
    const nodes: AtomNode[] = [];
    const edges: [number, number][] = [];
    for (let layer = -1; layer <= 1; layer += 2) {
      const yBase = layer * 0.72;
      const slabStart = nodes.length;
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz++) {
          nodes.push({
            x: ix * 0.56,
            y: yBase + ((ix + iz) % 2 === 0 ? 0.08 : -0.08),
            z: iz * 0.56,
            kind: 'bi',
            r: 4.6,
          });
        }
      }
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const cur = slabStart + r * 3 + c;
          if (c < 2) edges.push([cur, cur + 1]);
          if (r < 2) edges.push([cur, cur + 3]);
        }
      }
    }
    const centerStart = nodes.length;
    const ringPts = 8;
    nodes.push({ x: 0, y: 0, z: 0, kind: 'vacancy', r: 5.2 });
    for (let i = 0; i < ringPts; i++) {
      const ang = (i / ringPts) * Math.PI * 2;
      const rad = i % 2 === 0 ? 0.62 : 0.92;
      nodes.push({
        x: Math.cos(ang) * rad,
        y: i % 2 === 0 ? 0.14 : -0.14,
        z: Math.sin(ang) * rad,
        kind: i % 3 === 0 ? 'vacancy' : 'oxygen',
        r: i % 3 === 0 ? 4.1 : 3.3,
      });
      edges.push([centerStart, centerStart + 1 + i]);
      edges.push([centerStart + 1 + i, centerStart + 1 + ((i + 1) % ringPts)]);
    }
    edges.push([4, centerStart]);
    edges.push([13, centerStart]);
    return { nodes, edges };
  })();

  const photocatalysis = (() => {
    const nodes: AtomNode[] = [];
    const edges: [number, number][] = [];
    const cages = [
      { cx: -0.58, cy: 0.12, cz: 0 },
      { cx: 0.58, cy: -0.12, cz: 0 },
    ];
    cages.forEach((cg, ci) => {
      const s = nodes.length;
      const pts: [number, number, number][] = [
        [0, 0.52, 0],
        [0.48, 0, 0],
        [0, 0, 0.48],
        [-0.48, 0, 0],
        [0, 0, -0.48],
        [0, -0.52, 0],
        [0, 0, 0],
      ];
      pts.forEach(([px, py, pz], idx) => {
        nodes.push({
          x: cg.cx + px,
          y: cg.cy + py,
          z: cg.cz + pz,
          kind: idx === 6 ? 'vacancy' : ci === 0 ? 'bi' : 'oxygen',
          r: idx === 6 ? 5.2 : 3.7,
        });
      });
      for (let i = 1; i <= 4; i++) {
        edges.push([s, s + i]);
        edges.push([s + 5, s + i]);
        edges.push([s + i, s + (i === 4 ? 1 : i + 1)]);
        edges.push([s + 6, s + i]);
      }
    });
    edges.push([1, 10]);
    edges.push([6, 13]);
    return { nodes, edges };
  })();

  const nuclear = (() => {
    const nodes: AtomNode[] = [];
    const edges: [number, number][] = [];
    const rings = 5;
    const perRing = 8;
    for (let r = 0; r < rings; r++) {
      const y = -0.85 + (r / (rings - 1)) * 1.7;
      const start = nodes.length;
      for (let i = 0; i < perRing; i++) {
        const a = (i / perRing) * Math.PI * 2 + r * 0.22;
        nodes.push({
          x: Math.cos(a) * 0.68,
          y,
          z: Math.sin(a) * 0.68,
          kind: r === 2 && i % 2 === 0 ? 'vacancy' : 'bi',
          r: 3.3,
        });
        edges.push([start + i, start + ((i + 1) % perRing)]);
        if (r > 0) edges.push([start - perRing + i, start + i]);
      }
    }
    const axisTop = nodes.length;
    nodes.push({ x: 0, y: -1.06, z: 0, kind: 'vacancy', r: 4.8 });
    const axisMid = nodes.length;
    nodes.push({ x: 0, y: 0, z: 0, kind: 'vacancy', r: 5.2 });
    const axisBot = nodes.length;
    nodes.push({ x: 0, y: 1.06, z: 0, kind: 'vacancy', r: 4.8 });
    edges.push([axisTop, axisMid]);
    edges.push([axisMid, axisBot]);
    return { nodes, edges };
  })();

  const dft = (() => {
    const nodes: AtomNode[] = [];
    const edges: [number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      nodes.push({
        x: -0.45 + Math.cos(a) * 0.48,
        y: Math.sin(a) * 0.48,
        z: Math.sin(a * 2) * 0.14,
        kind: i === 0 || i === 3 ? 'vacancy' : 'bi',
        r: 4.1,
      });
      edges.push([i, (i + 1) % 6]);
    }
    const s2 = nodes.length;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.35;
      nodes.push({
        x: 0.45 + Math.cos(a) * 0.44,
        y: Math.sin(a) * 0.44 * 0.85,
        z: Math.cos(a) * 0.32,
        kind: i % 2 === 0 ? 'oxygen' : 'bi',
        r: 3.7,
      });
      edges.push([s2 + i, s2 + ((i + 1) % 6)]);
    }
    edges.push([0, s2 + 3]);
    edges.push([5, s2 + 2]);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      nodes.push({
        x: Math.cos(a) * 1.05,
        y: Math.sin(a) * 0.36,
        z: Math.sin(a) * 0.94,
        kind: 'oxygen',
        r: 2.5,
      });
    }
    return { nodes, edges };
  })();

  return [aurivillius, photocatalysis, nuclear, dft];
}
