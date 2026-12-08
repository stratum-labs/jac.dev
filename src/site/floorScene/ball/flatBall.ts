import { deflate } from "@/site/floorScene/deflate";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import type { Morph } from "@/ui/graphics/SolidStage/stageTypes";

/** The ball's skin gone flat, in its own space, given that it lies turned `turn` about x. */
export function flatBall(turn: number): Morph["shape"] {
  const flat = deflate(floorSceneLayout.ball.radius);
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const toFloor = ([x, y, z]: Vec3): Vec3 => [x, cos * y - sin * z, sin * y + cos * z];
  const fromFloor = ([x, y, z]: Vec3): Vec3 => [x, cos * y + sin * z, -sin * y + cos * z];
  return (point) => fromFloor(flat(toFloor(point)));
}
