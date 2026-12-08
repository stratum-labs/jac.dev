import type { SurfaceGrid } from "@/ui/graphics/sdf/surfaceNets/SurfaceGrid";

/**
 * Triangle indices: a quad for every grid edge the surface crosses, joining
 * the vertices of the four cells around it, wound to face out of the solid.
 */
export function joinQuads(grid: SurfaceGrid, field: Float32Array, cellVertex: Int32Array): number[] {
  const indices: number[] = [];
  const { cells, points } = grid;
  const cell = (x: number, y: number, z: number) => cellVertex[x + cells * (y + cells * z)];
  const quad = (first: number, second: number, third: number, fourth: number, flip: boolean) => {
    if (flip) indices.push(first, third, second, first, fourth, third);
    else indices.push(first, second, third, first, third, fourth);
  };
  for (let z = 0; z < cells; z++)
    for (let y = 0; y < cells; y++)
      for (let x = 0; x < cells; x++) {
        const here = field[x + points * (y + points * z)] < 0;
        if (y > 0 && z > 0 && here !== field[x + 1 + points * (y + points * z)] < 0) quad(cell(x, y - 1, z - 1), cell(x, y, z - 1), cell(x, y, z), cell(x, y - 1, z), !here);
        if (x > 0 && z > 0 && here !== field[x + points * (y + 1 + points * z)] < 0) quad(cell(x - 1, y, z - 1), cell(x - 1, y, z), cell(x, y, z), cell(x, y, z - 1), !here);
        if (x > 0 && y > 0 && here !== field[x + points * (y + points * (z + 1))] < 0) quad(cell(x - 1, y - 1, z), cell(x, y - 1, z), cell(x, y, z), cell(x - 1, y, z), !here);
      }
  return indices;
}
