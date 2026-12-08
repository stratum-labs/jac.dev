import * as stylex from "@stylexjs/stylex";

import { container } from "@/ui/tokens/container.stylex";

/** The month's spend shows once the console has room for it. */
export const styles = stylex.create({
  spend: { display: { default: "none", [container.md]: "inline" } },
});
