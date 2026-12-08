import type { ReactNode } from "react";
import type * as stylex from "@stylexjs/stylex";

import { TextLink } from "@/ui/primitives/TextLink/TextLink";

type NavLinkProps = {
  href: string;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Text link in the top bar. */
export function NavLink({ href, children, xstyle }: NavLinkProps) {
  return (
    <TextLink href={href} shape="pill" size="sm" weight="medium" xstyle={xstyle}>
      {children}
    </TextLink>
  );
}
