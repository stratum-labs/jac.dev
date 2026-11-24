"use client";

import { type ReactNode, useState } from "react";

import { NamedModelContext } from "@/marketing/models/named-model-context";

/**
 * Which model a figure is pointing at (-1 for none), shared with the words
 * beside it: a figure names it, the copy reads it.
 */
export function NamedModelProvider({ children }: { children: ReactNode }) {
  const [model, name] = useState(-1);
  return <NamedModelContext value={{ model, name }}>{children}</NamedModelContext>;
}
