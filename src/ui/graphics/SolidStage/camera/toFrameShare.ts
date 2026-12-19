import type { Camera, Vector3 } from "three";

import type { FramePoint, StageBleed } from "@/ui/graphics/SolidStage/stageTypes";

const NO_BLEED: StageBleed = { left: 0, right: 0, top: 0, bottom: 0 };

/**
 * Writes into `into` where a world point is on screen as shares of the frame:
 * the canvas, less any `bleed` past it on each side. Writes rather than
 * returns, since it runs for every anchor every frame. `scratch` is overwritten.
 */
export function toFrameShare(camera: Camera, world: Vector3, into: FramePoint, scratch: Vector3, bleed: StageBleed = NO_BLEED) {
  const { x, y } = scratch.copy(world).project(camera);
  into.x = ((x + 1) / 2) * (1 + bleed.left + bleed.right) - bleed.left;
  into.y = ((1 - y) / 2) * (1 + bleed.top + bleed.bottom) - bleed.top;
}
