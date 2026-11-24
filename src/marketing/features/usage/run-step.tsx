import * as stylex from "@stylexjs/stylex";
import { Check } from "lucide-react";

import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily } from "@/ui/tokens/typography.stylex";

/** One step a run streamed, done: what it did, and on what. */
export function RunStep({ label, detail }: { label: string; detail: string }) {
  return (
    <li {...stylex.props(styles.root)}>
      <Check size={12} aria-hidden {...stylex.props(styles.check)} />
      <span {...stylex.props(styles.label)}>{label}</span>
      <span {...stylex.props(truncateStyles.line, styles.detail)}>{detail}</span>
    </li>
  );
}

const styles = stylex.create({
  root: { display: "flex", alignItems: "center", gap: space.xs, whiteSpace: "nowrap", minWidth: 0 },
  check: { flexShrink: 0, color: color.accent },
  label: { color: color.ink, flexShrink: 0 },
  detail: { color: color.inkSubtle, fontFamily: fontFamily.mono },
});
