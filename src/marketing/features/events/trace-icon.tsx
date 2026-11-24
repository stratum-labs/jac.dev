import * as stylex from "@stylexjs/stylex";
import {
  Brain,
  Globe,
  LoaderCircle,
  type LucideIcon,
  PlayCircle,
  Search,
} from "lucide-react";

import type { StepKind } from "@/marketing/features/events/chat-run";
import type { EventStatus } from "@/sdk/events/run-event";
import { color } from "@/ui/tokens/color.stylex";

const icons: Record<StepKind, LucideIcon> = {
  thinking: Brain,
  search: Search,
  fetch: Globe,
  watch: PlayCircle,
};

const spin = stylex.keyframes({ to: { transform: "rotate(360deg)" } });

/** A trace step's mark on the rail: a spinner while it runs, its tool's icon once done. */
export function TraceIcon({
  step,
  status,
}: {
  step: StepKind;
  status: EventStatus;
}) {
  const Icon = status === "running" ? LoaderCircle : icons[step];
  return (
    <span {...stylex.props(styles.root)}>
      <Icon
        size={13}
        strokeWidth={1.75}
        aria-hidden
        {...stylex.props(status === "running" && styles.spin)}
      />
    </span>
  );
}

const styles = stylex.create({
  root: {
    position: "relative",
    display: "grid",
    placeItems: "center",
    width: 16,
    height: 16,
    backgroundColor: color.canvas,
    color: color.inkSubtle,
  },
  spin: {
    color: color.accent,
    animationName: spin,
    animationDuration: "0.9s",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },
});
