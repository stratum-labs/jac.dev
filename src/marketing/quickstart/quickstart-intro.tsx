import { Suspense } from "react";
import * as stylex from "@stylexjs/stylex";

import { ApiKeyPanel } from "@/marketing/quickstart/api-key-panel";
import { quickstartCopy } from "@/marketing/quickstart/quickstart-copy";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { Stack } from "@/ui/primitives/stack/stack";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** The quickstart's left column: the heading and lead, then the visitor's API key. */
export function QuickstartIntro({ titleId }: { titleId: string }) {
  return (
    <Stack gap="lg" xstyle={styles.root}>
      <SectionHeading title={<span id={titleId}>{quickstartCopy.title}</span>} lead={quickstartCopy.lead} />
      <Suspense fallback={null}>
        <ApiKeyPanel />
      </Suspense>
    </Stack>
  );
}

const styles = stylex.create({
  root: {
    alignSelf: "center",
    paddingBlock: space.lg,
    paddingInline: { default: space.lg, [media.md]: space.xl },
  },
});
