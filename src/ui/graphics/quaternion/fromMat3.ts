import type { Mat3 } from "@/ui/graphics/mat3/Mat3";
import type { Quat } from "@/ui/graphics/quaternion/Quat";

/** The turn a rotation matrix makes. */
export function fromMat3([a, b, c, d, e, f, g, h, i]: Readonly<Mat3>): Quat {
  const w = Math.sqrt(Math.max(0, 1 + a + e + i)) / 2;
  const x = Math.sqrt(Math.max(0, 1 + a - e - i)) / 2;
  const y = Math.sqrt(Math.max(0, 1 - a + e - i)) / 2;
  const z = Math.sqrt(Math.max(0, 1 - a - e + i)) / 2;
  return [Math.sign(h - f) * x, Math.sign(c - g) * y, Math.sign(d - b) * z, w];
}
