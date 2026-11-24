import type { Camera, Vector3 } from "three";

import type { FramePoint, StageBleed } from "@/ui/graphics/solid-stage/stage-types";

const NO_BLEED: StageBleed = { left: 0, right: 0, top: 0, bottom: 0 };

/**
 * Where a world point is on screen as shares of the frame: the canvas, less
 * any `bleed` past it on each side. `scratch` is overwritten.
 */
export function toFrameShare(camera: Camera, world: Vector3, scratch: Vector3, bleed: StageBleed = NO_BLEED): FramePoint {
  const { x, y } = scratch.copy(world).project(camera);
  return {
    x: ((x + 1) / 2) * (1 + bleed.left + bleed.right) - bleed.left,
    y: ((1 - y) / 2) * (1 + bleed.top + bleed.bottom) - bleed.top,
  };
}
