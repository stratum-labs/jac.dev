import type { Vec3 } from "@/ui/graphics/vector/vec3";

export function scale(a: Vec3, factor: number): Vec3 {
  return [a[0] * factor, a[1] * factor, a[2] * factor];
}
