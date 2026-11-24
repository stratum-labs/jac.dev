import * as stylex from "@stylexjs/stylex";
import { ArrowUp, Plus } from "lucide-react";

import { ComposerButton } from "@/marketing/features/events/composer-button";
import { ModelPill } from "@/marketing/features/events/model-pill";
import type { ModelProvider } from "@/sdk/model-providers";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The message box at the foot of the chat: its hint, the model the agent
 * runs on, and send. A picture of one: nothing here is focusable.
 */
export function FollowUpComposer({ hint, model }: { hint: string; model: ModelProvider["id"] }) {
  return (
    <div aria-hidden {...stylex.props(styles.root)}>
      <ComposerButton>
        <Plus size={14} />
      </ComposerButton>
      <Text as="span" size="sm" tone="subtle" xstyle={styles.hint}>
        {hint}
      </Text>
      <ModelPill model={model} />
      <ComposerButton tone="inverse">
        <ArrowUp size={14} />
      </ComposerButton>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    margin: space.sm,
    marginTop: 0,
    padding: space.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
  },
  hint: { flexGrow: 1, whiteSpace: "nowrap" },
});
