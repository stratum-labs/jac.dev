import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/code/CodeTokens.styles";
import type { CodeToken } from "@/ui/code/highlight/tokenize";

/** One highlighted line's runs of text, each in its colour for the page's scheme. */
export function CodeTokens({ tokens }: { tokens: ReadonlyArray<CodeToken> }) {
  return tokens.map((token) => (
    <span key={token.offset} {...stylex.props(styles.token(token.light, token.dark), token.italic && styles.italic)}>
      {token.content}
    </span>
  ));
}
