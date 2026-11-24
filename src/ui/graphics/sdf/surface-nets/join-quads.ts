import type { SurfaceGrid } from "@/ui/graphics/sdf/surface-nets/surface-grid";

/**
 * Triangle indices: a quad for every grid edge the surface crosses, joining
 * the vertices of the four cells around it, wound to face out of the solid.
 */
export function joinQuads(grid: SurfaceGrid, field: Float32Array, cellVertex: Int32Array): number[] {
  const indices: number[] = [];
  const { cells: n, points: s } = grid;
  const cell = (x: number, y: number, z: number) => cellVertex[x + n * (y + n * z)];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (flip) indices.push(a, c, b, a, d, c);
    else indices.push(a, b, c, a, c, d);
  };
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const here = field[x + s * (y + s * z)] < 0;
        if (y > 0 && z > 0 && here !== field[x + 1 + s * (y + s * z)] < 0) quad(cell(x, y - 1, z - 1), cell(x, y, z - 1), cell(x, y, z), cell(x, y - 1, z), !here);
        if (x > 0 && z > 0 && here !== field[x + s * (y + 1 + s * z)] < 0) quad(cell(x - 1, y, z - 1), cell(x - 1, y, z), cell(x, y, z), cell(x, y, z - 1), !here);
        if (x > 0 && y > 0 && here !== field[x + s * (y + s * (z + 1))] < 0) quad(cell(x - 1, y - 1, z), cell(x, y - 1, z), cell(x, y, z), cell(x - 1, y, z), !here);
      }
  return indices;
}
