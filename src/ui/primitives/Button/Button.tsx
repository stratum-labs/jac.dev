import type { ComponentProps, ReactNode } from "react";
import { styles } from "@/ui/primitives/Button/Button.styles";
import { Link } from "@/ui/primitives/Link/Link";
import * as stylex from "@stylexjs/stylex";

type Variant = {
  variant?: keyof typeof styles.variant;
  size?: keyof typeof styles.size;
  /** Icon placed after the label. */
  trailing?: ReactNode;
  /** Spans the whole width of its container, as a card's one action does. */
  block?: boolean;
  xstyle?: stylex.StyleXStyles;
};

type LinkButtonProps = Variant &
  Omit<ComponentProps<typeof Link>, "className" | "style"> & { href: string };

type NativeButtonProps = Variant &
  Omit<ComponentProps<"button">, "className" | "style"> & { href?: never };

type ButtonProps = LinkButtonProps | NativeButtonProps;

/** Pill action. Renders a Next.js link when given `href`, otherwise a <button>. */
export function Button({
  variant = "primary",
  size = "md",
  trailing,
  block = false,
  xstyle,
  children,
  ...props
}: ButtonProps) {
  const style = stylex.props(styles.base.root, styles.size[size], styles.variant[variant], block && styles.base.block, xstyle);
  const content = (
    <>
      {children}
      {trailing}
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link {...(props as LinkButtonProps)} {...style}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" {...(props as NativeButtonProps)} {...style}>
      {content}
    </button>
  );
}
