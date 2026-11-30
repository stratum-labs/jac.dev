import type { DistanceField } from "@/ui/graphics/sdf/distanceField";
import type { Sdf } from "@/ui/graphics/sdf/Sdf";

/** How an image's shape is made solid: how wide the whole image is, how thick each side of its middle, how round its edges, and how far its outline grows. */
export type ExtrudeOptions = { width: number; half: number; edge: number; grow?: number };

/**
 * The shape drawn in an image as a solid slab, like an enamel pin or a
 * die-cut sticker: lying in the xz plane, centred, `half` thick each side of
 * its middle, its edges rounded by `edge`, its outline grown by `grow`. The
 * image's top is toward -z, as a print laid on it shows it.
 */
export function extrudeField({ width: columns, height: rows, distance }: DistanceField, { width, half, edge, grow = 0 }: ExtrudeOptions): Sdf {
  const perPixel = width / columns;
  const sample = (column: number, row: number) => {
    const x = Math.min(Math.max(column, 0), columns - 1.001);
    const y = Math.min(Math.max(row, 0), rows - 1.001);
    const [leftColumn, topRow] = [Math.floor(x), Math.floor(y)];
    const [betweenColumns, betweenRows] = [x - leftColumn, y - topRow];
    const i = topRow * columns + leftColumn;
    const top = distance[i] + (distance[i + 1] - distance[i]) * betweenColumns;
    const bottom = distance[i + columns] + (distance[i + columns + 1] - distance[i + columns]) * betweenColumns;
    // Past the image's edge, the distance carries on growing.
    return top + (bottom - top) * betweenRows + Math.hypot(column - x, row - y);
  };
  return (x, y, z) => {
    const flat = sample((x / width + 0.5) * columns - 0.5, (z / width + 0.5) * rows - 0.5) * perPixel - grow;
    const inPlane = flat + edge;
    const inThickness = Math.abs(y) - half + edge;
    return Math.min(Math.max(inPlane, inThickness), 0) + Math.hypot(Math.max(inPlane, 0), Math.max(inThickness, 0)) - edge;
  };
}
