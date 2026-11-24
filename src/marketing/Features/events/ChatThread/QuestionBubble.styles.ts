import * as stylex from "@stylexjs/stylex";

import { radius } from "@/ui/tokens/radius.stylex";

/** A chat bubble: no wider than most of the thread, its corner nearest the sender squared off. */
export const styles = stylex.create({
  bubble: { maxWidth: "80%", borderEndEndRadius: radius.sm },
});
