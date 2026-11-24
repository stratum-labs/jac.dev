import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";

import { jackBody } from "../physics/jack-body";

/** The scene's jack, at its size, as the solver's spheres. */
export const jackBodySpheres = jackBody.spheres(floorSceneLayout.jackSize);
