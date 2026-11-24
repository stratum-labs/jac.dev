import { magnitude } from "@/ui/graphics/vector/magnitude";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** `a` at length 1, each component divided by its length. */
export function normalize(a: Vec3): Vec3 {
  const length = magnitude(a);
  return [a[0] / length, a[1] / length, a[2] / length];
}
