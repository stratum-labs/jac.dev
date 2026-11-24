"use client";

import { type ReactNode, useId, useMemo, useState } from "react";

import { TabsContext } from "@/ui/tabs/tabs-context";

type TabsProps = {
  defaultValue: string;
  children: ReactNode;
};

/**
 * Selection state only; renders no element. Tabs and panels can sit anywhere
 * below it, so one <Tabs> can drive panels spread across several cards.
 */
export function Tabs({ defaultValue, children }: TabsProps) {
  const id = useId();
  const [value, select] = useState(defaultValue);
  const state = useMemo(() => ({ id, value, select }), [id, value]);
  return <TabsContext value={state}>{children}</TabsContext>;
}
