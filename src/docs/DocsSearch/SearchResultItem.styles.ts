import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";

/** A result's icon tile, its snippet (on a phone only, where no preview sits beside the list), and where it sits, held to the right once there's room for it. */
export const styles = stylex.create({
  tile: { display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: color.inkMuted },
  snippet: { display: { default: "-webkit-box", [media.md]: "none" } },
  place: { display: { default: "none", [media.sm]: "block" }, flexShrink: 1, maxWidth: "45%", textAlign: "end" },
});
