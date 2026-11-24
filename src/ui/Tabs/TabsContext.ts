import { createContext } from "react";

/** What a <Tabs> shares with its tabs and panels. */
export type TabsState = {
  /** Prefix for tab and panel ids, unique per <Tabs>. */
  id: string;
  value: string;
  select: (value: string) => void;
};

/** The nearest <Tabs>' state, or null outside one. */
export const TabsContext = createContext<TabsState | null>(null);
