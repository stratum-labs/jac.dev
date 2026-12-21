

import { Box, type BoxElement, type BoxProps } from "@/ui/primitives/Box/Box";
import { styles } from "@/ui/primitives/VisuallyHidden/VisuallyHidden.styles";

/** Present for assistive tech and the keyboard, unseen on the page: a label, or a control a figure stands in for. */
export function VisuallyHidden<E extends BoxElement = "span">({ as, xstyle, ...props }: BoxProps<E>) {
  return <Box {...(props as BoxProps<E>)} as={(as ?? "span") as E} xstyle={[styles.hidden, xstyle]} />;
}
