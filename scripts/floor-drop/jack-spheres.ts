import type { Vec3 } from "@/ui/graphics/vector/vec3";

import { SphereBody } from "../physics/sphere-body";
import { bakeConfig } from "./bake-config";
import type { Frame } from "./frame";
import { jackBodySpheres } from "./jack-body-spheres";

/** One of a jack's spheres, where it is in the world. */
export type Sphere = { centre: Vec3; radius: number };

/** Where each of the jack's spheres is on `frame`. */
export function jackSpheres({ position, orientation }: Frame): Sphere[] {
  return new SphereBody(jackBodySpheres, 1, bakeConfig.surface, position, orientation).placed();
}
