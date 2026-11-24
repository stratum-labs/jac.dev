import type * as stylex from "@stylexjs/stylex";

import { MockChip } from "@/ui/mock/mock-chip";
import { StatusDot } from "@/ui/primitives/status-dot/status-dot";

/** A service's status, up: a sage dot and "Running". */
export function RunningChip({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return (
    <MockChip tone="accent" icon={<StatusDot />} xstyle={xstyle}>
      Running
    </MockChip>
  );
}
