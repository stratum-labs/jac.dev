import type * as stylex from "@stylexjs/stylex";

import { MockChip } from "@/ui/mock/MockChip";
import { StatusDot } from "@/ui/primitives/StatusDot/StatusDot";

/** A service's status, up: a sage dot and "Running". */
export function RunningChip({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  return (
    <MockChip tone="accent" icon={<StatusDot />} xstyle={xstyle}>
      Running
    </MockChip>
  );
}
