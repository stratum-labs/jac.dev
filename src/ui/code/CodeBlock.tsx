import * as stylex from "@stylexjs/stylex";

import { styles } from "@/ui/code/CodeBlock.styles";
import { CodeTokens } from "@/ui/code/CodeTokens";
import { type CodeLanguage, tokenize } from "@/ui/code/highlight/tokenize";

type CodeBlockProps = {
  code: string;
  lang: CodeLanguage;
  xstyle?: stylex.StyleXStyles;
};

/** Highlighted at render time on the server, in both color schemes. Ships zero highlighting JS. Focusable, so a keyboard can scroll a line too wide for its card. */
export async function CodeBlock({ code, lang, xstyle }: CodeBlockProps) {
  const lines = await tokenize(code, lang);
  return (
    <pre tabIndex={0} {...stylex.props(styles.pre, xstyle)}>
      <code {...stylex.props(styles.code)}>
        {lines.map((line, row) => (
          <span key={row} {...stylex.props(styles.line)}>
            <CodeTokens tokens={line} />
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}
