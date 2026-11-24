import type { Vec3 } from "@/ui/graphics/solid-stage/stage-types";

const THIN = 0.2;

/**
 * A die-cut sticker's size: the width of its drawing, the paper border round
 * the mark, its half-thickness, and how thin it is pressed; and its scale so pressed.
 */
export const stickerSize = {
  width: 0.46,
  border: 0.026,
  half: 0.03,
  thin: THIN,
  pressed: [1, THIN, 1] as Vec3,
} as const;
