"use client";

import { type ReactNode, useMemo, useState } from "react";

import { TabsGroupContext } from "@/ui/Tabs/TabsGroupContext";

/**
 * One selection for every <Tabs> inside it, so tabs spread across several
 * cards (a deck, each card with its own row of tabs) pick as one. Renders no
 * element.
 */
export function TabsGroup({ defaultValue, children }: { defaultValue: string; children: ReactNode }) {
  const [value, select] = useState(defaultValue);
  const state = useMemo(() => ({ value, select }), [value]);
  return <TabsGroupContext value={state}>{children}</TabsGroupContext>;
}
