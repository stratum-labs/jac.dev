import * as stylex from "@stylexjs/stylex";
import { Brain, Globe, LoaderCircle, type LucideIcon, PlayCircle, Search } from "lucide-react";

import { styles } from "@/marketing/Features/events/ChatThread/AgentTrace/TraceIcon.styles";
import type { StepKind } from "@/marketing/Features/events/chatRun";
import type { EventStatus } from "@/marketing/runEvent";
import { Text } from "@/ui/primitives/Text/Text";
import { Tile } from "@/ui/primitives/Tile/Tile";

const icons: Record<StepKind, LucideIcon> = {
  thinking: Brain,
  search: Search,
  fetch: Globe,
  watch: PlayCircle,
};

/** A trace step's mark on the rail: a spinner while it runs, its tool's icon once done. Its tile breaks the rail. */
export function TraceIcon({ step, status }: { step: StepKind; status: EventStatus }) {
  const Icon = status === "running" ? LoaderCircle : icons[step];
  return (
    <Tile size={16} position="relative" fill="canvas">
      <Text as="span" tone="subtle" xstyle={styles.mark}>
        <Icon size={13} strokeWidth={1.75} aria-hidden {...stylex.props(status === "running" && styles.spin)} />
      </Text>
    </Tile>
  );
}
