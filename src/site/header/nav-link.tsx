import type { ReactNode } from "react";
import { Link } from "@/ui/primitives/link/link";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Text link in the top bar. */
export function NavLink({ href, children, xstyle }: NavLinkProps) {
  return (
    <Link href={href} {...stylex.props(styles.root, xstyle)}>
      {children}
    </Link>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    height: 32,
    paddingInline: space.sm,
    borderRadius: radius.pill,
    color: { default: color.inkMuted, ":hover": color.ink },
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    transitionProperty: "color",
    transitionDuration: duration.fast,
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
  },
});
