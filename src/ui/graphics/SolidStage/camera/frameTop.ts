import { cameraBasis } from "@/ui/graphics/SolidStage/camera/cameraBasis";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { add } from "@/ui/graphics/vector/add";
import { cross } from "@/ui/graphics/vector/cross";
import { scale } from "@/ui/graphics/vector/scale";

/**
 * How high above the origin a vertical line through (x, z) leaves the top of
 * the view's frame: anything on that line higher than this is out of sight.
 * `beyond` raises the edge by that share of the frame's height, for a canvas
 * that reaches past its frame.
 */
export function frameTop(view: StageView, x: number, z: number, beyond = 0): number {
  const { facing, right, up } = cameraBasis(view);
  const { position } = view;
  const half = Math.atan(Math.tan(((view.fov / 2) * Math.PI) / 180) * (1 + 2 * beyond));
  const edge = add(scale(facing, Math.cos(half)), scale(up, Math.sin(half)));
  // The frame's top is the plane through the camera holding its right and the top edge's direction.
  const normal = cross(edge, right);
  return position[1] - (normal[0] * (x - position[0]) + normal[2] * (z - position[2])) / normal[1];
}
