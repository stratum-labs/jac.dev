import type { ReactNode, Ref } from "react";
import * as stylex from "@stylexjs/stylex";

/**
 * A mock app's layout: its sidebar, and beside it the page it has open.
 * Measures itself, so the sidebar and what's on the page show more once there
 * is room, and is positioned, for a pointer laid over it.
 */
export function MockApp({
  sidebar,
  children,
  ref,
  xstyle,
}: {
  sidebar: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  xstyle?: stylex.StyleXStyles;
}) {
  return (
    <div ref={ref} {...stylex.props(styles.root, xstyle)}>
      {sidebar}
      <div {...stylex.props(styles.page)}>{children}</div>
    </div>
  );
}

const styles = stylex.create({
  root: { position: "relative", containerType: "inline-size", display: "flex", minWidth: 0 },
  page: { position: "relative", display: "flex", flexDirection: "column", flexGrow: 1, minWidth: 0 },
});
