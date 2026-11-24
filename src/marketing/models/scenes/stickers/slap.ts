import { clamp01 } from "@/marketing/models/scenes/clamp01";
import type { Move, Placed } from "@/marketing/models/scenes/scene-clock";
import { stickerSize } from "@/marketing/models/scenes/stickers/sticker-size";

/**
 * Pressed flat as it hits, at `to`: spread a little, springing back over `takes` seconds.
 *
 * @param to Where the sticker is at a moment, before it is pressed.
 * @param start When it hits, in the stage's seconds.
 * @param takes How long the spring back lasts, in seconds.
 */
export const slap =
  (to: (time: number) => Placed, start: number, takes = 0.16) =>
  (): Move =>
  (time) => {
    const u = clamp01((time - start) / takes);
    const spread = 1 + 0.14 * (1 - (1 - (1 - u) ** 3));
    const placed = to(time);
    const [x, y, z] = placed.scale ?? stickerSize.pressed;
    return { ...placed, scale: [x * spread, y, z * spread] };
  };
