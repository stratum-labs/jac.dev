import { bakeConfig } from "./bake-config";
import type { Sphere } from "./jack-spheres";

/** Whether two spheres come within `bakeConfig.clearance` of each other. */
export function spheresTouch(a: Sphere, b: Sphere): boolean {
  return Math.hypot(a.centre[0] - b.centre[0], a.centre[1] - b.centre[1], a.centre[2] - b.centre[2]) < a.radius + b.radius + bakeConfig.clearance;
}
