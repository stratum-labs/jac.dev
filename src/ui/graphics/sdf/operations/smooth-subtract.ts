import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** Carves `cut` out of `solid`, rounding the cut's edges over a blend of size k. */
export function smoothSubtract(k: number, solid: Sdf, cut: Sdf): Sdf {
  return (x, y, z) => {
    const a = solid(x, y, z);
    const b = -cut(x, y, z);
    const h = Math.max(k - Math.abs(a - b), 0) / k;
    return Math.max(a, b) + h * h * k * 0.25;
  };
}
