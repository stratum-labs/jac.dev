import * as stylex from "@stylexjs/stylex";

import { sdk } from "@/sdk/sdk";
import { Logo } from "@/site/logo";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";

/** The footer's brand: the logo over what JAC is, in a line. */
export function FooterBrand() {
  return (
    <Stack gap="md" xstyle={styles.root}>
      <Logo />
      <Text size="sm" tone="muted">
        {sdk.summary}
      </Text>
    </Stack>
  );
}

const styles = stylex.create({
  root: { maxWidth: "36ch" },
});
