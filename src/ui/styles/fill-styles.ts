import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";

/**
 * A filled background and the ink that reads on it, kept together so the pair
 * holds its contrast wherever it is used: tags, badges, chips, buttons.
 */
export const fillStyles = stylex.create({
  inverse: { backgroundColor: color.inverse, color: color.inverseInk },
  accent: { backgroundColor: color.accent, color: color.accentInk },
  accentSoft: { backgroundColor: color.accentSoft, color: color.accent },
  neutral: { backgroundColor: color.surfaceRaised, color: color.inkMuted },
});
