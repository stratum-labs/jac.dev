import { FileCode2 } from "lucide-react";

import { BridgeChip } from "@/marketing/Features/bridge/EditorWindow/EditorTabs/BridgeChip";
import { styles } from "@/marketing/Features/bridge/EditorWindow/EditorTabs/EditorTabs.styles";
import { appProject } from "@/marketing/Features/bridge/EditorWindow/appProject";
import type { BridgeStatus } from "@/marketing/Features/bridge/bridgeRun";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The editor's tab bar: the open file's tab, and at its end the app's link to the agent. */
export function EditorTabs({ client }: { client: BridgeStatus }) {
  return (
    <Stack direction="row" align="center" justify="between" gap="sm" height={40} paddingEnd="sm" ruled="bottom" fill="surface">
      <Stack as="span" inline direction="row" align="center" gap="xxs" paddingInline="sm" fill="canvas" xstyle={styles.openTab}>
        <FileCode2 size={12} strokeWidth={1.75} aria-hidden />
        {appProject.open}
      </Stack>
      <BridgeChip state={client} />
    </Stack>
  );
}
