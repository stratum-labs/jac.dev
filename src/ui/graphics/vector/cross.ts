import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** The direction square to both `a` and `b` (right-handed), as long as the area they span. */
export function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
