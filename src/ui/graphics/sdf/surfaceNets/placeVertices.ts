import type { Sdf } from "@/ui/graphics/sdf/Sdf";
import type { SurfaceGrid } from "@/ui/graphics/sdf/surfaceNets/SurfaceGrid";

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
    let [crossingSumX, crossingSumY, crossingSumZ, crossings] = [0, 0, 0, 0];
    for (let i = 0; i < 24; i += 2) {
      const startCorner = EDGES[i];
      const endCorner = EDGES[i + 1];
      if (corner[startCorner] < 0 === corner[endCorner] < 0) continue;
      const share = corner[startCorner] / (corner[startCorner] - corner[endCorner]);
      crossingSumX += (startCorner & 1) + share * ((endCorner & 1) - (startCorner & 1));
      crossingSumY += ((startCorner >> 1) & 1) + share * (((endCorner >> 1) & 1) - ((startCorner >> 1) & 1));
      crossingSumZ += ((startCorner >> 2) & 1) + share * (((endCorner >> 2) & 1) - ((startCorner >> 2) & 1));
      crossings++;
    }
    const { grid } = this;
    this.vertex[0] = grid.at(x) + (crossingSumX / crossings) * grid.step;
    this.vertex[1] = grid.at(y) + (crossingSumY / crossings) * grid.step;
    this.vertex[2] = grid.at(z) + (crossingSumZ / crossings) * grid.step;
  }

  /** One Newton step onto the surface, then the gradient there, by central differences, is the normal. */
  private settle() {
    const { sdf } = this;
    const nudge = this.grid.step * 0.25;
    let [vertexX, vertexY, vertexZ] = this.vertex;
    let gradientX = sdf(vertexX + nudge, vertexY, vertexZ) - sdf(vertexX - nudge, vertexY, vertexZ);
    let gradientY = sdf(vertexX, vertexY + nudge, vertexZ) - sdf(vertexX, vertexY - nudge, vertexZ);
    let gradientZ = sdf(vertexX, vertexY, vertexZ + nudge) - sdf(vertexX, vertexY, vertexZ - nudge);
    let length = Math.hypot(gradientX, gradientY, gradientZ) || 1;
    const distance = sdf(vertexX, vertexY, vertexZ);
    vertexX -= (distance * gradientX) / length;
    vertexY -= (distance * gradientY) / length;
    vertexZ -= (distance * gradientZ) / length;
    gradientX = sdf(vertexX + nudge, vertexY, vertexZ) - sdf(vertexX - nudge, vertexY, vertexZ);
    gradientY = sdf(vertexX, vertexY + nudge, vertexZ) - sdf(vertexX, vertexY - nudge, vertexZ);
    gradientZ = sdf(vertexX, vertexY, vertexZ + nudge) - sdf(vertexX, vertexY, vertexZ - nudge);
    length = Math.hypot(gradientX, gradientY, gradientZ) || 1;
    this.vertex.set([vertexX, vertexY, vertexZ]);
    this.normal.set([gradientX / length, gradientY / length, gradientZ / length]);
  }
}

/**
 * One vertex for every grid cell the surface passes through: at the average
 * of where the surface crosses the cell's edges, pulled onto the surface, and
 * shaded with the solid's own gradient, so curves stay smooth at any
 * resolution. `cellVertex` holds each cell's vertex index, or -1 for none.
 */
export function placeVertices(sdf: Sdf, grid: SurfaceGrid, field: Float32Array) {
  const { cells, points } = grid;
  const cellVertex = new Int32Array(cells * cells * cells).fill(-1);
  const positions: number[] = [];
  const normals: number[] = [];
  const cell = new Cell(sdf, grid);
  const corner = cell.corner;
  for (let z = 0; z < cells; z++)
    for (let y = 0; y < cells; y++)
      for (let x = 0; x < cells; x++) {
        let inside = 0;
        for (let cornerNumber = 0; cornerNumber < 8; cornerNumber++) {
          corner[cornerNumber] = field[x + (cornerNumber & 1) + points * (y + ((cornerNumber >> 1) & 1) + points * (z + ((cornerNumber >> 2) & 1)))];
          if (corner[cornerNumber] < 0) inside++;
        }
        if (inside === 0 || inside === 8) continue;
        cell.place(x, y, z);
        cellVertex[x + cells * (y + cells * z)] = positions.length / 3;
        positions.push(cell.vertex[0], cell.vertex[1], cell.vertex[2]);
        normals.push(cell.normal[0], cell.normal[1], cell.normal[2]);
      }
  return { cellVertex, positions, normals };
}
