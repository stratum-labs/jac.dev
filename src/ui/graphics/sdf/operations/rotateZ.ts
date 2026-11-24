import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** A solid turned `angle` radians about the z axis, by turning the sample point back. */
export function rotateZ(sdf: Sdf, angle: number): Sdf {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return (x, y, z) => sdf(c * x + s * y, -s * x + c * y, z);
}
