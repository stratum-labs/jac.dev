"use client";

import type { KeyboardEvent, ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

type TabListProps = {
  label: string;
  tone?: keyof typeof toneStyles;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

const keyStep: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Segmented control. Arrow keys move between tabs and select them. */
export function TabList({ label, tone = "default", children, xstyle }: TabListProps) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = keyStep[event.key];
    if (step === undefined) return;
    const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
    const next = tabs[(current + step + tabs.length) % tabs.length];
    event.preventDefault();
    next?.focus();
    next?.click();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={onKeyDown}
      {...stylex.props(styles.root, toneStyles[tone], xstyle)}
    >
      {children}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    gap: 2,
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
  },
});

const toneStyles = stylex.create({
  default: { backgroundColor: color.surface, borderColor: color.line, gap: space.none },
  // Flush cells filling a card header, divided by hairlines.
  cells: {
    alignSelf: "stretch",
    gap: 0,
    padding: 0,
    borderWidth: 0,
    borderRadius: 0,
    backgroundColor: "transparent",
  },
});
