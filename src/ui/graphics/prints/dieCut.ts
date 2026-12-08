import { cssToRgb } from "@/ui/graphics/cssToRgb";
import type { DistanceField } from "@/ui/graphics/sdf/distanceField";

/**
 * A die-cut sticker's face: `paper` (a CSS colour) everywhere within `border`
 * pixels of the artwork's outline, the artwork printed over it, clear beyond.
 */
export function dieCut(art: HTMLCanvasElement, field: DistanceField, border: number, paper: string): HTMLCanvasElement {
  const { width, height, distance } = field;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  const image = context.createImageData(width, height);
  const [red, green, blue] = cssToRgb(paper).map((channel) => Math.round(channel * 255));
  for (let i = 0; i < width * height; i++) {
    // Soft by a pixel at the cut, so the edge is smooth.
    const alpha = Math.min(1, Math.max(0, border - distance[i] + 0.5));
    image.data.set([red, green, blue, Math.round(alpha * 255)], i * 4);
  }
  context.putImageData(image, 0, 0);
  context.drawImage(art, 0, 0);
  return canvas;
}
