import { Suspense } from "react";

import { ApiKeyPanel } from "@/marketing/Quickstart/QuickstartIntro/ApiKeyPanel";
import { styles } from "@/marketing/Quickstart/QuickstartIntro/QuickstartIntro.styles";
import { quickstartCopy } from "@/marketing/Quickstart/quickstartCopy";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The quickstart's left column: the heading and lead, then the visitor's API key. */
export function QuickstartIntro({ titleId }: { titleId: string }) {
  return (
    <Stack gap="lg" paddingBlock="lg" xstyle={styles.column}>
      <SectionHeading title={<span id={titleId}>{quickstartCopy.title}</span>} lead={quickstartCopy.lead} />
      <Suspense fallback={null}>
        <ApiKeyPanel />
      </Suspense>
    </Stack>
  );
}
