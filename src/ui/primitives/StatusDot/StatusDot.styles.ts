import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";

/** What `StatusDot` draws with. */
export const styles = stylex.create({
  root: { flexShrink: 0, width: 6, height: 6, borderRadius: radius.pill, backgroundColor: color.accent },
});
