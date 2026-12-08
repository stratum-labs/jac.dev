import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** `v` multiplied by `m`. */
export function applyMat3(m: Readonly<Mat3>, v: Vec3): Vec3 {
  return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
}
