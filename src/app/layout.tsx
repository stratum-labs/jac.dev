import "@/ui/global/reset.css";
import "@/ui/global/stylex.css";

import type { Metadata } from "next";
import * as stylex from "@stylexjs/stylex";

import { styles } from "@/app/layout.styles";
import { product } from "@/site/product";
import { fonts } from "@/ui/fonts/fonts";
import { MotionProvider } from "@/ui/motion/MotionProvider";

export const metadata: Metadata = {
  title: { default: `${product.name} — ${product.tagline}`, template: `%s · ${product.name}` },
  description: product.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fonts.sans.variable} ${fonts.mono.variable}`}>
      <body {...stylex.props(styles.body)}>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
