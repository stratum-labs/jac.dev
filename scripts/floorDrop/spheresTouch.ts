import { bakeConfig } from "./bakeConfig";
import type { Sphere } from "./jackSpheres";

/** Whether two spheres come within `bakeConfig.clearance` of each other. */
export function spheresTouch(first: Sphere, second: Sphere): boolean {
  return Math.hypot(first.centre[0] - second.centre[0], first.centre[1] - second.centre[1], first.centre[2] - second.centre[2]) < first.radius + second.radius + bakeConfig.clearance;
}
