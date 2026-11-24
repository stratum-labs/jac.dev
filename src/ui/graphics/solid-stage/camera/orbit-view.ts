import type { Vec3 } from "@/ui/graphics/vector/vec3";
import type { StageView } from "@/ui/graphics/solid-stage/stage-types";

const DEG = Math.PI / 180;

/**
 * A camera `distance` from `target`, raised `elevation` degrees above it and
 * swung `azimuth` degrees round it (negative to the left), with a vertical
 * field of view of `fov` degrees.
 */
export function orbitView({ target, distance, elevation, azimuth, fov }: { target: Vec3; distance: number; elevation: number; azimuth: number; fov: number }): StageView {
  const across = distance * Math.cos(elevation * DEG);
  return {
    fov,
    target,
    position: [target[0] + across * Math.sin(azimuth * DEG), target[1] + distance * Math.sin(elevation * DEG), target[2] + across * Math.cos(azimuth * DEG)],
  };
}
