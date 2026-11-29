import { createContext } from "react";

/** What a <TabsGroup> shares with the <Tabs> inside it: the value they all select, and how to change it. */
export type TabsGroupState = { value: string; select: (value: string) => void };

/** The nearest <TabsGroup>'s state, or null outside one. */
export const TabsGroupContext = createContext<TabsGroupState | null>(null);
