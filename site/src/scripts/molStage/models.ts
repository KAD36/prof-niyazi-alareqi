export type AtomKind =
  | 'bi'
  | 'vanadium'
  | 'oxygen'
  | 'vacancy'
  | 'iron'
  | 'carbon'
  | 'nitrogen'
  | 'sulfur'
  | 'protein'
  | 'ion';

export interface AtomNode {
  x: number;
  y: number;
  z: number;
  kind: AtomKind;
  r: number;
  element?: string;
}

export type BondStyle = 'covalent' | 'coordination' | 'double' | 'crosslink' | 'hbond';

export interface BondEdge {
  a: number;
  b: number;
  style?: BondStyle;
}

export interface PolyFace {
  indices: number[];
  fill: string;
  stroke: string;
}

export type PhenomenonKind = 'aurivillius' | 'photocatalysis' | 'nuclear' | 'dft' | 'polymers';

export interface CrystalModel {
  id: PhenomenonKind;
  accent: string;
  optimalRotX: number;
  optimalRotY: number;
  nodes: AtomNode[];
  edges: BondEdge[];
  faces: PolyFace[];
}

function makeOctahedronFaces(
  topIdx: number,
  botIdx: number,
  ring: [number, number, number, number],
  fill: string,
  stroke: string,
  vacancyIdx = -1,
  vacFill = 'rgba(143, 53, 26, 0.15)',
  vacStroke = 'rgba(143, 53, 26, 0.42)'
): PolyFace[] {
  const faces: PolyFace[] = [];
  for (let i = 0; i < 4; i++) {
    const a = ring[i];
    const b = ring[(i + 1) % 4];
    const touchesVac = a === vacancyIdx || b === vacancyIdx;
    faces.push({
      indices: [topIdx, a, b],
      fill: touchesVac ? vacFill : fill,
      stroke: touchesVac ? vacStroke : stroke,
    });
    faces.push({
      indices: [botIdx, b, a],
      fill: touchesVac ? vacFill : fill,
      stroke: touchesVac ? vacStroke : stroke,
    });
  }
  return faces;
}

export function buildCrystalModels(): CrystalModel[] {
  const aurivillius: CrystalModel = (() => {
    const nodes: AtomNode[] = [];
    const edges: BondEdge[] = [];
    const faces: PolyFace[] = [];

    const addFluoriteSlab = (yPlane: number) => {
      const start = nodes.length;
      const spacing = 0.62;
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz++) {
          const pucker = (ix + iz) % 2 === 0 ? 0.065 : -0.065;
          nodes.push({
            x: ix * spacing,
            y: yPlane + pucker,
            z: iz * spacing,
            kind: 'bi',
            r: 5.4,
            element: 'Bi',
          });
        }
      }
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const cur = start + r * 3 + c;
          if (c < 2) edges.push({ a: cur, b: cur + 1, style: 'covalent' });
          if (r < 2) edges.push({ a: cur, b: cur + 3, style: 'covalent' });
        }
      }
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 2; c++) {
          const tl = start + r * 3 + c;
          faces.push({
            indices: [tl, tl + 1, tl + 4, tl + 3],
            fill: 'rgba(23, 59, 107, 0.13)',
            stroke: 'rgba(23, 59, 107, 0.34)',
          });
        }
      }
      const oxyOffsets: [number, number][] = [
        [-0.31, -0.31],
        [0.31, -0.31],
        [-0.31, 0.31],
        [0.31, 0.31],
      ];
      oxyOffsets.forEach(([ox, oz]) => {
        nodes.push({
          x: ox,
          y: yPlane,
          z: oz,
          kind: 'oxygen',
          r: 3.1,
          element: 'O',
        });
      });
    };

    // Indices 0..12 top fluorite slab, 13..25 bottom fluorite slab
    addFluoriteSlab(-0.82);
    addFluoriteSlab(0.82);

    // Left VO6 octahedron: indices 26..32
    const leftStart = nodes.length;
    nodes.push(
      { x: -0.46, y: 0, z: 0, kind: 'vanadium', r: 5.3, element: 'V' },
      { x: -0.46, y: -0.4, z: 0, kind: 'oxygen', r: 3.5, element: 'O' },
      { x: -0.46, y: 0.4, z: 0, kind: 'oxygen', r: 3.5, element: 'O' },
      { x: 0, y: 0, z: 0, kind: 'oxygen', r: 3.7, element: 'O' }, // 29 shared bridge
      { x: -0.92, y: 0, z: 0, kind: 'oxygen', r: 3.5, element: 'O' }, // 30
      { x: -0.46, y: 0, z: 0.46, kind: 'oxygen', r: 3.5, element: 'O' }, // 31
      { x: -0.46, y: 0, z: -0.46, kind: 'oxygen', r: 3.5, element: 'O' } // 32
    );
    for (let i = 1; i <= 6; i++) edges.push({ a: leftStart, b: leftStart + i, style: 'coordination' });
    faces.push(
      ...makeOctahedronFaces(
        leftStart + 1,
        leftStart + 2,
        [leftStart + 3, leftStart + 5, leftStart + 4, leftStart + 6],
        'rgba(23, 59, 107, 0.16)',
        'rgba(23, 59, 107, 0.44)'
      )
    );

    // Right VO4-delta octahedron: indices 33..38 (shares index 29)
    const rightCenter = nodes.length; // 33
    nodes.push(
      { x: 0.46, y: 0, z: 0, kind: 'vanadium', r: 5.3, element: 'V' }, // 33
      { x: 0.46, y: -0.4, z: 0, kind: 'oxygen', r: 3.5, element: 'O' }, // 34
      { x: 0.46, y: 0.4, z: 0, kind: 'oxygen', r: 3.5, element: 'O' }, // 35
      { x: 0.92, y: 0, z: 0, kind: 'vacancy', r: 5.4, element: 'Vₒ••' }, // 36 vacancy!
      { x: 0.46, y: 0, z: 0.46, kind: 'oxygen', r: 3.5, element: 'O' }, // 37
      { x: 0.46, y: 0, z: -0.46, kind: 'oxygen', r: 3.5, element: 'O' } // 38
    );
    edges.push({ a: rightCenter, b: leftStart + 3, style: 'coordination' });
    edges.push({ a: rightCenter, b: 34, style: 'coordination' });
    edges.push({ a: rightCenter, b: 35, style: 'coordination' });
    edges.push({ a: rightCenter, b: 36, style: 'hbond' });
    edges.push({ a: rightCenter, b: 37, style: 'coordination' });
    edges.push({ a: rightCenter, b: 38, style: 'coordination' });
    // Connect apical O to fluorite center Bi atoms
    edges.push({ a: 4, b: 27, style: 'hbond' });
    edges.push({ a: 17, b: 28, style: 'hbond' });
    edges.push({ a: 4, b: 34, style: 'hbond' });
    edges.push({ a: 17, b: 35, style: 'hbond' });

    faces.push(
      ...makeOctahedronFaces(
        34,
        35,
        [36, 37, leftStart + 3, 38],
        'rgba(23, 59, 107, 0.14)',
        'rgba(23, 59, 107, 0.40)',
        36
      )
    );

    return {
      id: 'aurivillius',
      accent: '#173B6B',
      optimalRotX: 0.26,
      optimalRotY: 0.56,
      nodes,
      edges,
      faces,
    };
  })();

  const photocatalysis: CrystalModel = (() => {
    const nodes: AtomNode[] = [
      // Left Fe/V substituted BiFeVOx.y octahedron (0..6)
      { x: -0.48, y: 0.1, z: 0, kind: 'iron', r: 5.5, element: 'Fe/V' }, // 0
      { x: -0.48, y: -0.46, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 1
      { x: -0.48, y: 0.66, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 2
      { x: -1.0, y: 0.1, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 3
      { x: -0.48, y: 0.1, z: 0.5, kind: 'oxygen', r: 3.6, element: 'O' }, // 4
      { x: 0.0, y: 0.08, z: 0, kind: 'oxygen', r: 3.8, element: 'O' }, // 5 bridge
      { x: -0.48, y: 0.1, z: -0.5, kind: 'oxygen', r: 3.6, element: 'O' }, // 6
      // Right TiO6 interfacial octahedron (7..12)
      { x: 0.5, y: 0.06, z: 0, kind: 'bi', r: 5.2, element: 'Ti' }, // 7
      { x: 0.5, y: -0.48, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 8
      { x: 0.5, y: 0.6, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 9
      { x: 1.0, y: 0.06, z: 0, kind: 'oxygen', r: 3.6, element: 'O' }, // 10
      { x: 0.5, y: 0.06, z: 0.5, kind: 'oxygen', r: 3.6, element: 'O' }, // 11
      { x: 0.5, y: 0.06, z: -0.5, kind: 'oxygen', r: 3.6, element: 'O' }, // 12
      // Framing Bi3+ lattice cations (13..16)
      { x: -0.88, y: -0.6, z: 0.38, kind: 'bi', r: 4.7, element: 'Bi' }, // 13
      { x: 0.88, y: -0.6, z: -0.38, kind: 'bi', r: 4.7, element: 'Bi' }, // 14
      { x: -0.84, y: 0.7, z: -0.36, kind: 'bi', r: 4.7, element: 'Bi' }, // 15
      { x: 0.84, y: 0.7, z: 0.36, kind: 'bi', r: 4.7, element: 'Bi' }, // 16
      // Visible photon apex (17) & interfacial e- site (18)
      { x: -0.96, y: -0.84, z: 0.25, kind: 'vacancy', r: 3.8, element: 'hν' }, // 17
      { x: 0.5, y: -0.48, z: 0.38, kind: 'nitrogen', r: 4.0, element: 'e⁻' }, // 18
    ];

    const edges: BondEdge[] = [];
    for (let i = 1; i <= 6; i++) edges.push({ a: 0, b: i, style: 'coordination' });
    edges.push({ a: 7, b: 5, style: 'coordination' });
    for (let i = 8; i <= 12; i++) edges.push({ a: 7, b: i, style: 'coordination' });
    edges.push({ a: 13, b: 1, style: 'hbond' });
    edges.push({ a: 14, b: 8, style: 'hbond' });
    edges.push({ a: 15, b: 2, style: 'hbond' });
    edges.push({ a: 16, b: 9, style: 'hbond' });

    const faces: PolyFace[] = [
      ...makeOctahedronFaces(
        1,
        2,
        [5, 4, 3, 6],
        'rgba(148, 91, 18, 0.17)',
        'rgba(148, 91, 18, 0.44)'
      ),
      ...makeOctahedronFaces(
        8,
        9,
        [10, 11, 5, 12],
        'rgba(23, 59, 107, 0.14)',
        'rgba(23, 59, 107, 0.38)'
      ),
    ];

    return {
      id: 'photocatalysis',
      accent: '#945B12',
      optimalRotX: 0.22,
      optimalRotY: 0.5,
      nodes,
      edges,
      faces,
    };
  })();

  const nuclear: CrystalModel = (() => {
    const nodes: AtomNode[] = [];
    const edges: BondEdge[] = [];
    const faces: PolyFace[] = [];

    const ringCoords: [number, number][] = [
      [-0.64, -0.64],
      [0, -0.68],
      [0.64, -0.64],
      [0.68, 0],
      [0.64, 0.64],
      [0, 0.68],
      [-0.64, 0.64],
      [-0.68, 0],
    ];
    const layerYs = [-0.62, 0.0, 0.62];

    layerYs.forEach((y, li) => {
      const start = nodes.length;
      ringCoords.forEach(([rx, rz], idx) => {
        nodes.push({
          x: rx,
          y,
          z: rz,
          kind: idx % 2 === 0 ? 'bi' : 'oxygen',
          r: idx % 2 === 0 ? 4.4 : 3.2,
          element: idx % 2 === 0 ? 'Bi' : 'O',
        });
        edges.push({ a: start + idx, b: start + ((idx + 1) % 8), style: 'covalent' });
        if (li > 0) edges.push({ a: start - 8 + idx, b: start + idx, style: 'hbond' });
      });
      faces.push({
        indices: [start, start + 2, start + 4, start + 6],
        fill: 'rgba(23, 59, 107, 0.09)',
        stroke: 'rgba(23, 59, 107, 0.24)',
      });
    });

    // Indices 24..27: displaced knock-on halo atoms pushed outward from track cylinder
    const haloAngles = [0.65, 2.2, 3.85, 5.45];
    haloAngles.forEach((ang, hi) => {
      nodes.push({
        x: Math.cos(ang) * 0.38,
        y: hi % 2 === 0 ? 0.1 : -0.1,
        z: Math.sin(ang) * 0.38,
        kind: 'vacancy',
        r: 4.1,
        element: 'δ',
      });
    });

    // Indices 28..30: rectilinear SHI ion trajectory axis
    nodes.push(
      { x: -0.2, y: -1.04, z: 0.1, kind: 'ion', r: 4.5, element: 'SHI' }, // 28
      { x: 0, y: 0, z: 0, kind: 'ion', r: 5.0, element: 'Core' }, // 29
      { x: 0.2, y: 1.04, z: -0.1, kind: 'ion', r: 4.3, element: 'SHI' } // 30
    );
    edges.push({ a: 28, b: 29, style: 'double' });
    edges.push({ a: 29, b: 30, style: 'double' });

    return {
      id: 'nuclear',
      accent: '#51316E',
      optimalRotX: 0.25,
      optimalRotY: 0.48,
      nodes,
      edges,
      faces,
    };
  })();

  const dft: CrystalModel = (() => {
    const nodes: AtomNode[] = [
      // Dihydrothiazine ring (0..5)
      { x: -0.45, y: 0.18, z: 0.15, kind: 'sulfur', r: 4.6, element: 'S' }, // 0
      { x: -0.18, y: 0.42, z: 0.08, kind: 'carbon', r: 3.7, element: 'C' }, // 1
      { x: 0.16, y: 0.34, z: -0.04, kind: 'carbon', r: 3.7, element: 'C' }, // 2
      { x: 0.24, y: 0.02, z: -0.1, kind: 'nitrogen', r: 4.2, element: 'N' }, // 3
      { x: -0.06, y: -0.2, z: -0.02, kind: 'carbon', r: 3.7, element: 'C' }, // 4
      { x: -0.4, y: -0.14, z: 0.1, kind: 'carbon', r: 3.7, element: 'C' }, // 5
      // Beta-lactam fused core + carbonyl (6..8)
      { x: 0.42, y: -0.26, z: -0.18, kind: 'carbon', r: 3.7, element: 'C' }, // 6
      { x: 0.06, y: -0.46, z: -0.08, kind: 'carbon', r: 3.7, element: 'C' }, // 7
      { x: 0.72, y: -0.38, z: -0.28, kind: 'oxygen', r: 3.6, element: 'O' }, // 8
      // Aminothiazole pharmacophore tail (9..13)
      { x: -0.12, y: -0.72, z: 0.06, kind: 'nitrogen', r: 4.1, element: 'N' }, // 9
      { x: -0.46, y: -0.78, z: 0.18, kind: 'carbon', r: 3.7, element: 'C' }, // 10
      { x: -0.74, y: -0.52, z: 0.28, kind: 'sulfur', r: 4.4, element: 'S' }, // 11
      { x: -0.82, y: -0.88, z: 0.34, kind: 'nitrogen', r: 4.0, element: 'N' }, // 12
      { x: -0.56, y: -1.08, z: 0.24, kind: 'carbon', r: 3.6, element: 'C' }, // 13
    ];

    const edges: BondEdge[] = [
      { a: 0, b: 1, style: 'covalent' },
      { a: 1, b: 2, style: 'double' },
      { a: 2, b: 3, style: 'covalent' },
      { a: 3, b: 4, style: 'covalent' },
      { a: 4, b: 5, style: 'covalent' },
      { a: 5, b: 0, style: 'covalent' },
      { a: 3, b: 6, style: 'covalent' },
      { a: 6, b: 7, style: 'covalent' },
      { a: 7, b: 4, style: 'covalent' },
      { a: 6, b: 8, style: 'double' },
      { a: 7, b: 9, style: 'covalent' },
      { a: 9, b: 10, style: 'covalent' },
      { a: 10, b: 11, style: 'covalent' },
      { a: 11, b: 13, style: 'covalent' },
      { a: 13, b: 12, style: 'double' },
      { a: 12, b: 10, style: 'covalent' },
    ];

    // HSA helical pocket ribbon nodes (14..25)
    const helixStart = nodes.length; // 14
    for (let i = 0; i < 12; i++) {
      const t = i / 11;
      const ang = t * Math.PI * 3.1 - 0.6;
      nodes.push({
        x: 0.62 + Math.cos(ang) * 0.34,
        y: -0.86 + t * 1.72,
        z: -0.22 + Math.sin(ang) * 0.34,
        kind: 'protein',
        r: i === 5 || i === 7 ? 4.3 : 3.0,
        element: i === 5 ? 'Trp' : undefined,
      });
      if (i > 0) edges.push({ a: helixStart + i - 1, b: helixStart + i, style: 'coordination' });
    }
    // H-bond interactions with pocket residues 19 and 21
    edges.push({ a: 8, b: 19, style: 'hbond' });
    edges.push({ a: 3, b: 21, style: 'hbond' });

    const faces: PolyFace[] = [
      {
        indices: [0, 1, 2, 3, 4, 5],
        fill: 'rgba(18, 88, 94, 0.13)',
        stroke: 'rgba(18, 88, 94, 0.35)',
      },
      {
        indices: [3, 4, 7, 6],
        fill: 'rgba(23, 59, 107, 0.12)',
        stroke: 'rgba(23, 59, 107, 0.34)',
      },
      {
        indices: [10, 11, 13, 12],
        fill: 'rgba(18, 88, 94, 0.13)',
        stroke: 'rgba(18, 88, 94, 0.35)',
      },
    ];

    return {
      id: 'dft',
      accent: '#12585E',
      optimalRotX: 0.22,
      optimalRotY: 0.4,
      nodes,
      edges,
      faces,
    };
  })();

  const polymers: CrystalModel = (() => {
    const nodes: AtomNode[] = [
      // Upper PANI / conjugated polyolefin chain (0..11)
      { x: -1.04, y: -0.44, z: 0.14, kind: 'carbon', r: 3.6, element: 'C' }, // 0
      { x: -0.72, y: -0.32, z: -0.12, kind: 'carbon', r: 3.6, element: 'C' }, // 1
      { x: -0.42, y: -0.42, z: 0.1, kind: 'nitrogen', r: 4.3, element: 'N' }, // 2
      // Conjugated phenyl ring (3..8)
      { x: -0.24, y: -0.4, z: 0.02, kind: 'carbon', r: 3.7, element: 'C' }, // 3
      { x: -0.11, y: -0.64, z: 0.16, kind: 'carbon', r: 3.7, element: 'C' }, // 4
      { x: 0.15, y: -0.64, z: 0.14, kind: 'carbon', r: 3.7, element: 'C' }, // 5
      { x: 0.28, y: -0.4, z: -0.02, kind: 'carbon', r: 3.7, element: 'C' }, // 6
      { x: 0.15, y: -0.16, z: -0.16, kind: 'carbon', r: 3.7, element: 'C' }, // 7
      { x: -0.11, y: -0.16, z: -0.14, kind: 'carbon', r: 3.7, element: 'C' }, // 8
      { x: 0.56, y: -0.4, z: -0.1, kind: 'nitrogen', r: 4.3, element: 'N' }, // 9
      { x: 0.86, y: -0.3, z: 0.12, kind: 'carbon', r: 3.6, element: 'C' }, // 10
      { x: 1.12, y: -0.46, z: -0.1, kind: 'carbon', r: 3.6, element: 'C' }, // 11
    ];

    // Lower HDPE / polyurethane chain (12..21)
    const lowerStart = nodes.length; // 12
    for (let k = 0; k < 10; k++) {
      const px = -1.04 + k * 0.24;
      const py = 0.42 + (k % 2 === 0 ? -0.09 : 0.09);
      const pz = k % 2 === 0 ? 0.12 : -0.12;
      nodes.push({
        x: px,
        y: py,
        z: pz,
        kind: k === 4 || k === 7 ? 'oxygen' : 'carbon',
        r: k === 4 || k === 7 ? 3.9 : 3.5,
        element: k === 4 || k === 7 ? 'O' : 'C',
      });
    }

    // Crosslinks & sorption node (22..24)
    nodes.push(
      { x: -0.42, y: 0.0, z: 0.11, kind: 'vacancy', r: 4.8, element: 'γ-X' }, // 22
      { x: 0.56, y: 0.0, z: -0.1, kind: 'vacancy', r: 4.8, element: 'γ-X' }, // 23
      { x: 0.02, y: 0.04, z: 0.44, kind: 'iron', r: 5.1, element: 'Mⁿ⁺' } // 24
    );

    const edges: BondEdge[] = [
      { a: 0, b: 1, style: 'covalent' },
      { a: 1, b: 2, style: 'covalent' },
      { a: 2, b: 3, style: 'covalent' },
      { a: 3, b: 4, style: 'double' },
      { a: 4, b: 5, style: 'covalent' },
      { a: 5, b: 6, style: 'double' },
      { a: 6, b: 7, style: 'covalent' },
      { a: 7, b: 8, style: 'double' },
      { a: 8, b: 3, style: 'covalent' },
      { a: 6, b: 9, style: 'covalent' },
      { a: 9, b: 10, style: 'covalent' },
      { a: 10, b: 11, style: 'covalent' },
      // γ-Crosslinks
      { a: 2, b: 22, style: 'crosslink' },
      { a: 22, b: lowerStart + 2, style: 'crosslink' },
      { a: 9, b: 23, style: 'crosslink' },
      { a: 23, b: lowerStart + 7, style: 'crosslink' },
      // Chelation / sorption node coordination
      { a: 2, b: 24, style: 'hbond' },
      { a: 8, b: 24, style: 'hbond' },
      { a: lowerStart + 4, b: 24, style: 'hbond' },
    ];
    for (let k = 0; k < 9; k++) {
      edges.push({ a: lowerStart + k, b: lowerStart + k + 1, style: 'covalent' });
    }

    const faces: PolyFace[] = [
      {
        indices: [3, 4, 5, 6, 7, 8],
        fill: 'rgba(143, 53, 26, 0.13)',
        stroke: 'rgba(143, 53, 26, 0.36)',
      },
      {
        indices: [2, 24, lowerStart + 4],
        fill: 'rgba(23, 59, 107, 0.09)',
        stroke: 'rgba(23, 59, 107, 0.25)',
      },
    ];

    return {
      id: 'polymers',
      accent: '#8F351A',
      optimalRotX: 0.24,
      optimalRotY: 0.44,
      nodes,
      edges,
      faces,
    };
  })();

  return [aurivillius, photocatalysis, nuclear, dft, polymers];
}
