import * as stylex from "@stylexjs/stylex";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/** A line of a model's answer, its `backticked` code set in mono on a chip, as a chat app renders it. */
export function InlineCodeText({ children }: { children: string }) {
  return children.split("`").map((part, index) =>
    index % 2 ? (
      <code key={index} {...stylex.props(styles.code)}>
        {part}
      </code>
    ) : (
      part
    ),
  );
}

const styles = stylex.create({
  code: {
    paddingInline: 4,
    paddingBlock: 1,
    borderRadius: radius.sm,
    backgroundColor: color.surface,
    color: color.ink,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
