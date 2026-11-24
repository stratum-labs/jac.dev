import { floorSceneLayout } from "@/site/floor-scene/floor-scene-layout";
import { rotateY } from "@/ui/graphics/sdf/operations/rotate-y";
import { rotateZ } from "@/ui/graphics/sdf/operations/rotate-z";
import { smoothSubtract } from "@/ui/graphics/sdf/operations/smooth-subtract";
import { sphere } from "@/ui/graphics/sdf/shapes/sphere";
import { torus } from "@/ui/graphics/sdf/shapes/torus";

const BALL = floorSceneLayout.ball.radius;
/** A moulded rubber ball: a fine groove runs round it where the mould's halves met. */
const SEAM = 0.018;

/**
 * The rubber ball as a solid. The seam's ring stands upright, turned a
 * little, so it arcs across the side the camera sees rather than hiding round
 * the outline. The turn is built into the solid so the ball still squashes
 * straight down as it lands.
 */
export const ballSolid = rotateY(rotateZ(smoothSubtract(0.009, sphere(BALL), torus(BALL, SEAM)), Math.PI / 2), 0.3);
