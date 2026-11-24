import type { Vec3 } from "@/ui/graphics/vector/vec3";
import type { StageView } from "@/ui/graphics/solid-stage/stage-types";

/**
 * Where `point` falls in the view's frame of width over height `aspect`:
 * across from -1 (left edge) to 1 (right edge), and up from -1 to 1.
 */
export function toFrame({ fov, position, target }: StageView, aspect: number, point: Vec3): [x: number, y: number] {
  const forward = [target[0] - position[0], target[1] - position[1], target[2] - position[2]];
  const length = Math.hypot(forward[0], forward[1], forward[2]);
  const f = forward.map((c) => c / length);
  const across = Math.hypot(f[0], f[2]);
  const right = [-f[2] / across, 0, f[0] / across];
  const up = [right[1] * f[2] - right[2] * f[1], right[2] * f[0] - right[0] * f[2], right[0] * f[1] - right[1] * f[0]];
  const d = [point[0] - position[0], point[1] - position[1], point[2] - position[2]];
  const depth = d[0] * f[0] + d[1] * f[1] + d[2] * f[2];
  const spread = Math.tan(((fov / 2) * Math.PI) / 180) * depth;
  return [(d[0] * right[0] + d[1] * right[1] + d[2] * right[2]) / (spread * aspect), (d[0] * up[0] + d[1] * up[1] + d[2] * up[2]) / spread];
}
