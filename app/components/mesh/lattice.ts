/** Half extents of the sheet in world units (the viewport is 2 units tall at z = 0). */
export const SHEET_W = 4.2;
export const SHEET_H = 2.8;

export type Lattice = {
  /** x, y, random - per vertex */
  vertices: Float32Array;
  edges: Uint16Array;
  faces: Uint16Array;
  count: number;
};

/** Builds a honeycomb lattice with shared vertices. `edge` is the hexagon side length. */
export function buildLattice(edge: number): Lattice {
  const colStep = Math.sqrt(3) * edge;
  const rowStep = 1.5 * edge;
  const cols = Math.ceil((SHEET_W * 2) / colStep);
  const rows = Math.ceil((SHEET_H * 2) / rowStep);

  const vertices: number[] = [];
  const edges: number[] = [];
  const faces: number[] = [];
  const vertexIds = new Map<string, number>();
  const seenEdges = new Set<string>();

  const vertexAt = (x: number, y: number) => {
    const key = `${Math.round((x / edge) * 50)},${Math.round((y / edge) * 50)}`;
    const known = vertexIds.get(key);
    if (known !== undefined) return known;
    const id = vertexIds.size;
    vertexIds.set(key, id);
    vertices.push(x, y, Math.random());
    return id;
  };

  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= cols; c++) {
      const cx = -SHEET_W + (c + (r % 2) / 2) * colStep;
      const cy = -SHEET_H + r * rowStep;
      const ring: number[] = [];
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k + Math.PI / 6;
        ring.push(vertexAt(cx + Math.cos(a) * edge, cy + Math.sin(a) * edge));
      }
      for (let k = 0; k < 6; k++) {
        const a = Math.min(ring[k], ring[(k + 1) % 6]);
        const b = Math.max(ring[k], ring[(k + 1) % 6]);
        const key = `${a},${b}`;
        if (!seenEdges.has(key)) {
          seenEdges.add(key);
          edges.push(a, b);
        }
      }
      for (let k = 1; k < 5; k++) faces.push(ring[0], ring[k], ring[k + 1]);
    }
  }

  return {
    vertices: new Float32Array(vertices),
    edges: new Uint16Array(edges),
    faces: new Uint16Array(faces),
    count: vertexIds.size,
  };
}
