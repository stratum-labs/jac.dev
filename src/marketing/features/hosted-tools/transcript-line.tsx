import * as stylex from "@stylexjs/stylex";

import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { truncateStyles } from "@/ui/styles/truncate-styles";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** One line of a video's transcript, stamped by when it's said. */
export function TranscriptLine({ at, line }: { at: string; line: string }) {
  return (
    <Stack as="li" direction="row" align="baseline" gap="xs">
      <span {...stylex.props(styles.at)}>{at}</span>
      <Text as="span" size="xs" tone="muted" xstyle={truncateStyles.line}>
        {line}
      </Text>
    </Stack>
  );
}

const styles = stylex.create({
  at: {
    flexShrink: 0,
    color: color.accent,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
