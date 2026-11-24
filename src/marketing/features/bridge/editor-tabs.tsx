import * as stylex from "@stylexjs/stylex";
import { FileCode2 } from "lucide-react";

import { appProject } from "@/marketing/features/bridge/app-project";
import { BridgeChip } from "@/marketing/features/bridge/bridge-chip";
import type { BridgeStatus } from "@/marketing/features/bridge/bridge-run";
import { color } from "@/ui/tokens/color.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize } from "@/ui/tokens/typography.stylex";

/** The editor's tab bar: the open file's tab, and at its end the app's link to the agent. */
export function EditorTabs({ client }: { client: BridgeStatus }) {
  return (
    <div {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.tab)}>
        <FileCode2 size={12} strokeWidth={1.75} aria-hidden />
        {appProject.open}
      </span>
      <BridgeChip state={client} />
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    height: 40,
    paddingInlineEnd: space.sm,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
    backgroundColor: color.surface,
  },
  tab: {
    display: "inline-flex",
    alignItems: "center",
    alignSelf: "stretch",
    gap: space.xxs,
    paddingInline: space.sm,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    backgroundColor: color.canvas,
    color: color.ink,
    fontSize: fontSize.xs,
    // Sits over the tab bar's bottom border, as an open tab does.
    marginBottom: -1,
  },
});
