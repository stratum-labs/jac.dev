import type { StageView } from "@/ui/graphics/solid-stage/stage-types";

/** Narrow, so a lone solid reads close to a flat drawing of itself. */
const FOV = 26;

/**
 * A camera on +z looking at the origin, far enough back that a solid held in a
 * cube of half-side `extent` stays in frame at any angle.
 */
export function frontView(extent: number): StageView {
  const distance = (extent * 1.18) / Math.tan(((FOV / 2) * Math.PI) / 180);
  return { fov: FOV, position: [0, 0, distance], target: [0, 0, 0] };
}
