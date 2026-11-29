import * as stylex from "@stylexjs/stylex";

import { InlineSwap } from "@/marketing/Models/LeadSwap/InlineSwap";
import { styles } from "@/marketing/Models/LeadSwap/LeadSwap.styles";
import { clientLine } from "@/marketing/Models/LeadSwap/clientLine";
import type { LeadSwapCopy } from "@/marketing/Models/modelsCopy";
import { modelProviders } from "@/marketing/providers/modelProviders";
import { CodeTokens } from "@/ui/code/CodeTokens";
import { tokenize } from "@/ui/code/highlight/tokenize";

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
