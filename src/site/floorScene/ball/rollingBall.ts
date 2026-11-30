import { BallFlight } from "@/site/floorScene/ball/BallFlight";
import { ballPiece } from "@/site/floorScene/ball/ballPiece";
import { flatBall } from "@/site/floorScene/ball/flatBall";
import { floorSceneBallRoll } from "@/site/floorScene/floorSceneBallRoll";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { axisAngle } from "@/ui/graphics/quaternion/axisAngle";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Pose } from "@/ui/graphics/SolidStage/stageTypes";

const { floor: FLOOR } = floorSceneLayout;
const { x: REST_X, z: REST_Z, radius: BALL } = floorSceneLayout.ball;
/** Flat, a leaked ball spreads about this much wider. */
const FLAT_SPREAD = 1.17;
/**
 * How a lively ball lies once it has rolled to rest: its seam low across its
 * front, curving up to the right, where the camera sees the moulding best.
 * Set by turning the ball on the page by hand and reading back its pose. A
 * ball may roll in turned any way, so rolling straight in still ends here.
 */
const RESTING_TURN: Quat = [-0.5524, 0.3374, -0.2777, 0.7099];
const flight = new BallFlight();

/** The ball rolling in from the right as the jacks fall, to rest where the dropped ball would. */
export function rollingBall(deflating: boolean): StagePiece {
  // At rest it looks as the dropped ball does, and goes flat as it would, from when it stops.
  const flatness = deflating ? (time: number) => flight.leaked(time - floorSceneBallRoll.duration + flight.stillFrom) : () => 0;
  // A ball that goes flat ends as the dropped one does, so it settles flat side down; a lively one comes to rest showing its seam.
  const rest = deflating ? axisAngle([1, 0, 0], flight.restTurn) : RESTING_TURN;
  return {
    ...ballPiece(deflating),
    pose: (time): Pose => {
      const left = rollLeft(time);
      // Rolling toward -x turns it about z by the distance over its radius, ending as it rests.
      return { position: [REST_X + left, FLOOR + BALL, REST_Z], quaternion: multiply(axisAngle([0, 0, 1], -left / BALL), rest) };
    },
    morph: deflating ? { shape: flatBall(flight.restTurn), amount: flatness } : undefined,
    shadow: (time) => ({
      position: [REST_X + rollLeft(time), FLOOR, REST_Z],
      radius: BALL * 1.05 * (1 + (FLAT_SPREAD - 1) * flatness(time)),
      opacity: 0.36,
    }),
  };
}

/**
 * How far the ball still has to go `time` seconds in: it sets off as the
 * scene opens and slows at a steady rate under rolling resistance to stop at
 * rest, `floorSceneBallRoll.duration` seconds later.
 */
function rollLeft(time: number): number {
  const { from, duration } = floorSceneBallRoll;
  const remaining = 1 - Math.min(Math.max(time, 0), duration) / duration;
  return (from - REST_X) * remaining * remaining;
}
