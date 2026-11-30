import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A solid turned `angle` radians about the z axis, by turning the sample point back. */
export function rotateZ(sdf: Sdf, angle: number): Sdf {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return (x, y, z) => sdf(cos * x + sin * y, -sin * x + cos * y, z);
}
