import type { Mat3 } from "@/ui/graphics/mat3/Mat3";

/** The inverse of `m`, by cofactors. `m` must be invertible. */
export function invertMat3([a, b, c, d, e, f, g, h, i]: Readonly<Mat3>): Mat3 {
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [
    A / det, -(b * i - c * h) / det, (b * f - c * e) / det,
    B / det, (a * i - c * g) / det, -(a * f - c * d) / det,
    C / det, -(a * h - b * g) / det, (a * e - b * d) / det,
  ];
}
