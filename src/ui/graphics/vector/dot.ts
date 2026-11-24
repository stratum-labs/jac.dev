import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/**
 * How far `a` runs along `b`, times `b`'s length: 0 when they are square, negative when they face apart.
 */
export function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
