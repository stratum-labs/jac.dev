import { Check } from "lucide-react";

import { AgentName } from "@/marketing/Features/agents/AgentName";
import type { FeatureAgent } from "@/marketing/Features/agents/featureAgents";
import { Spinner } from "@/ui/icons/Spinner";
import { MockChip } from "@/ui/mock/MockChip";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The chat's title bar, named: the agent and its model, and whether it is working. */
export function TitledChatHeader({ agent, working }: { agent: FeatureAgent; working: boolean }) {
  return (
    <Stack direction="row" align="center" gap="xs" height={48} paddingInline="md" ruled="bottom">
      <AgentName agent={agent} />
      <Box as="span" push="end">
        <MockChip tone={working ? "accent" : "neutral"} icon={working ? <Spinner /> : <Check size={12} aria-hidden />}>
          {working ? "Working" : "Done"}
        </MockChip>
      </Box>
    </Stack>
  );
}
