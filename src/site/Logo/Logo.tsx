import * as stylex from "@stylexjs/stylex";

import { styles } from "@/site/Logo/Logo.styles";
import { LiveJackMark } from "@/site/Logo/mark/LiveJackMark";
import { product } from "@/site/product";
import { routes } from "@/site/routes";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** The mark, as a small 3D jack, and the wordmark, linking home. */
export function Logo() {
  return (
    <TextLink href={routes.home} aria-label={`${product.name} home`} tone="ink" gap="xs">
      <LiveJackMark height={22} />
      <span {...stylex.props(styles.word)}>{product.name}</span>
    </TextLink>
  );
}
