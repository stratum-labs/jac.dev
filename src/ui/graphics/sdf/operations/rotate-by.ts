import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** A 3 by 3 matrix, its entries row by row. */
export type Mat3 = [number, number, number, number, number, number, number, number, number];

/** Turns a solid by a rotation matrix, given as its nine entries row by row. */
export function rotateBy(sdf: Sdf, m: Readonly<Mat3>): Sdf {
  // A rotation's inverse is its transpose: move the sample point back by it.
  return (x, y, z) =>
    sdf(m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z);
}
