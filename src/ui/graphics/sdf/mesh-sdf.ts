import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** A triangle mesh: xyz per vertex, a unit outward normal per vertex, three vertex indices per triangle. */
export type SurfaceMesh = { positions: Float32Array; normals: Float32Array; indices: Uint32Array };

/** The cube's 12 edges as pairs of corner numbers; corner bits are x, y, z. */
const EDGES = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7];
/** Side, in grid points, of the blocks sampled coarsely to skip empty space. */
const BLOCK = 4;

/**
 * Turns a solid into a smooth triangle mesh with surface nets: one vertex per
 * grid cell the surface passes through, pulled onto the surface and shaded
 * with the solid's own gradient, so curves stay smooth at any resolution.
 * Samples the cube from -extent to +extent on every axis.
 *
 * @param sdf The solid.
 * @param extent Half the side of the cube to sample, centred on the origin; the solid must fit inside it.
 * @param resolution Grid cells per axis: higher is smoother and slower.
 */
export function meshSdf(sdf: Sdf, extent: number, resolution: number): SurfaceMesh {
  const n = resolution;
  const s = n + 1;
  const step = (2 * extent) / n;
  const at = (i: number) => -extent + i * step;

  // Sample finely only near the surface. One sample at the centre of each
  // block of BLOCK³ points says how far the surface is; a block clear of it
  // takes that sample's sign everywhere, since a distance field never changes
  // faster than distance.
  const blocks = Math.ceil(s / BLOCK);
  const middle = (b: number) => at(b * BLOCK + (BLOCK - 1) / 2);
  const coarse = new Float32Array(blocks * blocks * blocks);
  for (let z = 0; z < blocks; z++)
    for (let y = 0; y < blocks; y++)
      for (let x = 0; x < blocks; x++) coarse[x + blocks * (y + blocks * z)] = sdf(middle(x), middle(y), middle(z));
  const clear = BLOCK * step;

  const field = new Float32Array(s * s * s);
  for (let z = 0; z < s; z++)
    for (let y = 0; y < s; y++)
      for (let x = 0; x < s; x++) {
        const near = coarse[((x / BLOCK) | 0) + blocks * (((y / BLOCK) | 0) + blocks * ((z / BLOCK) | 0))];
        field[x + s * (y + s * z)] = Math.abs(near) > clear ? near : sdf(at(x), at(y), at(z));
      }

  const cellVertex = new Int32Array(n * n * n).fill(-1);
  const positions: number[] = [];
  const normals: number[] = [];
  const corner = new Float32Array(8);
  const e = step * 0.25;

  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        let inside = 0;
        for (let c = 0; c < 8; c++) {
          const value = field[x + (c & 1) + s * (y + ((c >> 1) & 1) + s * (z + ((c >> 2) & 1)))];
          corner[c] = value;
          if (value < 0) inside++;
        }
        if (inside === 0 || inside === 8) continue;

        // Average where the surface crosses the cell's edges.
        let px = 0;
        let py = 0;
        let pz = 0;
        let crossings = 0;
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
        let vx = at(x) + (px / crossings) * step;
        let vy = at(y) + (py / crossings) * step;
        let vz = at(z) + (pz / crossings) * step;

        // One Newton step onto the surface, then the gradient there is the normal.
        for (let pass = 0; pass < 2; pass++) {
          const gx = sdf(vx + e, vy, vz) - sdf(vx - e, vy, vz);
          const gy = sdf(vx, vy + e, vz) - sdf(vx, vy - e, vz);
          const gz = sdf(vx, vy, vz + e) - sdf(vx, vy, vz - e);
          const length = Math.hypot(gx, gy, gz) || 1;
          if (pass === 0) {
            const d = sdf(vx, vy, vz);
            vx -= (d * gx) / length;
            vy -= (d * gy) / length;
            vz -= (d * gz) / length;
          } else {
            normals.push(gx / length, gy / length, gz / length);
          }
        }

        cellVertex[x + n * (y + n * z)] = positions.length / 3;
        positions.push(vx, vy, vz);
      }

  // A quad for every grid edge the surface crosses, joining the four cells around it.
  const indices: number[] = [];
  const cell = (x: number, y: number, z: number) => cellVertex[x + n * (y + n * z)];
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (flip) indices.push(a, c, b, a, d, c);
    else indices.push(a, b, c, a, c, d);
  };
  for (let z = 0; z < n; z++)
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const here = field[x + s * (y + s * z)] < 0;
        if (y > 0 && z > 0 && here !== field[x + 1 + s * (y + s * z)] < 0)
          quad(cell(x, y - 1, z - 1), cell(x, y, z - 1), cell(x, y, z), cell(x, y - 1, z), !here);
        if (x > 0 && z > 0 && here !== field[x + s * (y + 1 + s * z)] < 0)
          quad(cell(x - 1, y, z - 1), cell(x - 1, y, z), cell(x, y, z), cell(x, y, z - 1), !here);
        if (x > 0 && y > 0 && here !== field[x + s * (y + s * (z + 1))] < 0)
          quad(cell(x - 1, y - 1, z), cell(x, y - 1, z), cell(x, y, z), cell(x - 1, y, z), !here);
      }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint32Array(indices),
  };
}
