import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** Ring of radius `major` and tube radius `minor`, lying in the xz plane. */
export function torus(major: number, minor: number): Sdf {
  return (x, y, z) => {
    const ring = Math.sqrt(x * x + z * z) - major;
    return Math.sqrt(ring * ring + y * y) - minor;
  };
}
