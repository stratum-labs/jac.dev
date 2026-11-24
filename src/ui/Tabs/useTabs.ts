import { use } from "react";

import { TabsContext, type TabsState } from "@/ui/Tabs/TabsContext";

/** The enclosing <Tabs>' state. Throws outside one. */
export function useTabs(): TabsState {
  const state = use(TabsContext);
  if (!state) throw new Error("Tab, TabList, and TabPanel must render inside <Tabs>.");
  return state;
}
