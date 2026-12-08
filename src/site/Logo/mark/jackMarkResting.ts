import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { rotateBy } from "@/ui/graphics/sdf/operations/rotateBy";
import { restOnFloor } from "@/ui/graphics/sdf/restOnFloor";

/**
 * The mark's jack set down the way a tossed jack lands: on three of its ends,
 * two balls and a point, all touching the floor. Every way a jack can land on
 * three ends is this pose turned about the vertical or mirrored.
 */
const [, ballX, , ballY, , pointZ] = jackMarkSolid.ends;
const rest = restOnFloor([ballX, ballY, pointZ]);

/** The mark's jack turned to rest on a floor below it, centred on the origin. */
export const jackMarkResting = {
  sdf: rotateBy(jackMarkSolid.sdf, rest.rotation),
  /** How far above the floor the resting jack's centre sits, in arms. */
  lift: rest.lift,
  /** The turn that sets the mark's jack down on the floor, as a row-major rotation matrix. */
  rotation: rest.rotation,
};
