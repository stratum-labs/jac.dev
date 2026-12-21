import type { ReactNode, Ref } from "react";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/mock/MockWindow.styles";
import { MockWindowBar } from "@/ui/mock/MockWindowBar";

type MockWindowProps = {
  /** Shown in the address pill: a URL or a file name. */
  address: string;
  /** The window's colours: an app on the page's canvas, or a terminal in the page's inverse. */
  tone?: keyof typeof styles.tone;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
  xstyle?: stylex.StyleXStyles;
};

/** A picture of an app window: its title bar over the app's body. */
export function MockWindow({ address, tone = "canvas", children, ref, xstyle }: MockWindowProps) {
  return (
    <div ref={ref} {...stylex.props(styles.base.root, styles.tone[tone], xstyle)}>
      <MockWindowBar address={address} tone={tone} />
      <div {...stylex.props(styles.base.body)}>{children}</div>
    </div>
  );
}
