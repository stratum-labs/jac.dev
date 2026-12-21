import * as stylex from "@stylexjs/stylex";

import { media } from "@/ui/tokens/media.stylex";

/** What `CodeTokens` draws with. */
export const styles = stylex.create({
  token: (light: string, dark: string) => ({
    color: { default: light, [media.dark]: dark },
  }),
  italic: { fontStyle: "italic" },
});
