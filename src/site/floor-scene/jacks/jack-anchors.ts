import { jackMarkResting } from "@/site/mark/jack-mark-resting";
import { jackMarkSolid } from "@/site/mark/jack-mark-solid";
import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

const falling: ReadonlyArray<Vec3> = jackMarkSolid.ends.map(({ centre }) => [...centre]);
const m = jackMarkResting.rotation;

/** What annotations follow on a jack: its six ends, in the order of `jackMarkSolid.ends`, in the falling jack's own space and the resting one's. */
export const jackAnchors = {
  falling,
  resting: falling.map(([x, y, z]): Vec3 => [m[0] * x + m[1] * y + m[2] * z, m[3] * x + m[4] * y + m[5] * z, m[6] * x + m[7] * y + m[8] * z]),
};
