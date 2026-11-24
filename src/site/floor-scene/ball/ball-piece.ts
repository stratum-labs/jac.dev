import { ballSolid } from "@/site/floor-scene/ball/ball-solid";
import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import type { StagePiece } from "@/ui/graphics/solid-stage/solid-stage";
import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

const BALL = floorSceneLayout.ball.radius;

/** What annotations follow on the ball: its outline, six points round it. */
const outline: ReadonlyArray<Vec3> = [
  [BALL, 0, 0],
  [-BALL, 0, 0],
  [0, BALL, 0],
  [0, -BALL, 0],
  [0, 0, BALL],
  [0, 0, -BALL],
];

/**
 * What every ball shares, however it moves: its solid, its sage rubber, its
 * outline, and how a mouse turns it: round, any way, still sitting on the
 * floor; gone flat, only spinning where it lies, so its flat side stays down.
 */
export function ballPiece(deflating: boolean): Pick<StagePiece, "solid" | "extent" | "tone" | "finish" | "drag" | "anchors"> {
  return {
    solid: ballSolid,
    extent: BALL * 1.1,
    tone: "accent",
    finish: { light: "sage-rubber", dark: "sage-rubber" },
    drag: deflating ? "upright" : "free",
    anchors: outline,
  };
}
