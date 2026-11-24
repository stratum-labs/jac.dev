import * as stylex from "@stylexjs/stylex";

import { Text } from "@/ui/primitives/text/text";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The user's message, right-aligned like any chat app, in the page's inverse. */
export function QuestionBubble({ children }: { children: string }) {
  return (
    <Text size="sm" xstyle={styles.root}>
      {children}
    </Text>
  );
}

const styles = stylex.create({
  root: {
    marginInlineStart: "auto",
    maxWidth: "80%",
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderRadius: radius.xl,
    borderEndEndRadius: radius.sm,
    backgroundColor: color.inverse,
    color: color.inverseInk,
  },
});
