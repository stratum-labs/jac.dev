import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A ball of radius `r` centred on the origin; place it with `translate`. */
export function sphere(r: number): Sdf {
  return (x, y, z) => Math.sqrt(x * x + y * y + z * z) - r;
}
