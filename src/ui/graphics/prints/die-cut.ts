import type { DistanceField } from "@/ui/graphics/sdf/distance-field";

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
  context.fillStyle = paper;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  for (let i = 0; i < width * height; i++) {
    // Soft by a pixel at the cut, so the edge is smooth.
    const alpha = Math.min(1, Math.max(0, border - distance[i] + 0.5));
    image.data.set([r, g, b, Math.round(alpha * 255)], i * 4);
  }
  context.putImageData(image, 0, 0);
  context.drawImage(art, 0, 0);
  return canvas;
}
