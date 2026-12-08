import "@/ui/global/reset.css";
import "@/ui/global/stylex.css";

import type { Metadata } from "next";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/app/layout.styles";
import { product } from "@/site/product";
import { fonts } from "@/ui/fonts/fonts";
import { MotionProvider } from "@/ui/motion/MotionProvider";

/** The site's title and description, for every page that doesn't set its own. */
export const metadata: Metadata = {
  title: { default: `${product.name} — ${product.tagline}`, template: `%s · ${product.name}` },
  description: product.description,
};

/** Every page's document: the fonts, the reset and the motion provider around it. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fonts.sans.variable} ${fonts.mono.variable}`}>
      <body {...stylex.props(styles.body)}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
