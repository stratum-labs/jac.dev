/**
 * The grid a solid is meshed on: `cells` cells a side, spanning -`extent` to
 * +`extent` on every axis, so `cells + 1` sample points a side. Sample point
 * (x, y, z) is at index `x + points * (y + points * z)` and cell (x, y, z) at
 * `x + cells * (y + cells * z)`: x fastest, then y, then z. The meshing loops
 * do that arithmetic inline, since each solid is meshed once and a call per
 * point costs as much as the work.
 */
export class SurfaceGrid {
  /** Sample points a side: one more than the cells. */
  readonly points: number;
  /** The distance between neighbouring sample points. */
  readonly step: number;

  /**
   * @param extent Half the side of the cube sampled, centred on the origin.
   * @param cells Grid cells a side.
   */
  constructor(
    readonly extent: number,
    readonly cells: number,
  ) {
    this.points = cells + 1;
    this.step = (2 * extent) / cells;
  }

  /** Where sample point `i` lies along any axis. */
  at(i: number): number {
    return -this.extent + i * this.step;
  }
}
