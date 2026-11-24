import type { Sdf } from "@/ui/graphics/sdf/sdf";
import { meshSdf } from "@/ui/graphics/sdf/mesh-sdf";
import type { ScenePiece } from "@/ui/graphics/solid-stage/stage-types";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";

/** Hands the main thread back between solids, so the page can paint and answer input while a stage meshes. */
const breather = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

/**
 * Meshes each distinct solid once, however many pieces share it, one solid
 * per task. Resolves to undefined if `cancelled` turns true part way.
 *
 * @param pieces The stage's pieces, solids not yet meshed.
 * @param resolution Grid cells per axis, for a piece that names none of its own.
 * @param cancelled Checked between solids; true stops the work, as when the stage unmounts.
 */
export async function meshPieces(
  pieces: ReadonlyArray<StagePiece>,
  resolution: number,
  cancelled: () => boolean,
): Promise<ScenePiece[] | undefined> {
  const surfaces = new Map<Sdf, ScenePiece["surface"]>();
  const scenePieces: ScenePiece[] = [];
  for (const { solid, extent, resolution: finer, drag = "free", ...piece } of pieces) {
    let surface = surfaces.get(solid);
    if (!surface) {
      await breather();
      if (cancelled()) return undefined;
      surfaces.set(solid, (surface = meshSdf(solid, extent, finer ?? resolution)));
    }
    scenePieces.push({ ...piece, surface, drag });
  }
  return scenePieces;
}
