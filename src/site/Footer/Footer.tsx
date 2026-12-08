import { FooterBrand } from "@/site/Footer/FooterBrand";
import { styles } from "@/site/Footer/Footer.styles";
import { FooterColumns } from "@/site/Footer/FooterColumns/FooterColumns";
import { FooterLegal } from "@/site/Footer/FooterLegal/FooterLegal";
import { Box } from "@/ui/primitives/Box/Box";
import { Section } from "@/ui/primitives/Section/Section";

/** Logo and blurb left, link columns right, legal line below. */
export function Footer() {
  return (
    <footer>
      <Section spacing="compact" xstyle={styles.band} innerStyle={styles.rails}>
        <Box xstyle={styles.top}>
          <FooterBrand />
          <FooterColumns />
        </Box>
        <FooterLegal />
      </Section>
    </footer>
  );
}
