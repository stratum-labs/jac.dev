import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/text/text";
import { space } from "@/ui/tokens/space.stylex";

/** The top of a plan card: its name, and a badge at the end if it has one. */
export function PlanHead({ name, badge }: { name: string; badge?: ReactNode }) {
  return (
    <div {...stylex.props(styles.root)}>
      <Text size="lg" weight="medium">
        {name}
      </Text>
      {badge}
    </div>
  );
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: space.xs, minHeight: 28 },
});
