import type { ReactNode } from "react";

import { CodeTokens } from "@/ui/code/CodeTokens";
import type { CodeToken } from "@/ui/code/highlight/tokenize";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A changed line's wash, its sign, and the sign's colour. */
const lineFills = { none: undefined, added: "accentWash", removed: "negativeWash" } as const;
const signs = { none: "", added: "+", removed: "−" } as const;
const signTones = { none: undefined, added: "accent", removed: "negative" } as const;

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
  change?: keyof typeof signs;
  tokens: ReadonlyArray<CodeToken>;
  caret?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <Stack direction="row" align="center" gap="xs" height={22} paddingEnd="sm" fill={lineFills[change]}>
      <Text aria-hidden as="span" tone="subtle" align="end" width={24} fixed>
        {number}
      </Text>
      <Text aria-hidden as="span" tone={signTones[change]} width={8} fixed>
        {signs[change]}
      </Text>
      <Text as="span" pre struck={change === "removed"}>
        <CodeTokens tokens={tokens} />
        {caret}
      </Text>
      {end && (
        <Box as="span" push="end" paddingStart="sm">
          {end}
        </Box>
      )}
    </Stack>
  );
}
