import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The bar across the top of a mock app's page: its title and controls, ruled off from what's under it. */
export function MockToolbar({ children, xstyle }: { children: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return <div {...stylex.props(styles.root, xstyle)}>{children}</div>;
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 44,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
});
