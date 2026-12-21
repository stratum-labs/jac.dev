

import { Box, type BoxElement, type BoxProps } from "@/ui/primitives/Box/Box";
import { styles } from "@/ui/primitives/Text/Text.styles";

type TextProps<E extends BoxElement> = BoxProps<E> & {
  /** Sets the type: its size, and the line height that suits it. Leave it out to keep the type around it. */
  size?: keyof typeof styles.size;
  tone?: keyof typeof styles.tone;
  weight?: keyof typeof styles.weight;
  /** Line height, in place of the one its `size` brings; `inherit` keeps the line height around it. */
  leading?: keyof typeof styles.leading;
  /** In the mono face, ligatures off, as code and IDs are. */
  mono?: boolean;
  /** Small caps label: upper case, tracked out. */
  caps?: boolean;
  align?: keyof typeof styles.align;
  /** Kept to one line, cut with an ellipsis. */
  truncate?: boolean;
  /** Cut with an ellipsis after this many lines. */
  clamp?: keyof typeof styles.clamp;
  /** Kept to one line, never cut. */
  nowrap?: boolean;
  /** Whitespace kept as written, as in code. */
  pre?: boolean;
  /** Struck through and faded: taken away. */
  struck?: boolean;
};

/**
 * Text on a `Box`. Every style is opt-in: what is not given comes from around
 * it, so a `Text` inside a mono row stays mono. Give it a `size` to set the
 * type; headings use `Heading`.
 */
export function Text<E extends BoxElement = "p">({
  as,
  size,
  tone,
  weight,
  leading,
  mono = false,
  caps = false,
  align,
  truncate = false,
  clamp,
  nowrap = false,
  pre = false,
  struck = false,
  xstyle,
  ...props
}: TextProps<E>) {
  return (
    <Box
      as={(as ?? "p") as E}
      {...(props as BoxProps<E>)}
      xstyle={[
        size && styles.size[size],
        tone && styles.tone[tone],
        weight && styles.weight[weight],
        leading && styles.leading[leading],
        mono && styles.base.mono,
        caps && styles.base.caps,
        align && styles.align[align],
        truncate && styles.base.truncate,
        clamp && styles.clamp[clamp],
        nowrap && styles.base.nowrap,
        pre && styles.base.pre,
        struck && styles.base.struck,
        xstyle,
      ]}
    />
  );
}
