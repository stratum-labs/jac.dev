import type { Sdf } from "@/ui/graphics/sdf/Sdf";
import type { SurfaceGrid } from "@/ui/graphics/sdf/surfaceNets/SurfaceGrid";

/** Side, in grid points, of the blocks sampled coarsely to skip empty space. */
const BLOCK = 4;

/**
 * The solid's distance at every point of `grid`. Samples finely only near the
 * surface: one sample at the centre of each block of BLOCK³ points says how
 * far the surface is, and a block clear of it takes that sample everywhere,
 * since a distance field never changes faster than distance.
 */
export function sampleField(sdf: Sdf, grid: SurfaceGrid): Float32Array {
  const { points, step, extent } = grid;
  const at = (i: number) => -extent + i * step;
  const blocks = Math.ceil(points / BLOCK);
  const middle = (block: number) => at(block * BLOCK + (BLOCK - 1) / 2);
  const coarse = new Float32Array(blocks * blocks * blocks);
  for (let z = 0; z < blocks; z++)
    for (let y = 0; y < blocks; y++)
      for (let x = 0; x < blocks; x++) coarse[x + blocks * (y + blocks * z)] = sdf(middle(x), middle(y), middle(z));
  const clear = BLOCK * step;

  const field = new Float32Array(points * points * points);
  for (let z = 0; z < points; z++)
    for (let y = 0; y < points; y++)
      for (let x = 0; x < points; x++) {
        const near = coarse[((x / BLOCK) | 0) + blocks * (((y / BLOCK) | 0) + blocks * ((z / BLOCK) | 0))];
        field[x + points * (y + points * z)] = Math.abs(near) > clear ? near : sdf(at(x), at(y), at(z));
      }
  return field;
}
