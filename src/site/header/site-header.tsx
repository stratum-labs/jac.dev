import * as stylex from "@stylexjs/stylex";

import { SiteNav } from "@/site/header/site-nav";
import { Logo } from "@/site/logo";
import { color } from "@/ui/tokens/color.stylex";
import { layer } from "@/ui/tokens/layer.stylex";
import { layout } from "@/ui/tokens/layout.stylex";

/** Sticky top bar: logo left; pages and account actions right. */
export function SiteHeader() {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.inner)}>
        <Logo />
        <SiteNav />
      </div>
    </header>
  );
}

const styles = stylex.create({
  root: {
    position: "sticky",
    top: 0,
    zIndex: layer.header,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    backgroundColor: `color-mix(in oklch, ${color.canvas} 78%, transparent)`,
    backdropFilter: "blur(14px) saturate(140%)",
  },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 60,
    maxWidth: `calc(${layout.contentMax} + 2 * ${layout.gutter})`,
    marginInline: "auto",
    paddingInline: layout.gutter,
  },
});
