import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** Every solid at once, melted together where they meet over a `blend` that wide. */
export function smoothUnion(blend: number, ...sdfs: ReadonlyArray<Sdf>): Sdf {
  return (x, y, z) => {
    let distance = sdfs[0](x, y, z);
    for (let i = 1; i < sdfs.length; i++) {
      const next = sdfs[i](x, y, z);
      const overlap = Math.max(blend - Math.abs(distance - next), 0) / blend;
      distance = Math.min(distance, next) - overlap * overlap * blend * 0.25;
    }
    return distance;
  };
}
