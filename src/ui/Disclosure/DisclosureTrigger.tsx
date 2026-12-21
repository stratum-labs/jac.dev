import type { ReactNode } from "react";
import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import { Plus } from "lucide-react";

import { styles } from "@/ui/Disclosure/DisclosureTrigger.styles";

type DisclosureTriggerProps = {
  /** Whether its panel is open, which turns the plus to a cross. */
  open: boolean;
  children: ReactNode;
};

/** A disclosure's heading: the question as a full-width button, a plus that turns to a cross when open. */
export function DisclosureTrigger({ open, children }: DisclosureTriggerProps) {
  return (
    <h3>
      <Collapsible.Trigger {...stylex.props(styles.button)}>
        {children}
        <Plus size={16} aria-hidden {...stylex.props(styles.icon, open && styles.iconOpen)} />
      </Collapsible.Trigger>
    </h3>
  );
}
