"use client";

import * as stylex from "@stylexjs/stylex";
import * as m from "motion/react-m";

import { InlineCodeText } from "@/marketing/features/events/inline-code-text";
import { Text } from "@/ui/primitives/text/text";
import { transition } from "@/ui/motion/transition";
import { space } from "@/ui/tokens/space.stylex";

/** The agent's answer, streaming in a line at a time: the first `shown` of `lines`. */
export function StreamedAnswer({
  lines,
  shown,
}: {
  lines: ReadonlyArray<string>;
  shown: number;
}) {
  return (
    <div {...stylex.props(styles.root)}>
      {lines.map((line, index) => (
        <m.div
          key={line}
          initial={false}
          animate={{ opacity: index < shown ? 1 : 0 }}
          transition={transition.enter}
        >
          <Text size="sm">
            <InlineCodeText>{line}</InlineCodeText>
          </Text>
        </m.div>
      ))}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.xxs,
    paddingTop: space.xs,
  },
});
