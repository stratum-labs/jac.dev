import type { SrgbColor } from "@/ui/graphics/solid-stage/stage-types";

/** sRGB channels (0 to 1) as a CSS `rgb()` colour, for code that draws on a canvas. */
export const rgbString = (color: SrgbColor) => `rgb(${color.map((channel) => Math.round(channel * 255)).join(" ")})`;
