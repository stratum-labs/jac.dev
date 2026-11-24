"use client";

import { type ReactNode, useId, useState } from "react";
import * as stylex from "@stylexjs/stylex";

import { DisclosurePanel } from "@/ui/disclosure/disclosure-panel";
import { DisclosureTrigger } from "@/ui/disclosure/disclosure-trigger";
import { color } from "@/ui/tokens/color.stylex";

type DisclosureProps = {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
};

/** A question that expands to its answer. One row of an accordion list. */
export function Disclosure({ summary, children, defaultOpen = false }: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panel = useId();

  return (
    <div {...stylex.props(styles.root)}>
      <DisclosureTrigger open={open} controls={panel} onToggle={() => setOpen((value) => !value)}>
        {summary}
      </DisclosureTrigger>
      <DisclosurePanel id={panel} open={open}>
        {children}
      </DisclosurePanel>
    </div>
  );
}

const styles = stylex.create({
  root: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
});
