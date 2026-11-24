import { Check, Plug } from "lucide-react";

import type { BridgeStatus } from "@/marketing/Features/bridge/bridgeRun";
import { Spinner } from "@/ui/icons/Spinner";
import { MockChip } from "@/ui/mock/MockChip";

const icons = {
  idle: <Plug size={12} aria-hidden />,
  running: <Spinner />,
  done: <Check size={12} aria-hidden />,
};

/** The connected app's status: connected, running a client tool (in sage), or done. */
export function BridgeChip({ state }: { state: BridgeStatus }) {
  return (
    <MockChip
      tone={state.status === "running" ? "accent" : "neutral"}
      icon={icons[state.status]}
    >
      {state.label}
    </MockChip>
  );
}
