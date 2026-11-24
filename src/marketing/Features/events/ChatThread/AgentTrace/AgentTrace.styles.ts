import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/**
 * The rail runs behind the icons, which sit on the page colour and break it.
 * A step's event opens above it, in from its icon, over the steps before it:
 * the last steps sit low in the window, where anything below would be cut off.
 */
export const styles = stylex.create({
  step: { position: "relative" },
  popover: { position: "absolute", bottom: "100%", left: 24, zIndex: 2 },
  rail: { position: "absolute", top: 14, bottom: 14, left: 7.5, width: 1, backgroundColor: color.line },
});
