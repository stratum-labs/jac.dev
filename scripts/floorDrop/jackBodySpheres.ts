import { floorSceneLayout } from "@/site/floorScene/floorSceneLayout";

import { jackBody } from "../physics/jackBody";

/** The scene's jack, at its size, as the solver's spheres. */
export const jackBodySpheres = jackBody.spheres(floorSceneLayout.jackSize);
