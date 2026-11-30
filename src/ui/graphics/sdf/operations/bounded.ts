import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/**
 * Skips a costly solid while the sample point is outside a ball that holds it
 * (at `centreX`, `centreY`, `centreZ`, of `radius`), returning a safe step toward that ball instead.
 */
export function bounded(sdf: Sdf, centreX: number, centreY: number, centreZ: number, radius: number): Sdf {
  return (x, y, z) => {
    const outside = Math.sqrt((x - centreX) ** 2 + (y - centreY) ** 2 + (z - centreZ) ** 2) - radius;
    return outside > 0.05 ? outside : sdf(x, y, z);
  };
}
