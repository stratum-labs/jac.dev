import { FileCode2, FileJson, FolderOpen } from "lucide-react";

import { styles } from "@/marketing/Features/bridge/EditorWindow/FileTree/FileTreeEntry.styles";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** One entry in an editor's file tree: a folder (named with a trailing slash) or a file, indented under its folder, lit when open. */
export function FileTreeEntry({ name, depth, open }: { name: string; depth: number; open: boolean }) {
  const Icon = name.endsWith("/") ? FolderOpen : name.endsWith(".json") ? FileJson : FileCode2;
  return (
    <Stack as="span" direction="row" align="center" gap="xxs" paddingStart={depth ? "lg" : "xs"} paddingEnd="xs" radius="sm" fill={open ? "raised" : undefined} xstyle={styles.entry}>
      <Icon size={12} strokeWidth={1.75} />
      {name.replace(/\/$/, "")}
    </Stack>
  );
}
