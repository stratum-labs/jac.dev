"use client";

import type { ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import { mergeProps } from "@base-ui/react/merge-props";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/Disclosure/DisclosurePanel.styles";

/** A disclosure's answer, opening to its height and closing away. */
export function DisclosurePanel({ children }: { children: ReactNode }) {
  return (
    <Collapsible.Panel
      render={(props, { transitionStatus }) => (
        <div {...mergeProps(props, stylex.props(styles.root, transitionStatus !== "idle" && transitionStatus !== undefined && styles.shut))} />
      )}
    >
      <div {...stylex.props(styles.body)}>{children}</div>
    </Collapsible.Panel>
  );
}
