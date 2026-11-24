"use client";

import type { ReactNode } from "react";

import { tabId } from "@/ui/Tabs/tabId";
import { useTabs } from "@/ui/Tabs/useTabs";

/**
 * Renders its children only while selected. Several panels may share a value,
 * so one tab can drive panels spread across cards. Children are usually Server
 * Components (highlighted code), passed through without becoming client code.
 */
export function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs();
  if (tabs.value !== value) return null;
  return (
    <div role="tabpanel" aria-labelledby={tabId(tabs.id, value)}>
      {children}
    </div>
  );
}
