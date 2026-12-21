

import { Box, type BoxElement, type BoxProps } from "@/ui/primitives/Box/Box";
import { styles } from "@/ui/primitives/Stack/Stack.styles";

type StackProps<E extends BoxElement> = BoxProps<E> & {
  direction?: keyof typeof styles.direction;
  gap?: keyof typeof styles.gap;
  align?: keyof typeof styles.align;
  justify?: keyof typeof styles.justify;
  wrap?: boolean;
  /** Flows inline with the text around it, as a chip or a label with its icon does. */
  inline?: boolean;
};

/** Flex layout on a `Box`: a column by default, or a row, spaced by a token gap. */
export function Stack<E extends BoxElement = "div">({
  direction = "column",
  gap = "md",
  align,
  justify,
  wrap = false,
  inline = false,
  xstyle,
  ...props
}: StackProps<E>) {
  return (
    <Box
      {...(props as BoxProps<E>)}
      xstyle={[
        inline ? styles.base.inline : styles.base.root,
        styles.direction[direction],
        styles.gap[gap],
        align && styles.align[align],
        justify && styles.justify[justify],
        wrap && styles.base.wrap,
        xstyle,
      ]}
    />
  );
}
