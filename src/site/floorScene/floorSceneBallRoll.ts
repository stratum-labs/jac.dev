import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { toFrame } from "@/ui/graphics/SolidStage/camera/toFrame";

/**
 * The ball rolling in from the right: from where it is just out of sight past
 * the canvas's right edge, slowing at a steady rate under rolling resistance
 * until it stops at rest, `duration` seconds later.
 */
/** Room kept for the ball's outline seen from the side, in radii; and how far past the canvas edge it starts, in frame units, found in steps of `STEP`. */
const OUTLINE_ROOM = 1.2;
const MARGIN = 0.02;
const STEP = 0.02;

/**
 * Where the rolling ball starts (`from`, just out of sight past the canvas's right edge) and how long it takes to stop, in seconds. Read by the scene and the drop's bake.
 */
export const floorSceneBallRoll = (() => {
  const { view, aspect, bleed, floor, ball } = floorSceneLayout;
  const edge = 1 + 2 * bleed.right;
  let from = ball.x;
  // Its nearest point to that edge, with room for its outline seen from the side.
  while (toFrame(view, aspect, [from - OUTLINE_ROOM * ball.radius, floor + ball.radius, ball.z])[0] < edge + MARGIN) from += STEP;
  return { from, duration: 2 };
})();
