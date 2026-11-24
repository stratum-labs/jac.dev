import type { Mat3 } from "@/ui/graphics/mat3/mat3";
import type { Quat } from "@/ui/graphics/quaternion/quat";

/** The rotation matrix of a turn. */
export function toMat3([x, y, z, w]: Quat): Mat3 {
  return [
    1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w),
    2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w),
    2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y),
  ];
}
