import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { frameTop } from "@/ui/graphics/SolidStage/camera/frameTop";

import type { Sphere } from "./jackSpheres";

/**
 * Whether any of `sphere` shows below the top of the scene's canvas.
 *
 * @param margin Raises the top edge by this much, to keep room above it.
 */
export function inSight({ centre, radius }: Sphere, margin = 0): boolean {
  const { view, bleed } = floorSceneLayout;
  return centre[1] - radius < frameTop(view, centre[0], centre[2], bleed.top) + margin;
}
