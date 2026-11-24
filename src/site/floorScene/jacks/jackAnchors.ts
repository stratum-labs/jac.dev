import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

const falling: ReadonlyArray<Vec3> = jackMarkSolid.ends.map(({ centre }) => [...centre]);
const resting = jackMarkResting.rotation;

/** What annotations follow on a jack: its six ends, in the order of `jackMarkSolid.ends`, in the falling jack's own space and the resting one's. */
export const jackAnchors = {
  falling,
  resting: falling.map(([x, y, z]): Vec3 => [resting[0] * x + resting[1] * y + resting[2] * z, resting[3] * x + resting[4] * y + resting[5] * z, resting[6] * x + resting[7] * y + resting[8] * z]),
};
