import * as stylex from "@stylexjs/stylex";

import { truncateStyles } from "@/ui/styles/truncate-styles";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** One field of an event as a dev tool shows it: its key and quoted value, lit when it's the one to look at. */
export function EventField({ name, value, lit }: { name: string; value: string; lit: boolean }) {
  return (
    <span {...stylex.props(styles.root, lit && styles.lit)}>
      <span {...stylex.props(styles.name)}>{name}</span>
      <span {...stylex.props(truncateStyles.line, styles.value)}>&quot;{value}&quot;</span>
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    gap: space.xs,
    marginInline: `calc(-1 * ${space.xxs})`,
    paddingInline: space.xxs,
    borderRadius: radius.sm,
    whiteSpace: "nowrap",
    overflow: "hidden",
  },
  lit: { backgroundColor: color.accentSoft },
  name: { width: 48, flexShrink: 0, color: color.inkMuted },
  value: { color: color.accent },
});
