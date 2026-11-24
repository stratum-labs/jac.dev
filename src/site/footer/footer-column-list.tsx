import { Link } from "@/ui/primitives/link/link";
import * as stylex from "@stylexjs/stylex";

import type { FooterColumn } from "@/site/footer/footer-link-columns";
import { Eyebrow } from "@/ui/primitives/eyebrow/eyebrow";
import { Stack } from "@/ui/primitives/stack/stack";
import { color } from "@/ui/tokens/color.stylex";
import { duration } from "@/ui/tokens/motion.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** One titled list of footer links. */
export function FooterColumnList({ column }: { column: FooterColumn }) {
  return (
    <Stack gap="md">
      <Eyebrow>{column.title}</Eyebrow>
      <Stack as="ul" gap="sm">
        {column.links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} {...stylex.props(styles.link)}>
              {link.label}
            </Link>
          </li>
        ))}
      </Stack>
    </Stack>
  );
}

const styles = stylex.create({
  link: {
    color: { default: color.inkMuted, ":hover": color.ink },
    fontSize: fontSize.sm,
    transitionProperty: "color",
    transitionDuration: duration.fast,
  },
});
