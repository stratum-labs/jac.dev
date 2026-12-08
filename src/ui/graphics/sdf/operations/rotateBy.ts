import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** Turns a solid by a rotation matrix, given as its nine entries row by row. */
export function rotateBy(sdf: Sdf, rotation: Readonly<Mat3>): Sdf {
  // A rotation's inverse is its transpose: move the sample point back by it.
  return (x, y, z) =>
    sdf(rotation[0] * x + rotation[3] * y + rotation[6] * z, rotation[1] * x + rotation[4] * y + rotation[7] * z, rotation[2] * x + rotation[5] * y + rotation[8] * z);
}
