import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";

import { bakeConfig } from "./bake-config";
import type { Fall } from "./fall";
import { inSight } from "./in-sight";
import { jackSpheres } from "./jack-spheres";
import { spheresTouch } from "./spheres-touch";

const { ball, floor } = floorSceneLayout;
const waitingBall = { centre: [ball.x, floor + ball.radius, ball.z] as const, radius: ball.radius };

/** It starts wholly above the canvas, so it falls into sight rather than appearing. */
const startsOutOfSight = (fall: Fall) => !jackSpheres(fall.frames[0]).some((sphere) => inSight(sphere, bakeConfig.hiddenAbove));

/** It never comes near the ball waiting on the floor. */
const missesWaitingBall = (fall: Fall) => !fall.frames.some((frame) => jackSpheres(frame).some((sphere) => spheresTouch(sphere, waitingBall)));

/** What a fall fitted to the scene must do, on its own, to be used. */
export const fallRules: ReadonlyArray<(fall: Fall) => boolean> = [startsOutOfSight, missesWaitingBall];
