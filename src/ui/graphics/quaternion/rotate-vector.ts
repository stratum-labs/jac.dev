import { conjugate } from "@/ui/graphics/quaternion/conjugate";
import { multiply } from "@/ui/graphics/quaternion/multiply";
import type { Quat } from "@/ui/graphics/quaternion/quat";
import type { Vec3 } from "@/ui/graphics/vector/vec3";

/** `v` turned by `turn`. */
export function rotateVector(turn: Quat, [x, y, z]: Vec3): Vec3 {
  const [rx, ry, rz] = multiply(multiply(turn, [x, y, z, 0]), conjugate(turn));
  return [rx, ry, rz];
}
