import type { Move } from "@/marketing/Models/ProviderStage/SceneClock";
import { stickerSize } from "@/marketing/Models/ProviderStage/stickers/stickerSize";

/** How much wider a sticker spreads at the moment it is pressed, as a share of its size. */
const SPREAD = 0.14;

/**
 * A sticker following `move`, pressed flat as it hits at `start`: spread a
 * little, springing back over `takes` seconds.
 */
export function pressedFlat(move: Move, start: number, takes: number): Move {
  return (time) => {
    const sprungBack = Math.min(Math.max((time - start) / takes, 0), 1);
    const spread = 1 + SPREAD * (1 - (1 - (1 - sprungBack) ** 3));
    const placed = move(time);
    const [x, y, z] = placed.scale ?? stickerSize.pressed;
    return { ...placed, scale: [x * spread, y, z * spread] };
  };
}
