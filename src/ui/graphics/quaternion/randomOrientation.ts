import type { Quat } from "@/ui/graphics/quaternion/Quat";

/**
 * A uniformly random orientation (Shoemake's method): every way of facing is
 * equally likely, which random angles about each axis are not.
 *
 * @param random Numbers in [0, 1), such as `seededRandom(seed)`.
 */
export function randomOrientation(random: () => number): Quat {
  const [u, v, w] = [random(), random(), random()];
  return [
    Math.sqrt(1 - u) * Math.sin(2 * Math.PI * v),
    Math.sqrt(1 - u) * Math.cos(2 * Math.PI * v),
    Math.sqrt(u) * Math.sin(2 * Math.PI * w),
    Math.sqrt(u) * Math.cos(2 * Math.PI * w),
  ];
}
