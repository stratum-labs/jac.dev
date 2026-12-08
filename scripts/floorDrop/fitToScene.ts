import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import { rotateVector } from "@/ui/graphics/quaternion/rotateVector";
import { add } from "@/ui/graphics/vector/add";
import { subtract } from "@/ui/graphics/vector/subtract";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

import { Fall } from "./Fall";
import type { Frame } from "./Frame";
import { jackSpheres } from "./jackSpheres";
import type { Landing } from "./Landing";
import { matchRest } from "./matchRest";

/**
 * Turns and slides a whole landing so it comes to rest on its jack's place in
 * the scene. A level floor under vertical gravity looks the same after any
 * turn about the vertical or slide across it, so the moved fall is still a
 * true fall. Any overlap with the floor the solver left is closed.
 */
export function fitToScene(landing: Landing): Fall {
  const { floor, jackSize, jacks } = floorSceneLayout;
  const target = jacks[landing.jack];
  const goal: Vec3 = [target.x, floor + jackMarkResting.lift * jackSize, target.z];
  const { turn } = matchRest(landing);
  const frames = landing.frames.map(({ position, orientation }): Frame => {
    const moved: Frame = { position: add(goal, rotateVector(turn, subtract(position, landing.rest.position))), orientation: multiply(turn, orientation) };
    const lowest = Math.min(...jackSpheres(moved).map(({ centre, radius }) => centre[1] - radius));
    if (lowest >= floor) return moved;
    return { ...moved, position: [moved.position[0], moved.position[1] + (floor - lowest), moved.position[2]] };
  });
  return new Fall(landing.jack, landing.seed, frames);
}
