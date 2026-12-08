import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { cross } from "@/ui/graphics/vector/cross";
import { normalize } from "@/ui/graphics/vector/normalize";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** The directions a camera looks along, each of length 1: `facing` toward its target, and its frame's `right` and `up`. */
export type CameraBasis = { facing: Vec3; right: Vec3; up: Vec3 };

/**
 * The camera's own directions, as a view with no roll has them: `right` level
 * with the floor, square to where it faces, and `up` square to both.
 */
export function cameraBasis({ position, target }: Pick<StageView, "position" | "target">): CameraBasis {
  const facing = normalize(subtract(target, position));
  const right = normalize([-facing[2], 0, facing[0]]);
  return { facing, right, up: cross(right, facing) };
}
