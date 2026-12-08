import * as stylex from "@stylexjs/stylex";

import { space } from "@/ui/tokens/space.stylex";

/** When it was asked is centred over the thread, drawn a little closer to the question than the gap between turns. */
export const styles = stylex.create({
  sentAt: { alignSelf: "center", marginBottom: `calc(-1 * ${space.xs})` },
});
