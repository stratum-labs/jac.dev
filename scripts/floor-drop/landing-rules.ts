import { bakeConfig } from "./bake-config";
import type { Landing } from "./landing";
import { matchRest } from "./match-rest";

/** It comes to rest within `bakeConfig.settleBy` of being let go. */
const settlesInTime = (landing: Landing) => landing.settled;

/** It rests on three ends, as a tossed jack does: never balanced on two, or propped on a ball arm. */
const restsOnThreeEnds = (landing: Landing) => landing.endsDown === 3;

/** It stays near where it first lands: one that tumbles far looks thrown, not dropped. */
const staysNearLanding = (landing: Landing) => landing.travel <= bakeConfig.maxTravel;

/** A turn about the vertical alone brings its rest onto the scene's, so moving it there keeps it a true fall. */
const restsLikeTheScene = (landing: Landing) => matchRest(landing).offLevel <= bakeConfig.levelTolerance;

/** What a simulated landing must do before it is fitted to the scene, cheapest first. */
export const landingRules: ReadonlyArray<(landing: Landing) => boolean> = [settlesInTime, restsOnThreeEnds, staysNearLanding, restsLikeTheScene];
