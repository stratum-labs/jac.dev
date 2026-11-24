import { BallFlight } from "@/site/floor-scene/ball/ball-flight";
import { ballPiece } from "@/site/floor-scene/ball/ball-piece";
import { flatBall } from "@/site/floor-scene/ball/flat-ball";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Pose } from "@/ui/graphics/solid-stage/stage-types";

const { floor: FLOOR } = floorSceneLayout;
const { x: REST_X, z: REST_Z, radius: BALL } = floorSceneLayout.ball;
/** Flat, a leaked ball spreads about this much wider. */
const FLAT_SPREAD = 1.17;
const flight = new BallFlight();

/** Its shadow: this many radii across on the floor, growing by `growth` for each unit of height, and `opacity` dark, fading by `fade` for each unit. */
const SHADOW = { across: 1.05, growth: 0.45, opacity: 0.36, fade: 1.6 };

/** The ball dropped in from above, nearer the camera than where it comes to rest; with a slow leak, it goes flat once still. */
export function droppedBall(deflating: boolean): StagePiece {
  const flatness = deflating ? (time: number) => flight.leaked(time) : () => 0;
  return {
    ...ballPiece(deflating),
    pose: (time): Pose => {
      const { height, squash } = flight.bounce(time);
      const moved = flight.travel(time);
      // Squashed by a landing, it spreads to keep its volume, its underside on the floor.
      const tall = 1 - squash;
      const wide = 1 / Math.sqrt(tall);
      // It leaves the hand without spin and starts to roll once the floor grips it.
      const rolled = Math.max(0, moved - BallFlight.rollSpeed * flight.fall);
      return {
        position: [REST_X, FLOOR + height + BALL * tall, REST_Z + flight.travelled - moved],
        // Rolling toward -z turns it back about x by the distance over its radius.
        rotation: [-rolled / BALL, 0, 0],
        scale: [wide, tall, wide],
      };
    },
    morph: deflating ? { shape: flatBall(flight.restTurn), amount: flatness } : undefined,
    // Tight and dark on the floor, wider and fainter the higher the ball is, wider still as it spreads flat.
    shadow: (time) => {
      const { height } = flight.bounce(time);
      return {
        position: [REST_X, FLOOR, REST_Z + flight.travelled - flight.travel(time)],
        radius: BALL * (SHADOW.across + SHADOW.growth * height) * (1 + (FLAT_SPREAD - 1) * flatness(time)),
        opacity: SHADOW.opacity / (1 + SHADOW.fade * height),
      };
    },
  };
}
