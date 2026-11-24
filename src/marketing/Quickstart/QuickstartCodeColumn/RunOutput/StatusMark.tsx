import * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/StatusMark.styles";
import type { EventStatus } from "@/marketing/runEvent";
import { StatusDot } from "@/ui/primitives/StatusDot/StatusDot";
import { Tile } from "@/ui/primitives/Tile/Tile";

/** Pulsing dot while an event runs, solid check-dot once it is done. */
export function StatusMark({ status }: { status: EventStatus }) {
  return (
    <Tile aria-label={status} role="img" size={10} position="relative">
      {status === "running" && <span aria-hidden {...stylex.props(styles.ring)} />}
      <StatusDot xstyle={status === "done" && styles.done} />
    </Tile>
  );
}
