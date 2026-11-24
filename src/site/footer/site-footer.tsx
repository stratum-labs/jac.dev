import * as stylex from "@stylexjs/stylex";

import { FooterBrand } from "@/site/footer/footer-brand";
import { FooterColumns } from "@/site/footer/footer-columns";
import { FooterLegal } from "@/site/footer/footer-legal";
import { Section } from "@/ui/primitives/section/section";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** Logo and blurb left, link columns right, legal line below. */
export function SiteFooter() {
  return (
    <footer>
      <Section spacing="compact" xstyle={styles.band} innerStyle={styles.rails}>
        <div {...stylex.props(styles.top)}>
          <FooterBrand />
          <FooterColumns />
        </div>
        <FooterLegal />
      </Section>
    </footer>
  );
}

const styles = stylex.create({
  // The page's ruled grid, kept for the footer alone: a hairline across its
  // top, and on wide screens a rail either side of its column.
  band: {
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.line,
  },
  rails: {
    borderInlineWidth: { default: 0, [media.lg]: 1 },
    borderInlineStyle: "solid",
    borderInlineColor: color.line,
  },
  top: {
    display: "grid",
    gap: space.xxl,
    gridTemplateColumns: { default: "1fr", [media.md]: "minmax(0, 1fr) auto" },
  },
});
