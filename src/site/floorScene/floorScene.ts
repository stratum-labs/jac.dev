import { droppedBall } from "@/site/floorScene/ball/droppedBall";
import { rollingBall } from "@/site/floorScene/ball/rollingBall";
import { floorDrop } from "@/site/floorScene/floorDrop";
import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";
import { droppedJack } from "@/site/floorScene/jacks/droppedJack";
import { restingJack } from "@/site/floorScene/jacks/restingJack";
import type { StagePiece } from "@/ui/graphics/SolidStage/SolidStage";
import type { SchemeFinish, StageBleed, StageFloor, StageView } from "@/ui/graphics/SolidStage/stageTypes";

const { floor: FLOOR, jacks, view, aspect, bleed } = floorSceneLayout;

/**
 * How the ball ends: `lively` comes to rest and stays round; `deflating` has
 * a slow leak and goes flat once it is still.
 */
export type FloorSceneBall = "lively" | "deflating";

/** What falls in to open the scene: the ball, among jacks already down, or the jacks, as the ball rolls in. */
export type FloorSceneDrop = "ball" | "jacks";

export type FloorSceneOptions = {
  /** The jacks' finishes: the one up front, back left and back right. */
  finishes: readonly [SchemeFinish, SchemeFinish, SchemeFinish];
  drop: FloorSceneDrop;
  ball: FloorSceneBall;
  label: string;
};

export type FloorScene = {
  /** How far the canvas reaches past its frame, so what falls and rolls in fades in rather than crossing a border. */
  bleed?: StageBleed;
  pieces: ReadonlyArray<StagePiece>;
  view: StageView;
  floor: StageFloor;
  /** The stage's own finish, which sets the rim light: the front jack's. */
  finish: SchemeFinish;
  aspect: number;
  stillAt: number;
  label: string;
};

/**
 * Three identical jacks close together on one floor, one up front and two
 * behind, and a sage rubber ball in front of them. One of two things falls in
 * from above to open it: the ball, which bounces lower each time and rolls on
 * away from the camera to rest (and, with a slow leak, then goes flat); or
 * the jacks, let go one after another, falling, bouncing and tumbling as
 * rigid bodies (baked offline, see scripts/bakeFloorDrop.ts) to rest where
 * the ball already waits. Everything casts its shadow on the floor. Lengths
 * are in units of one jack arm; time in seconds.
 *
 * Build it once, at module level: a new scene rebuilds the stage.
 */
export function createFloorScene({ finishes, drop, ball, label }: FloorSceneOptions): FloorScene {
  const opens = Math.min(...floorDrop.seen);
  const jack = (finish: SchemeFinish, index: number) =>
    drop === "jacks" ? droppedJack(index, finish, opens) : restingJack(jacks[index], finish);
  return {
    pieces: [...finishes.map(jack), drop === "jacks" ? rollingBall(ball === "deflating") : droppedBall(ball === "deflating")],
    bleed: drop === "jacks" ? bleed : undefined,
    view,
    floor: { height: FLOOR, reach: 4, shadow: 0.2 },
    finish: finishes[0],
    aspect,
    // Long after the drop, with the ball at rest (and flat, if it leaks): the still frame when motion is reduced.
    stillAt: 30,
    label,
  };
}
