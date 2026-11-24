import type { Quat } from "@/ui/graphics/quaternion/quat";

/** The opposite turn: for a unit quaternion, its inverse. */
export function conjugate([x, y, z, w]: Quat): Quat {
  return [-x, -y, -z, w];
}
