import { FileTreeEntry } from "@/marketing/Features/bridge/EditorWindow/FileTree/FileTreeEntry";
import { styles } from "@/marketing/Features/bridge/EditorWindow/FileTree/FileTree.styles";
import { appProject } from "@/marketing/Features/bridge/EditorWindow/appProject";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The editor's sidebar: the app's project and its files, folders open, the open file lit. Shows once there is room beside the code. */
export function FileTree() {
  return (
    <Stack as="nav" aria-hidden gap="none" width={148} padding="xs" fill="surface" fixed xstyle={styles.tree}>
      <Text as="span" size="xs" tone="subtle" caps paddingBlock="xxs" paddingInline="xs" xstyle={styles.project}>
        {appProject.name}
      </Text>
      {appProject.files.map((file) => (
        <FileTreeEntry key={file.name} name={file.name} depth={file.depth} open={file.name === appProject.open} />
      ))}
    </Stack>
  );
}
