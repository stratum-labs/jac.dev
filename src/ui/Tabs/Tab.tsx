"use client";

import type { ReactNode } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/Tabs/Tab.styles";
import { useTabs } from "@/ui/Tabs/useTabs";

type TabProps = {
  value: string;
  tone?: keyof typeof styles.tone;
  /** Its accessible name, when its content alone doesn't say it (an icon with a hidden label). */
  label?: string;
  children: ReactNode;
};

/** One option in a <TabList>. The selected tab is the only one in the tab order. */
export function Tab({ value, tone = "default", label, children }: TabProps) {
  const selected = useTabs() === value;
  return (
    <BaseTabs.Tab value={value} aria-label={label} {...stylex.props(styles.base.root, styles.tone[tone], selected && styles.selected[tone])}>
      {children}
    </BaseTabs.Tab>
  );
}
