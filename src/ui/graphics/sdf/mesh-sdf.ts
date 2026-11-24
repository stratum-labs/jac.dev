import type { Sdf } from "@/ui/graphics/sdf/sdf";
import { joinQuads } from "@/ui/graphics/sdf/surface-nets/join-quads";
import { placeVertices } from "@/ui/graphics/sdf/surface-nets/place-vertices";
import { sampleField } from "@/ui/graphics/sdf/surface-nets/sample-field";
import { SurfaceGrid } from "@/ui/graphics/sdf/surface-nets/surface-grid";

/** A triangle mesh: xyz per vertex, a unit outward normal per vertex, three vertex indices per triangle. */
export type SurfaceMesh = { positions: Float32Array; normals: Float32Array; indices: Uint32Array };

/**
 * Turns a solid into a smooth triangle mesh with surface nets: sample its
 * distance on a grid, place a vertex in every cell the surface passes
 * through, and join neighbouring cells' vertices into quads.
 *
 * @param sdf The solid.
 * @param extent Half the side of the cube to sample, centred on the origin; the solid must fit inside it.
 * @param resolution Grid cells per axis: higher is smoother and slower.
 */
export function meshSdf(sdf: Sdf, extent: number, resolution: number): SurfaceMesh {
  const grid = new SurfaceGrid(extent, resolution);
  const field = sampleField(sdf, grid);
  const { cellVertex, positions, normals } = placeVertices(sdf, grid, field);
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint32Array(joinQuads(grid, field, cellVertex)),
  };
}
