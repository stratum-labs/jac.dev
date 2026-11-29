import * as stylex from "@stylexjs/stylex";

import { CodeTokens } from "@/ui/code/CodeTokens";
import { type CodeLanguage, tokenize } from "@/ui/code/tokenize";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize, lineHeight } from "@/ui/tokens/typography.stylex";

type CodeBlockProps = {
  code: string;
  lang: CodeLanguage;
  xstyle?: stylex.StyleXStyles;
};

/** Highlighted at render time on the server, in both color schemes. Ships zero highlighting JS. */
export async function CodeBlock({ code, lang, xstyle }: CodeBlockProps) {
  const lines = await tokenize(code, lang);
  return (
    <pre {...stylex.props(styles.pre, xstyle)}>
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

const styles = stylex.create({
  pre: {
    overflowX: "auto",
    paddingBlock: space.lg,
    paddingInline: space.lg,
    color: color.ink,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.normal,
    tabSize: 2,
    scrollbarWidth: "thin",
  },
  code: { display: "block", minWidth: "max-content" },
  line: { display: "block", minHeight: "1lh" },
});
