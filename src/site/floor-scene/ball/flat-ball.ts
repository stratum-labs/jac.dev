import { deflate } from "@/site/floor-scene/deflate";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import type { Vec3 } from "@/ui/graphics/vector/vec3";
import type { Morph } from "@/ui/graphics/solid-stage/stage-types";

/** The ball's skin gone flat, in its own space, given that it lies turned `turn` about x. */
export function flatBall(turn: number): Morph["shape"] {
  const flat = deflate(floorSceneLayout.ball.radius);
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const toFloor = ([x, y, z]: Vec3): Vec3 => [x, c * y - s * z, s * y + c * z];
  const fromFloor = ([x, y, z]: Vec3): Vec3 => [x, c * y + s * z, -s * y + c * z];
  return (point) => fromFloor(flat(toFloor(point)));
}
