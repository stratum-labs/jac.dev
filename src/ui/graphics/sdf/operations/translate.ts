import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A solid moved by (`byX`, `byY`, `byZ`), by moving the sample point the opposite way. */
export function translate(sdf: Sdf, byX: number, byY: number, byZ: number): Sdf {
  return (x, y, z) => sdf(x - byX, y - byY, z - byZ);
}
