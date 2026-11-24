import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** The labels over a mock table's columns, in small mono type, ruled above and below. A picture of one: hidden from assistive tech. */
export function MockTableHead({ children, xstyle }: { children: ReactNode; xstyle?: stylex.StyleXStyles }) {
  return (
    <div aria-hidden {...stylex.props(styles.root, xstyle)}>
      {children}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 28,
    paddingInline: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    color: color.inkSubtle,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
    whiteSpace: "nowrap",
  },
});
