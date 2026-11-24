import type { Sdf } from "@/ui/graphics/sdf/sdf";

export function sphere(r: number): Sdf {
  return (x, y, z) => Math.sqrt(x * x + y * y + z * z) - r;
}
