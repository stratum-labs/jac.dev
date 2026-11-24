import * as stylex from "@stylexjs/stylex";
import { FileCode2, FileJson, FolderOpen } from "lucide-react";

import { color } from "@/ui/tokens/color.stylex";
import { radius } from "@/ui/tokens/radius.stylex";
import { space } from "@/ui/tokens/space.stylex";

/** One entry in an editor's file tree: a folder (named with a trailing slash) or a file, indented under its folder, lit when open. */
export function FileTreeEntry({ name, depth, open }: { name: string; depth: number; open: boolean }) {
  const Icon = name.endsWith("/") ? FolderOpen : name.endsWith(".json") ? FileJson : FileCode2;
  return (
    <span {...stylex.props(styles.root, depthStyles[depth ? "nested" : "top"], open && styles.open)}>
      <Icon size={12} strokeWidth={1.75} />
      {name.replace(/\/$/, "")}
    </span>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    alignItems: "center",
    gap: space.xxs,
    paddingBlock: 2,
    paddingInlineEnd: space.xs,
    borderRadius: radius.sm,
    whiteSpace: "nowrap",
  },
  open: { backgroundColor: color.surfaceRaised, color: color.ink },
});

const depthStyles = stylex.create({
  top: { paddingInlineStart: space.xs },
  nested: { paddingInlineStart: space.lg },
});
