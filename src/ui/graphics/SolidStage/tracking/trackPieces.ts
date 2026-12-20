import { type Camera, type Object3D, Vector3 } from "three";

import { toFrameShare } from "@/ui/graphics/SolidStage/camera/toFrameShare";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { StageBleed, TrackedPiece } from "@/ui/graphics/SolidStage/stageTypes";

const NO_ANCHORS: ReadonlyArray<Vec3> = [];
/** Reused on every call: tracking runs every frame, so it makes no vectors of its own. */
const centre = new Vector3();
const world = new Vector3();
const toCamera = new Vector3();
const outward = new Vector3();
const scratch = new Vector3();

/**
 * Writes into `into` where each piece's centre and anchors (points in its own
 * space) are on screen, as shares of the frame, reading each piece's world
 * matrix as of the last render. Each entry is made on the first call and
 * rewritten in place after, so tracking every frame makes no garbage.
 *
 * @param camera The camera the last frame was drawn through.
 * @param pieces The pieces' meshes, as last drawn.
 * @param anchors Each piece's anchors in its own space, by index, if it has any.
 * @param into Where each piece is on screen, by index: what the last call wrote, or empty.
 * @param bleed How far the canvas reaches past the frame, so shares are of the frame, not the canvas.
 */
export function trackPieces(
  camera: Camera,
  pieces: ReadonlyArray<Object3D>,
  anchors: ReadonlyArray<ReadonlyArray<Vec3> | undefined>,
  into: TrackedPiece[],
  bleed?: StageBleed,
) {
  for (let i = 0; i < pieces.length; i++) {
    const piece = pieces[i];
    const local = anchors[i] ?? NO_ANCHORS;
    const tracked = (into[i] ??= emptyTrack(local.length));
    piece.getWorldPosition(centre);
    toCamera.copy(camera.position).sub(centre).normalize();
    toFrameShare(camera, centre, tracked.centre, scratch, bleed);
    for (let j = 0; j < local.length; j++) {
      const point = local[j];
      const anchor = tracked.anchors[j];
      world.set(point[0], point[1], point[2]).applyMatrix4(piece.matrixWorld);
      toFrameShare(camera, world, anchor, scratch, bleed);
      anchor.facing = outward.copy(world).sub(centre).normalize().dot(toCamera);
    }
  }
}

/** A piece's entry before it is first written: its centre and `anchors` anchors, all at the frame's corner. */
function emptyTrack(anchors: number): TrackedPiece {
  return { centre: { x: 0, y: 0 }, anchors: Array.from({ length: anchors }, () => ({ x: 0, y: 0, facing: 0 })) };
}
