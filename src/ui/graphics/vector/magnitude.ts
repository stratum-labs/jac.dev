import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** `a`'s length. */
export function magnitude(a: Vec3): number {
  return Math.hypot(a[0], a[1], a[2]);
}
