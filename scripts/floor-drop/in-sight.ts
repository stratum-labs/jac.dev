import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { frameTop } from "@/ui/graphics/solid-stage/camera/frame-top";

import type { Sphere } from "./jack-spheres";

/**
 * Whether any of `sphere` shows below the top of the scene's canvas.
 *
 * @param margin Raises the top edge by this much, to keep room above it.
 */
export function inSight({ centre, radius }: Sphere, margin = 0): boolean {
  const { view, bleed } = floorSceneLayout;
  return centre[1] - radius < frameTop(view, centre[0], centre[2], bleed.top) + margin;
}
