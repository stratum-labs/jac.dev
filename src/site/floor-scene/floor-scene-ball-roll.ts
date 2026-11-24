import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { toFrame } from "@/ui/graphics/solid-stage/camera/to-frame";

/**
 * The ball rolling in from the right: from where it is just out of sight past
 * the canvas's right edge, slowing at a steady rate under rolling resistance
 * until it stops at rest, `duration` seconds later.
 */
export const floorSceneBallRoll = (() => {
  const { view, aspect, bleed, floor, ball } = floorSceneLayout;
  const edge = 1 + 2 * bleed.right;
  let from = ball.x;
  // Its nearest point to that edge, with room for its outline seen from the side.
  while (toFrame(view, aspect, [from - 1.2 * ball.radius, floor + ball.radius, ball.z])[0] < edge + 0.02) from += 0.02;
  return { from, duration: 2 };
})();
