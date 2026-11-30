import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";

/**
 * How high above the origin a vertical line through (x, z) leaves the top of
 * the view's frame: anything on that line higher than this is out of sight.
 * `beyond` raises the edge by that share of the frame's height, for a canvas
 * that reaches past its frame.
 */
export function frameTop({ fov, position, target }: StageView, x: number, z: number, beyond = 0): number {
  const forward = [target[0] - position[0], target[1] - position[1], target[2] - position[2]];
  const length = Math.hypot(forward[0], forward[1], forward[2]);
  const facing = forward.map((component) => component / length);
  // Right is forward × world up; the frame's own up is right × forward.
  const right = [-facing[2], 0, facing[0]].map((component, _, flatRight) => component / Math.hypot(flatRight[0], flatRight[2]));
  const up = [right[1] * facing[2] - right[2] * facing[1], right[2] * facing[0] - right[0] * facing[2], right[0] * facing[1] - right[1] * facing[0]];
  const half = Math.atan(Math.tan(((fov / 2) * Math.PI) / 180) * (1 + 2 * beyond));
  const edge = facing.map((component, i) => component * Math.cos(half) + up[i] * Math.sin(half));
  // The frame's top is the plane through the camera holding its right and the top edge's direction.
  const normal = [
    edge[1] * right[2] - edge[2] * right[1],
    edge[2] * right[0] - edge[0] * right[2],
    edge[0] * right[1] - edge[1] * right[0],
  ];
  return position[1] - (normal[0] * (x - position[0]) + normal[2] * (z - position[2])) / normal[1];
}
