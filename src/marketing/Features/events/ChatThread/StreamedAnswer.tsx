"use client";

import * as m from "motion/react-m";

import { InlineCodeText } from "@/marketing/Features/events/ChatThread/InlineCodeText";
import { transition } from "@/ui/motion/transition";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The agent's answer, streaming in a line at a time: the first `shown` of `lines`. */
export function StreamedAnswer({ lines, shown }: { lines: ReadonlyArray<string>; shown: number }) {
  return (
    <Stack gap="xxs" paddingTop="xs">
      {lines.map((line, index) => (
        <m.div key={line} initial={false} animate={{ opacity: index < shown ? 1 : 0 }} transition={transition.enter}>
          <Text size="sm">
            <InlineCodeText>{line}</InlineCodeText>
          </Text>
        </m.div>
      ))}
    </Stack>
  );
}
