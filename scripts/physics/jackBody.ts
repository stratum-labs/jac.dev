import { scale } from "@/ui/graphics/vector/scale";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";

import type { BodySphere } from "./SphereBody";

/** Where each arm's run of spheres sits, as shares of the way from the hub to its end: a point arm's evenly toward its tip, a ball arm's stopping short of its ball. */
const ALONG = { point: [0.2, 0.35, 0.5, 0.65, 0.8], ball: [0.2, 0.32, 0.45, 0.58, 0.7] };
/** Past its neck a ball arm's spheres swell a little, filling the turn into the ball. */
const NECK_FILL = 1.15;
/** The ends run balls first, then the two points, as `jackMarkSolid.ends` lists them. */
const FIRST_POINT = 4;
/** Spheres per arm: its run, then its end. */
const PER_ARM = ALONG.ball.length + 1;

/**
 * The jack at `size` as spheres: its hub; each ball arm as a tapering run of
 * spheres ending in its ball; each point arm the same, ending in its tip. The
 * end spheres are the mesh's own ends, so the body meets the floor where the
 * drawn jack does; the rest sit inside the drawn arms.
 */
function spheres(size: number): BodySphere[] {
  const { hub, root, neck, neckAt, tip, tipAt } = jackMarkSolid.arms;
  const spheres: BodySphere[] = [{ at: [0, 0, 0], radius: hub * size }];
  jackMarkSolid.ends.forEach(({ centre, radius }, end) => {
    const reach = Math.hypot(...centre);
    const direction: Vec3 = [centre[0] / reach, centre[1] / reach, centre[2] / reach];
    const pointArm = end >= FIRST_POINT;
    for (const share of pointArm ? ALONG.point : ALONG.ball) {
      const out = share * reach;
      const armRadius = pointArm ? root + (tip - root) * (out / tipAt) : out <= neckAt ? root + (neck - root) * (out / neckAt) : neck * NECK_FILL;
      spheres.push({ at: [direction[0] * out * size, direction[1] * out * size, direction[2] * out * size], radius: armRadius * size });
    }
    spheres.push({ at: scale(centre, size), radius: radius * size });
  });
  return spheres;
}

/** Indices in `spheres` of the six end spheres: the last of each arm's run. */
const ends = jackMarkSolid.ends.map((_, end) => 1 + end * PER_ARM + PER_ARM - 1);

/** The jack as spheres at a given size, and which of those spheres are its six ends. */
export const jackBody = { spheres, ends };
