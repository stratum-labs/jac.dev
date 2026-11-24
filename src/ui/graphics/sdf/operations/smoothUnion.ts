import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** Every solid at once, melted together where they meet over a blend of size k. */
export function smoothUnion(k: number, ...sdfs: ReadonlyArray<Sdf>): Sdf {
  return (x, y, z) => {
    let distance = sdfs[0](x, y, z);
    for (let i = 1; i < sdfs.length; i++) {
      const next = sdfs[i](x, y, z);
      const h = Math.max(k - Math.abs(distance - next), 0) / k;
      distance = Math.min(distance, next) - h * h * k * 0.25;
    }
    return distance;
  };
}
