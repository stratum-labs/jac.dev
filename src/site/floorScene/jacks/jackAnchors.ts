import { jackMarkResting } from "@/site/Logo/mark/jackMarkResting";
import { jackMarkSolid } from "@/site/Logo/mark/jackMarkSolid";
import { applyMat3 } from "@/ui/graphics/mat3/applyMat3";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

const falling: ReadonlyArray<Vec3> = jackMarkSolid.ends.map(({ centre }) => [...centre]);

/** What annotations follow on a jack: its six ends, in the order of `jackMarkSolid.ends`, in the falling jack's own space and the resting one's. */
export const jackAnchors = {
  falling,
  resting: falling.map((end) => applyMat3(jackMarkResting.rotation, end)),
};
