import { cameraBasis } from "@/ui/graphics/SolidStage/camera/cameraBasis";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { add } from "@/ui/graphics/vector/add";
import { scale } from "@/ui/graphics/vector/scale";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/**
 * Where a point of the view's frame lands on the level plane at `height`:
 * the point `toFrame` puts there, so a scene can lay things out by where
 * they'll be seen.
 * @param aspect The frame's width over its height.
 * @param point Across from -1 (left edge) to 1 (right edge), and up from -1 to 1.
 */
export function fromFrame(view: StageView, aspect: number, [x, y]: readonly [number, number], height = 0): Vec3 {
  const { facing, right, up } = cameraBasis(view);
  const spread = Math.tan(((view.fov / 2) * Math.PI) / 180);
  const ray = add(facing, add(scale(right, x * spread * aspect), scale(up, y * spread)));
  return add(view.position, scale(ray, (height - view.position[1]) / ray[1]));
}
