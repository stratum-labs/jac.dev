import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** Carves `cut` out of `solid`, rounding the cut's edges over a `blend` that wide. */
export function smoothSubtract(blend: number, solid: Sdf, cut: Sdf): Sdf {
  return (x, y, z) => {
    const solidDistance = solid(x, y, z);
    const cutDistance = -cut(x, y, z);
    const overlap = Math.max(blend - Math.abs(solidDistance - cutDistance), 0) / blend;
    return Math.max(solidDistance, cutDistance) + overlap * overlap * blend * 0.25;
  };
}
