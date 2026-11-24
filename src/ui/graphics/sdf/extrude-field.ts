import type { DistanceField } from "@/ui/graphics/sdf/distance-field";
import type { Sdf } from "@/ui/graphics/sdf/sdf";

/** How an image's shape is made solid: how wide the whole image is, how thick each side of its middle, how round its edges, and how far its outline grows. */
export type ExtrudeOptions = { width: number; half: number; edge: number; grow?: number };

/**
 * The shape drawn in an image as a solid slab, like an enamel pin or a
 * die-cut sticker: lying in the xz plane, centred, `half` thick each side of
 * its middle, its edges rounded by `edge`, its outline grown by `grow`. The
 * image's top is toward -z, as a print laid on it shows it.
 */
export function extrudeField({ width: w, height: h, distance }: DistanceField, { width, half, edge, grow = 0 }: ExtrudeOptions): Sdf {
  const perPixel = width / w;
  const sample = (px: number, py: number) => {
    const x = Math.min(Math.max(px, 0), w - 1.001);
    const y = Math.min(Math.max(py, 0), h - 1.001);
    const [x0, y0] = [Math.floor(x), Math.floor(y)];
    const [fx, fy] = [x - x0, y - y0];
    const i = y0 * w + x0;
    const top = distance[i] + (distance[i + 1] - distance[i]) * fx;
    const bottom = distance[i + w] + (distance[i + w + 1] - distance[i + w]) * fx;
    // Past the image's edge, the distance carries on growing.
    return top + (bottom - top) * fy + Math.hypot(px - x, py - y);
  };
  return (x, y, z) => {
    const flat = sample((x / width + 0.5) * w - 0.5, (z / width + 0.5) * h - 0.5) * perPixel - grow;
    const dx = flat + edge;
    const dy = Math.abs(y) - half + edge;
    return Math.min(Math.max(dx, dy), 0) + Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) - edge;
  };
}
