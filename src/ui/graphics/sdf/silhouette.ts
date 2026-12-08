import type { DistanceField } from "@/ui/graphics/sdf/distanceField";
import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/**
 * A solid's outline seen straight down its z axis, as a distance field
 * `size` pixels square spanning `extent` each way (+y at the top): each
 * pixel's ray is marched through the solid, keeping the nearest it comes, so
 * the edge outside is exact to the pixel; any ray that enters the solid is
 * inside, a pixel deep. No DOM needed: it runs offline too.
 */
export function silhouette(sdf: Sdf, extent: number, size: number): DistanceField {
  const perPixel = (2 * extent) / size;
  const distance = new Float32Array(size * size);
  const least = perPixel * 0.25;
  for (let row = 0; row < size; row++) {
    const y = extent - (row + 0.5) * perPixel;
    for (let col = 0; col < size; col++) {
      const x = -extent + (col + 0.5) * perPixel;
      let nearest = Infinity;
      for (let z = extent; z > -extent; ) {
        const distance = sdf(x, y, z);
        if (distance < nearest) nearest = distance;
        if (distance < 0) {
          nearest = -perPixel;
          break;
        }
        z -= Math.max(distance, least);
      }
      distance[row * size + col] = nearest / perPixel;
    }
  }
  return { width: size, height: size, distance };
}
