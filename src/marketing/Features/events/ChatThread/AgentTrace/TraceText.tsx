import { styles } from "@/marketing/Features/events/ChatThread/AgentTrace/TraceText.styles";
import type { TraceStep } from "@/marketing/Features/events/chatRun";
import { SiteFavicon } from "@/marketing/Features/sites/SiteFavicon";
import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";

/** A trace step's words on one line: its label (breathing while it runs), the site it's on, and its detail. */
export function TraceText({ step }: { step: TraceStep }) {
  const running = step.event.status === "running";
  return (
    <Text as="span" size="sm" truncate grow xstyle={styles.line}>
      <Text as="span" tone={running ? "accent" : "ink"} weight="medium" xstyle={running && styles.breathing}>
        {step.event.label}
      </Text>
      {step.site && (
        <Box as="span" xstyle={styles.site}>
          <SiteFavicon site={step.site} />
        </Box>
      )}
      {step.event.detail && <Text as="span" tone="muted"> {step.event.detail}</Text>}
    </Text>
  );
}
