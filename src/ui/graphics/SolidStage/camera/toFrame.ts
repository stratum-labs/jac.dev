import { cameraBasis } from "@/ui/graphics/SolidStage/camera/cameraBasis";
import type { StageView } from "@/ui/graphics/SolidStage/stageTypes";
import { dot } from "@/ui/graphics/vector/dot";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/**
 * Where `point` falls in the view's frame of width over height `aspect`:
 * across from -1 (left edge) to 1 (right edge), and up from -1 to 1.
 */
export function toFrame(view: StageView, aspect: number, point: Vec3): [x: number, y: number] {
  const { facing, right, up } = cameraBasis(view);
  const offset = subtract(point, view.position);
  const spread = Math.tan(((view.fov / 2) * Math.PI) / 180) * dot(offset, facing);
  return [dot(offset, right) / (spread * aspect), dot(offset, up) / spread];
}
