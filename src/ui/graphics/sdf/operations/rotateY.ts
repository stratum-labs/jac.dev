import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A solid turned `angle` radians about the y axis, by turning the sample point back. */
export function rotateY(sdf: Sdf, angle: number): Sdf {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return (x, y, z) => sdf(cos * x - sin * z, y, sin * x + cos * z);
}
