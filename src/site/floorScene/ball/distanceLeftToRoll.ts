import { floorSceneBallRoll } from "@/site/floorScene/floorSceneBallRoll";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";

/**
 * How far the rolling ball still has to go, along x, `time` seconds after it
 * sets off: it slows at a steady rate under rolling resistance to stop at
 * rest, `floorSceneBallRoll.duration` seconds later. Read by the scene and the
 * drop's bake, so the bake keeps the jacks clear of the ball the page draws.
 */
export function distanceLeftToRoll(time: number): number {
  const { from, duration } = floorSceneBallRoll;
  const remaining = 1 - Math.min(Math.max(time, 0), duration) / duration;
  return (from - floorSceneLayout.ball.x) * remaining * remaining;
}
