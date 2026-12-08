import * as stylex from "@stylexjs/stylex";

import { Box, type BoxElement, type BoxProps } from "@/ui/primitives/Box/Box";

type TileProps<E extends BoxElement> = Omit<BoxProps<E>, "width" | "height"> & {
  /** The tile's side, in pixels. */
  size: number;
  /** Sits in a line of text, on its middle. */
  inline?: boolean;
};

/** A fixed square with its content centred: an icon's tile, an avatar, a favicon. Fill, border and radius as any `Box`. */
export function Tile<E extends BoxElement = "span">({ as, size, inline = false, xstyle, ...props }: TileProps<E>) {
  return <Box {...(props as BoxProps<E>)} as={(as ?? "span") as E} width={size} height={size} fixed xstyle={[inline ? styles.inline : styles.block, xstyle]} />;
}

const styles = stylex.create({
  block: { display: "grid", placeItems: "center" },
  inline: { display: "inline-grid", placeItems: "center", verticalAlign: "middle" },
});
