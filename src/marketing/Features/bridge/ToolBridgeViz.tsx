"use client";

import { useRef } from "react";

import { styles } from "@/marketing/Features/bridge/ToolBridgeViz.styles";
import { CloudConsole } from "@/marketing/Features/bridge/CloudConsole/CloudConsole";
import { EditorWindow } from "@/marketing/Features/bridge/EditorWindow/EditorWindow";
import { bridgeRun } from "@/marketing/Features/bridge/bridgeRun";
import type { CodeToken } from "@/ui/code/highlight/tokenize";
import { useTicker } from "@/ui/motion/useTicker";
import { Box } from "@/ui/primitives/Box/Box";

/**
 * The client tool bridge as the two windows you'd watch: the cloud console
 * the agent runs in, where it calls `str_replace` and gets the result back,
 * and the connected desktop app, whose open file the agent's call edits.
 */
export function ToolBridgeViz({ lines, after }: { lines: ReadonlyArray<ReadonlyArray<CodeToken>>; after: ReadonlyArray<CodeToken> }) {
  const ref = useRef<HTMLDivElement>(null);
  const index = useTicker(ref, bridgeRun.frames.length, bridgeRun.frameMs);
  const frame = bridgeRun.frames[index];
  return (
    <Box ref={ref} position="relative" paddingBottom="xxl" xstyle={styles.root}>
      <Box position="relative">
        <CloudConsole frame={index} xstyle={styles.console} />
        <EditorWindow client={frame.client} edit={frame.edit} lines={lines} after={after} xstyle={styles.editor} />
      </Box>
    </Box>
  );
}
