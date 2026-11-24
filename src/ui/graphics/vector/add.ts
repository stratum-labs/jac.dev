import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** `a` plus `b`, component by component. */
export function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
