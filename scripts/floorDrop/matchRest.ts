import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { conjugate } from "@/ui/graphics/quaternion/conjugate";
import { fromMat3 } from "@/ui/graphics/quaternion/fromMat3";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

import type { Landing } from "./Landing";

/** The turn about the vertical that best brings a landing's rest onto the scene's, and how far it misses. */
export type RestMatch = {
  turn: Quat;
  /** How far the best match is from a turn about the vertical alone: 0 when the rests are the same pose. */
  offLevel: number;
};

/**
 * The jack's own turns onto itself: a quarter turn about its point axis, and a
 * half turn about one ball arm, which swaps its two points. Every way it can
 * rest on three ends is one pose turned by one of these.
 */
const armAxis: Vec3 = [Math.cos(jackMarkSolid.arms.tilt), Math.sin(jackMarkSolid.arms.tilt), 0];
const symmetries: Quat[] = [0, 1, 2, 3].flatMap((quarters) => {
  const quarter = axisAngle([0, 0, 1], (quarters * Math.PI) / 2);
  return [quarter, multiply(quarter, axisAngle(armAxis, Math.PI))];
});
const restingTurn = fromMat3(jackMarkResting.rotation);

/** How `landing` must be turned about the vertical to rest as its jack does in the scene, by whichever symmetry fits best. */
export function matchRest(landing: Landing): RestMatch {
  const target = floorSceneLayout.jacks[landing.jack];
  const want = multiply(axisAngle([0, 1, 0], target.yaw), restingTurn);
  const turns = symmetries.map((symmetry) => multiply(multiply(want, symmetry), conjugate(landing.rest.orientation)));
  const level = turns.map(([x, , z]) => Math.hypot(x, z));
  const best = level.indexOf(Math.min(...level));
  const [, y, , w] = turns[best];
  return { turn: axisAngle([0, 1, 0], 2 * Math.atan2(y, w)), offLevel: level[best] };
}
