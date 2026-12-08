import { FooterColumnList } from "@/site/Footer/FooterColumns/FooterColumnList";
import { styles } from "@/site/Footer/FooterColumns/FooterColumns.styles";
import { footerLinkColumns } from "@/site/Footer/FooterColumns/footerLinkColumns";
import { Box } from "@/ui/primitives/Box/Box";

/** The footer's link columns, side by side. */
export function FooterColumns() {
  return (
    <Box xstyle={styles.grid}>
      {footerLinkColumns.map((column) => (
        <FooterColumnList key={column.title} column={column} />
      ))}
    </Box>
  );
}
