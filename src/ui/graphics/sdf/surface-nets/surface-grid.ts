/**
 * The grid a solid is meshed on: `cells` cells a side, spanning -`extent` to
 * +`extent` on every axis, so `cells + 1` sample points a side. Sample point
 * (x, y, z) is at index `x + points * (y + points * z)` and cell (x, y, z) at
 * `x + cells * (y + cells * z)`: x fastest, then y, then z. The meshing loops
 * do that arithmetic inline, since each solid is meshed once and a call per
 * point costs as much as the work.
 */
export class SurfaceGrid {
  readonly points: number;
  readonly step: number;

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
