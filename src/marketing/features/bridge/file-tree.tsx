import * as stylex from "@stylexjs/stylex";

import { appProject } from "@/marketing/features/bridge/app-project";
import { FileTreeEntry } from "@/marketing/features/bridge/file-tree-entry";
import { color } from "@/ui/tokens/color.stylex";
import { container } from "@/ui/tokens/container.stylex";
import { space } from "@/ui/tokens/space.stylex";
import { fontSize, letterSpacing } from "@/ui/tokens/typography.stylex";

/** The editor's sidebar: the app's project and its files, folders open, the open file lit. Shows once there is room beside the code. */
export function FileTree() {
  return (
    <nav aria-hidden {...stylex.props(styles.root)}>
      <span {...stylex.props(styles.project)}>{appProject.name}</span>
      {appProject.files.map((file) => (
        <FileTreeEntry key={file.name} name={file.name} depth={file.depth} open={file.name === appProject.open} />
      ))}
    </nav>
  );
}

const styles = stylex.create({
  root: {
    display: { default: "none", [container.md]: "flex" },
    flexDirection: "column",
    flexShrink: 0,
    gap: 2,
    width: 148,
    padding: space.xs,
    borderInlineEndWidth: 1,
    borderInlineEndStyle: "solid",
    borderInlineEndColor: color.line,
    backgroundColor: color.surface,
    fontSize: fontSize.xs,
    color: color.inkMuted,
  },
  project: {
    paddingBlock: space.xxs,
    paddingInline: space.xs,
    color: color.inkSubtle,
    fontSize: fontSize.xs,
    letterSpacing: letterSpacing.wide,
    textTransform: "uppercase",
  },
});
