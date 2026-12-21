"use client";

import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/Tabs/TabList.styles";

type TabListProps = {
  label: string;
  tone?: keyof typeof styles.tone;
  children: ReactNode;
  xstyle?: stylex.StyleXStyles;
};

/** Segmented control. Arrow keys move between tabs and select them. */
export function TabList({ label, tone = "default", children, xstyle }: TabListProps) {
  return (
    <BaseTabs.List activateOnFocus aria-label={label} {...stylex.props(styles.base.root, styles.tone[tone], xstyle)}>
      {children}
    </BaseTabs.List>
  );
}
