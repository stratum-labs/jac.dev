import * as stylex from "@stylexjs/stylex";

import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** Code in the editor: small mono type. */
export const styles = stylex.create({
  code: { fontFamily: fontFamily.mono, fontSize: fontSize.xs },
});
