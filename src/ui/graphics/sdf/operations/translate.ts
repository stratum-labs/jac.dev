import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** A solid moved by (tx, ty, tz), by moving the sample point the opposite way. */
export function translate(sdf: Sdf, tx: number, ty: number, tz: number): Sdf {
  return (x, y, z) => sdf(x - tx, y - ty, z - tz);
}
