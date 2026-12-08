import * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/TypedReply.styles";
import { Text } from "@/ui/primitives/Text/Text";

/** The run's reply as far as it has streamed, a block caret blinking at its end. */
export function TypedReply({ children }: { children: string }) {
  return (
    <Text size="sm" leading="relaxed" tone="ink" mono marginTop="sm">
      {children}
      <span aria-hidden {...stylex.props(styles.caret)} />
    </Text>
  );
}
