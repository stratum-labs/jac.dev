import type { Quat, Vec3 } from "@/ui/graphics/solid-stage/stage-types";

/** The turn `angle` radians about the unit `axis`. */
export function axisAngle([x, y, z]: Vec3, angle: number): Quat {
  const s = Math.sin(angle / 2);
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
}
