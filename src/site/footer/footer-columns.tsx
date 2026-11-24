import * as stylex from "@stylexjs/stylex";

import { FooterColumnList } from "@/site/footer/footer-column-list";
import { footerLinkColumns } from "@/site/footer/footer-link-columns";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The footer's link columns, side by side. */
export function FooterColumns() {
  return (
    <div {...stylex.props(styles.root)}>
      {footerLinkColumns.map((column) => (
        <FooterColumnList key={column.title} column={column} />
      ))}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "grid",
    gap: { default: space.xl, [media.md]: space.xxxl },
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [media.sm]: "repeat(3, auto)" },
  },
});
