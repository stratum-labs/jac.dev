/**
 * Converts any CSS colour the browser understands (oklch included) to sRGB
 * channels from 0 to 1, for code like WebGL that only takes numbers.
 */
export function cssToRgb(css: string): [r: number, g: number, b: number] {
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!context) return [0, 0, 0];
  context.fillStyle = css;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}
