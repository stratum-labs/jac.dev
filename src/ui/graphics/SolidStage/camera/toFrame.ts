import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * Where `point` falls in the view's frame of width over height `aspect`:
 * across from -1 (left edge) to 1 (right edge), and up from -1 to 1.
 */
export function toFrame({ fov, position, target }: StageView, aspect: number, point: Vec3): [x: number, y: number] {
  const forward = [target[0] - position[0], target[1] - position[1], target[2] - position[2]];
  const length = Math.hypot(forward[0], forward[1], forward[2]);
  const facing = forward.map((component) => component / length);
  const across = Math.hypot(facing[0], facing[2]);
  const right = [-facing[2] / across, 0, facing[0] / across];
  const up = [right[1] * facing[2] - right[2] * facing[1], right[2] * facing[0] - right[0] * facing[2], right[0] * facing[1] - right[1] * facing[0]];
  const offset = [point[0] - position[0], point[1] - position[1], point[2] - position[2]];
  const depth = offset[0] * facing[0] + offset[1] * facing[1] + offset[2] * facing[2];
  const spread = Math.tan(((fov / 2) * Math.PI) / 180) * depth;
  return [(offset[0] * right[0] + offset[1] * right[1] + offset[2] * right[2]) / (spread * aspect), (offset[0] * up[0] + offset[1] * up[1] + offset[2] * up[2]) / spread];
}
