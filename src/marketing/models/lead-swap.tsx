import * as stylex from "@stylexjs/stylex";

import { InlineSwap } from "@/marketing/models/inline-swap";
import type { LeadSwapCopy } from "@/marketing/models/models-copy";
import { clientLine } from "@/marketing/models/client-line";
import { modelProviders } from "@/sdk/model-providers";
import { CodeTokens } from "@/ui/code/code-tokens";
import { tokenize } from "@/ui/code/tokenize";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

/**
 * The lead with some of its words given over to the chosen model's client
 * line, as code in the sentence. Each model's code is highlighted here, on the
 * server; only which shows is decided in the browser.
 */
export async function LeadSwap({ swap }: { swap: LeadSwapCopy }) {
  const lines = await Promise.all(modelProviders.map(({ id }) => tokenize(clientLine(id), "python")));
  return (
    <InlineSwap
      before={swap.before}
      words={swap.words}
      chosen={lines.map(([line], index) => (
        <span key={index}>
          {swap.leadIn}
          <code {...stylex.props(styles.code)}>
            <CodeTokens tokens={line} />
          </code>
        </span>
      ))}
      after={swap.after}
    />
  );
}

const styles = stylex.create({
  // Code in running text: the mono face a size under the lead's words round
  // it, on the accent's wash, breaking at its spaces first and inside a word only when it can't fit, so a long URL stays in the line.
  code: {
    fontFamily: fontFamily.mono,
    fontSize: fontSize.md,
    backgroundColor: color.accentSoft,
    borderRadius: radius.sm,
    paddingInline: space.xxs,
    boxDecorationBreak: "clone",
    overflowWrap: "anywhere",
  },
});
