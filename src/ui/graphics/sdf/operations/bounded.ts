import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/**
 * Skips a costly solid while the sample point is outside a ball that holds it
 * (centre c, radius r), returning a safe step toward that ball instead.
 */
export function bounded(sdf: Sdf, cx: number, cy: number, cz: number, r: number): Sdf {
  return (x, y, z) => {
    const outside = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) - r;
    return outside > 0.05 ? outside : sdf(x, y, z);
  };
}
