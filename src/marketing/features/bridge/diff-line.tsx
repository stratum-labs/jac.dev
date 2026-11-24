import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { CodeTokens } from "@/ui/code/code-tokens";
import type { CodeToken } from "@/ui/code/tokenize";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";

/**
 * One line of code in an editor: its number, a diff sign if it changed, its
 * code, a caret where someone is typing in it, and anything pinned to its end.
 */
export function DiffLine({
  number,
  change = "none",
  tokens,
  caret,
  end,
}: {
  number: number;
  change?: keyof typeof changeStyles;
  tokens: ReadonlyArray<CodeToken>;
  caret?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <div {...stylex.props(styles.root, changeStyles[change])}>
      <span aria-hidden {...stylex.props(styles.number)}>
        {number}
      </span>
      <span aria-hidden {...stylex.props(styles.sign, signStyles[change])}>
        {signs[change]}
      </span>
      <span {...stylex.props(styles.code, change === "removed" && styles.struck)}>
        <CodeTokens tokens={tokens} />
        {caret}
      </span>
      {end && <span {...stylex.props(styles.end)}>{end}</span>}
    </div>
  );
}

const signs = { none: "", added: "+", removed: "−" } as const;

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xs,
    height: 22,
    paddingInlineEnd: space.sm,
  },
  number: { width: 24, flexShrink: 0, color: color.inkSubtle, textAlign: "end" },
  sign: { width: 8, flexShrink: 0 },
  code: { whiteSpace: "pre" },
  struck: { textDecorationLine: "line-through", opacity: 0.7 },
  end: { marginInlineStart: "auto", paddingInlineStart: space.sm },
});

const changeStyles = stylex.create({
  none: {},
  added: { backgroundColor: color.accentSoft },
  removed: { backgroundColor: color.negativeSoft },
});

const signStyles = stylex.create({
  none: {},
  added: { color: color.accent },
  removed: { color: color.negative },
});
