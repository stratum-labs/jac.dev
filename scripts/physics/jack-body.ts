import { jackMarkSolid } from "@/site/mark/jack-mark-solid";

import type { Ball } from "./sphere-body";
import type { V3 } from "./vec3";

/**
 * The jack at `size` as spheres: its hub; each ball arm as a tapering run of
 * spheres ending in its ball; each point arm the same, ending in its tip. The
 * end spheres are the mesh's own ends, so the body meets the floor where the
 * drawn jack does; the rest sit inside the drawn arms.
 */
function balls(size: number): Ball[] {
  const { hub, root, neck, neckAt, tip, tipAt } = jackMarkSolid.arms;
  const balls: Ball[] = [{ at: [0, 0, 0], radius: hub * size }];
  jackMarkSolid.ends.forEach(({ centre, radius }, end) => {
    const reach = Math.hypot(...centre);
    const dir = centre.map((c) => c / reach) as V3;
    const pointArm = end >= 4;
    const along = pointArm ? [0.2, 0.35, 0.5, 0.65, 0.8] : [0.2, 0.32, 0.45, 0.58, 0.7];
    for (const f of along) {
      const s = f * reach;
      const r = pointArm ? root + (tip - root) * (s / tipAt) : s <= neckAt ? root + (neck - root) * (s / neckAt) : neck * 1.15;
      balls.push({ at: dir.map((d) => d * s * size) as V3, radius: r * size });
    }
    balls.push({ at: centre.map((c) => c * size) as V3, radius: radius * size });
  });
  return balls;
}

/** Indices in `balls` of the six end spheres: the last of each arm's run. */
const ends = jackMarkSolid.ends.map((_, end) => 1 + end * 6 + 5);

/** The jack as spheres at a given size, and which of those spheres are its six ends. */
export const jackBody = { balls, ends };
