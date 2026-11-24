"use client";

import { type ReactNode, useState } from "react";

import { NamedModelContext } from "@/marketing/models/named-model-context";

/**
 * Which model a figure is pointing at, if any, shared with the words
 * beside it: a figure names it, the copy reads it.
 */
export function NamedModelProvider({ children }: { children: ReactNode }) {
  const [model, name] = useState<number>();
  return <NamedModelContext value={{ model, name }}>{children}</NamedModelContext>;
}
