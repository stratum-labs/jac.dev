

import { Box, type BoxProps } from "@/ui/primitives/Box/Box";
import { styles } from "@/ui/primitives/Heading/Heading.styles";

type HeadingProps = Omit<BoxProps<"h2">, "as"> & {
  /** Document outline. Independent of how big it looks. */
  level: 1 | 2 | 3 | 4;
  /** Visual size. Defaults to the size that matches `level`. */
  size?: keyof typeof styles.size;
};

const defaultSize = { 1: "xl", 2: "lg", 3: "md", 4: "sm" } as const;

/** Section and page titles on a `Box`. `level` sets semantics, `size` sets appearance. */
export function Heading({ level, size = defaultSize[level], xstyle, ...props }: HeadingProps) {
  return <Box {...(props as BoxProps<"h2">)} as={`h${level}`} xstyle={[styles.base.root, styles.size[size], xstyle]} />;
}
