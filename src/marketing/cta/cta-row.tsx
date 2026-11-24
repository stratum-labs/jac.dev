import type { ReactNode } from "react";
import { Link } from "@/ui/primitives/link/link";
import * as stylex from "@stylexjs/stylex";

import { CtaRowCopy } from "@/marketing/cta/cta-row-copy";
import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type CtaRowProps = {
  icon: ReactNode;
  title: ReactNode;
  detail: string;
  /** Makes the whole row a link. Leave it out when `trailing` is itself a control. */
  href?: string;
  trailing?: ReactNode;
};

/** A wide row: icon, title over a detail line, and an action at the end. */
export function CtaRow({ icon, title, detail, href, trailing }: CtaRowProps) {
  const content = (
    <>
      <span {...stylex.props(styles.icon)}>{icon}</span>
      <CtaRowCopy title={title} detail={detail} />
      {trailing && <span {...stylex.props(styles.trailing)}>{trailing}</span>}
    </>
  );
  const style = stylex.props(styles.root, href !== undefined && styles.link);
  return href !== undefined ? (
    <Link href={href} {...style}>
      {content}
    </Link>
  ) : (
    <div {...style}>{content}</div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    minHeight: 80,
    paddingInline: space.lg,
    paddingBlock: space.md,
    borderRadius: radius.xl,
    color: color.ink,
    backgroundColor: color.surface,
    transitionProperty: "background-color",
    transitionDuration: duration.fast,
  },
  link: {
    backgroundColor: { default: color.surface, ":hover": color.surfaceRaised },
    outline: { default: "none", ":focus-visible": `2px solid ${color.focus}` },
    outlineOffset: 2,
  },
  icon: { display: "grid", placeItems: "center", width: 24, flexShrink: 0, color: "inherit" },
  trailing: { display: "grid", placeItems: "center", flexShrink: 0, color: color.inkMuted },
});
