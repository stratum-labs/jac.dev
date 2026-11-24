import { type Camera, type Object3D, Vector3 } from "three";

import { toFrameShare } from "@/ui/graphics/solid-stage/camera/to-frame-share";
import type { Vec3 } from "@/ui/graphics/vector/vec3";
import type { StageBleed, TrackedPiece } from "@/ui/graphics/solid-stage/stage-types";

/**
 * Where each piece's centre and anchors (points in its own space) are on
 * screen, as shares of the frame. Reads each piece's world matrix as of the
 * last render.
 *
 * @param camera The camera the last frame was drawn through.
 * @param pieces The pieces' meshes, as last drawn.
 * @param anchors Each piece's anchors in its own space, by index, if it has any.
 * @param bleed How far the canvas reaches past the frame, so shares are of the frame, not the canvas.
 */
export function trackPieces(
  camera: Camera,
  pieces: ReadonlyArray<Object3D>,
  anchors: ReadonlyArray<ReadonlyArray<Vec3> | undefined>,
  bleed?: StageBleed,
): TrackedPiece[] {
  const scratch = new Vector3();
  const centre = new Vector3();
  const out = new Vector3();
  const toCamera = new Vector3();
  return pieces.map((piece, i) => {
    piece.getWorldPosition(centre);
    toCamera.copy(camera.position).sub(centre).normalize();
    return {
      centre: toFrameShare(camera, centre, scratch, bleed),
      anchors: (anchors[i] ?? []).map((local) => {
        const world = new Vector3(...local).applyMatrix4(piece.matrixWorld);
        const facing = out.copy(world).sub(centre).normalize().dot(toCamera);
        return { ...toFrameShare(camera, world, scratch, bleed), facing };
      }),
    };
  });
}
