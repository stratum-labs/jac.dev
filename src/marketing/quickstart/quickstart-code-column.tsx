import * as stylex from "@stylexjs/stylex";

import { QuickstartCardDeck } from "@/marketing/quickstart/quickstart-card-deck";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The quickstart's right column: the code deck, rising `peek` px above the panel on wide screens and cut off at its foot. */
export function QuickstartCodeColumn({ peek }: { peek: number }) {
  return (
    <div {...stylex.props(styles.root)}>
      <QuickstartCardDeck xstyle={styles.deck(peek)} />
    </div>
  );
}

const styles = stylex.create({
  root: { position: "relative", minHeight: { default: 400, [media.md]: 0 } },
  deck: (peek: number) => ({
    position: "absolute",
    top: { default: space.lg, [media.md]: -peek },
    bottom: 0,
    left: { default: space.md, [media.md]: 0 },
    right: { default: space.md, [media.md]: space.xxl },
  }),
});
