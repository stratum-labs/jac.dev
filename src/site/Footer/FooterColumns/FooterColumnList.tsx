import type { FooterColumn } from "@/site/Footer/FooterColumns/footerLinkColumns";
import { Eyebrow } from "@/ui/primitives/Eyebrow/Eyebrow";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** One titled list of footer links. */
export function FooterColumnList({ column }: { column: FooterColumn }) {
  return (
    <Stack gap="md">
      <Eyebrow>{column.title}</Eyebrow>
      <Stack as="ul" gap="sm">
        {column.links.map((link) => (
          <li key={link.label}>
            <TextLink href={link.href} size="sm">
              {link.label}
            </TextLink>
          </li>
        ))}
      </Stack>
    </Stack>
  );
}
