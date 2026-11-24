import type { Sdf } from "@/ui/graphics/sdf/sdf";
import type { SurfaceGrid } from "@/ui/graphics/sdf/surface-nets/surface-grid";

/** The cube's 12 edges as pairs of corner numbers; corner bits are x, y, z. */
const EDGES = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7];

/**
 * The vertex of one grid cell the surface passes through, worked out in
 * scratch arrays reused for every cell. A class, not helper functions:
 * minifiers inline a function used once into the loop that calls it, which
 * here would make a new function for every cell.
 */
class Cell {
  /** The field at the cell's eight corners, filled by the caller's loop. */
  readonly corner = new Float32Array(8);
  /** The cell's vertex, and the surface's normal there. */
  readonly vertex = new Float64Array(3);
  readonly normal = new Float64Array(3);

  constructor(
    private readonly sdf: Sdf,
    private readonly grid: SurfaceGrid,
  ) {}

  /** Places the vertex of the cell whose `corner`s were just filled, at (x, y, z): where the surface crosses its edges, averaged, then pulled onto the surface. */
  place(x: number, y: number, z: number) {
    this.averageCrossing(x, y, z);
    this.settle();
  }

  private averageCrossing(x: number, y: number, z: number) {
    const corner = this.corner;
    let [px, py, pz, crossings] = [0, 0, 0, 0];
    for (let i = 0; i < 24; i += 2) {
      const a = EDGES[i];
      const b = EDGES[i + 1];
      if (corner[a] < 0 === corner[b] < 0) continue;
      const t = corner[a] / (corner[a] - corner[b]);
      px += (a & 1) + t * ((b & 1) - (a & 1));
      py += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1));
      pz += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1));
      crossings++;
    }
    const { grid } = this;
    this.vertex[0] = grid.at(x) + (px / crossings) * grid.step;
    this.vertex[1] = grid.at(y) + (py / crossings) * grid.step;
    this.vertex[2] = grid.at(z) + (pz / crossings) * grid.step;
  }

  /** One Newton step onto the surface, then the gradient there, by central differences, is the normal. */
  private settle() {
    const { sdf } = this;
    const e = this.grid.step * 0.25;
    let [vx, vy, vz] = this.vertex;
    let gx = sdf(vx + e, vy, vz) - sdf(vx - e, vy, vz);
    let gy = sdf(vx, vy + e, vz) - sdf(vx, vy - e, vz);
    let gz = sdf(vx, vy, vz + e) - sdf(vx, vy, vz - e);
    let length = Math.hypot(gx, gy, gz) || 1;
    const d = sdf(vx, vy, vz);
    vx -= (d * gx) / length;
    vy -= (d * gy) / length;
    vz -= (d * gz) / length;
    gx = sdf(vx + e, vy, vz) - sdf(vx - e, vy, vz);
    gy = sdf(vx, vy + e, vz) - sdf(vx, vy - e, vz);
    gz = sdf(vx, vy, vz + e) - sdf(vx, vy, vz - e);
    length = Math.hypot(gx, gy, gz) || 1;
    this.vertex.set([vx, vy, vz]);
    this.normal.set([gx / length, gy / length, gz / length]);
  }
}

/**
 * One vertex for every grid cell the surface passes through: at the average
 * of where the surface crosses the cell's edges, pulled onto the surface, and
 * shaded with the solid's own gradient, so curves stay smooth at any
 * resolution. `cellVertex` holds each cell's vertex index, or -1 for none.
 */
export function placeVertices(sdf: Sdf, grid: SurfaceGrid, field: Float32Array) {
  const { cells: n, points: s } = grid;
  const cellVertex = new Int32Array(n * n * n).fill(-1);
  const positions: number[] = [];
  const normals: number[] = [];
  const cell = new Cell(sdf, grid);
  const corner = cell.corner;
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        let inside = 0;
        for (let c = 0; c < 8; c++) {
          corner[c] = field[x + (c & 1) + s * (y + ((c >> 1) & 1) + s * (z + ((c >> 2) & 1)))];
          if (corner[c] < 0) inside++;
        }
        if (inside === 0 || inside === 8) continue;
        cell.place(x, y, z);
        cellVertex[x + n * (y + n * z)] = positions.length / 3;
        positions.push(cell.vertex[0], cell.vertex[1], cell.vertex[2]);
        normals.push(cell.normal[0], cell.normal[1], cell.normal[2]);
      }
  return { cellVertex, positions, normals };
}
