import "@/ui/global/reset.css";
import "@/ui/global/stylex.css";

import type { Metadata } from "next";
import * as stylex from "@stylexjs/stylex";

import { sdk } from "@/sdk/sdk";
import { fonts } from "@/ui/fonts/fonts";
import { MotionProvider } from "@/ui/motion/motion-provider";
import { color } from "@/ui/tokens/color.stylex";
import { fontFamily } from "@/ui/tokens/typography.stylex";

export const metadata: Metadata = {
  title: { default: `${sdk.name} — ${sdk.tagline}`, template: `%s · ${sdk.name}` },
  description: sdk.description,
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

const styles = stylex.create({
  body: {
    backgroundColor: color.canvas,
    color: color.ink,
    fontFamily: fontFamily.sans,
  },
});
