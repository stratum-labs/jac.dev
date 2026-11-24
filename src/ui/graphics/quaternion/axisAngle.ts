import type { Quat } from "@/ui/graphics/quaternion/Quat";
import type { Vec3 } from "@/ui/graphics/vector/Vec3";

/** The turn `angle` radians about the unit `axis`. */
export function axisAngle([x, y, z]: Vec3, angle: number): Quat {
  const s = Math.sin(angle / 2);
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
}
