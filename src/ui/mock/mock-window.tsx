import type { ReactNode, Ref } from "react";
import * as stylex from "@stylexjs/stylex";

import { MockWindowBar } from "@/ui/mock/mock-window-bar";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";

type MockWindowProps = {
  /** Shown in the address pill: a URL or a file name. */
  address: string;
  /** The window's colours: an app on the page's canvas, or a terminal in the page's inverse. */
  tone?: keyof typeof toneStyles;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  xstyle?: stylex.StyleXStyles;
};

/** A picture of an app window: its title bar over the app's body. */
export function MockWindow({ address, tone = "canvas", children, ref, xstyle }: MockWindowProps) {
  return (
    <div ref={ref} {...stylex.props(styles.root, toneStyles[tone], xstyle)}>
      <MockWindowBar address={address} tone={tone} />
      <div {...stylex.props(styles.body)}>{children}</div>
    </div>
  );
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.lg,
    boxShadow: shadow.card,
  },
  body: { position: "relative", display: "flex", flexDirection: "column", flexGrow: 1, minHeight: 0 },
});

const toneStyles = stylex.create({
  canvas: { borderColor: color.line, backgroundColor: color.canvas },
  inverse: { borderColor: color.inverse, backgroundColor: color.inverse, color: color.inverseInk },
});
