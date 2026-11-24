import * as stylex from "@stylexjs/stylex";

import { EventField } from "@/marketing/features/events/event-field";
import type { RunEvent } from "@/sdk/events/run-event";
import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { shadow } from "@/ui/tokens/shadow.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

const FIELDS = ["kind", "label", "detail", "status"] as const satisfies ReadonlyArray<keyof RunEvent>;

/**
 * The event behind a step, as the SDK streams it, opened over the step like
 * a dev tool would: its fields, the ready-made label lit as the one you render.
 */
export function EventPopover({ event }: { event: RunEvent }) {
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.title)}>RunEvent</span>
      {FIELDS.map((name) => {
        const value = event[name];
        return value === undefined ? null : (
          <EventField key={name} name={name} value={value} lit={name === "label"} />
        );
      })}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
    width: 248,
    padding: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: color.line,
    borderRadius: radius.lg,
    backgroundColor: color.canvas,
    boxShadow: shadow.float,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
  title: { marginBottom: space.xxs, color: color.inkSubtle },
});
