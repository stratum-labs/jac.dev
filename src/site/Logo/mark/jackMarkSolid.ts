import type { Sdf } from "@/ui/graphics/sdf/Sdf";
import { roundCone } from "@/ui/graphics/sdf/shapes/roundCone";
import { sphere } from "@/ui/graphics/sdf/shapes/sphere";
import { bounded } from "@/ui/graphics/sdf/operations/bounded";
import { rotateZ } from "@/ui/graphics/sdf/operations/rotateZ";
import { smoothUnion } from "@/ui/graphics/sdf/operations/smoothUnion";
import { translate } from "@/ui/graphics/sdf/operations/translate";

const ARM = 1;
const HUB = 0.18;
const ROOT = 0.15;
const NECK = 0.068;
const NECK_AT = 0.66;
const BALL = 0.15;
const BALL_AT = 0.82;
const TIP = 0.026;
const TIP_AT = 0.94;
/** Fillets where the arms meet the hub, and where each neck swells into its ball. */
const FILLET = 0.1;
const SWELL = 0.09;
/** The cross-arm tilts a touch, like the logo's. */
const TILT = -0.1;

/** A size given as a fraction of one arm, in the solid's units. */
const arms = (fraction: number) => fraction * ARM;

function ballArm(towardX: number, towardY: number): Sdf {
  return smoothUnion(
    arms(SWELL),
    roundCone(0, 0, 0, towardX * arms(NECK_AT), towardY * arms(NECK_AT), 0, arms(ROOT), arms(NECK)),
    translate(sphere(arms(BALL)), towardX * arms(BALL_AT), towardY * arms(BALL_AT), 0),
  );
}

function pointArm(towardZ: number): Sdf {
  return roundCone(0, 0, 0, 0, 0, towardZ * arms(TIP_AT), arms(ROOT), arms(TIP));
}

const jack = smoothUnion(
  arms(FILLET),
  sphere(arms(HUB)),
  ballArm(1, 0),
  ballArm(-1, 0),
  ballArm(0, 1),
  ballArm(0, -1),
  pointArm(1),
  pointArm(-1),
);

const EXTENT = ARM * 1;

/**
 * The jack's six rounded ends in its own space, tilt included: the four balls
 * along +x, -x, +y and -y, then the two points along +z and -z.
 */
const ends = (() => {
  const cosTilt = Math.cos(TILT);
  const sinTilt = Math.sin(TILT);
  const ball = (towardX: number, towardY: number) => ({
    centre: [(towardX * cosTilt - towardY * sinTilt) * arms(BALL_AT), (towardX * sinTilt + towardY * cosTilt) * arms(BALL_AT), 0] as const,
    radius: arms(BALL),
  });
  const point = (towardZ: number) => ({ centre: [0, 0, towardZ * arms(TIP_AT)] as const, radius: arms(TIP) });
  return [ball(1, 0), ball(-1, 0), ball(0, 1), ball(0, -1), point(1), point(-1)] as const;
})();

/**
 * The JAC mark as a solid, and what else needs its shape: a jack, centred on
 * the origin, posed as the logo draws it when seen from +z. Shaped after cast
 * toy jacks: six thick arms meet in a hub with wide fillets. Four lie in the
 * picture plane, narrow to a neck and swell into a ball; the two facing toward
 * and away from the viewer are straight cones from the hub to a point. Sizes
 * are fractions of one arm.
 */
export const jackMarkSolid = {
  /**
   * The solid itself. Seen straight down its z axis, +y at the top, it is
   * also the flat logo: `silhouette` cuts the logo's outline from it, so a
   * flat logo and the 3D jack never disagree.
   */
  sdf: bounded(rotateZ(jack, TILT), 0, 0, 0, EXTENT) as Sdf,
  /** Half the side of a cube centred on the origin that holds the whole jack. */
  extent: EXTENT,
  /**
   * The jack's arms, for anything that needs its shape other than as a solid,
   * such as a physics body: each arm's radius where it leaves the hub (`root`),
   * at its neck and at its end, and how far along it each sits; the cross-arm's tilt.
   */
  arms: {
    hub: arms(HUB),
    root: arms(ROOT),
    neck: arms(NECK),
    neckAt: arms(NECK_AT),
    ball: arms(BALL),
    ballAt: arms(BALL_AT),
    tip: arms(TIP),
    tipAt: arms(TIP_AT),
    tilt: TILT,
  },
  /** The six ends, balls then points, each the centre and radius of the curve a floor would touch. */
  ends,
  label: "The JAC mark: a jack, seen from above.",
} as const;
