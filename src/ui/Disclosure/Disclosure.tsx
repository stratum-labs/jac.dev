"use client";

import { type ReactNode, useState } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/Disclosure/Disclosure.styles";
import { DisclosurePanel } from "@/ui/Disclosure/DisclosurePanel";
import { DisclosureTrigger } from "@/ui/Disclosure/DisclosureTrigger";

type DisclosureProps = {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
};

/** A question that expands to its answer, on Base UI's collapsible. One row of an accordion list. */
export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen} {...stylex.props(styles.root)}>
      <DisclosureTrigger open={open}>{summary}</DisclosureTrigger>
      <DisclosurePanel>{children}</DisclosurePanel>
    </Collapsible.Root>
  );
}
