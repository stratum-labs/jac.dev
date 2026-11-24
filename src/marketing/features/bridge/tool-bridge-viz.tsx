"use client";

import { useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { bridgeRun } from "@/marketing/features/bridge/bridge-run";
import { EditorWindow } from "@/marketing/features/bridge/editor-window";
import { CloudConsole } from "@/marketing/features/bridge/cloud-console";
import type { CodeToken } from "@/ui/code/tokenize";
import { useTicker } from "@/ui/motion/use-ticker";
import { space } from "@/ui/tokens/space.stylex";

/**
 * The client tool bridge as the two windows you'd watch: the cloud console
 * the agent runs in, where it calls `str_replace` and gets the result back,
 * and the connected desktop app, whose open file the agent's call edits.
 */
export function ToolBridgeViz({
  lines,
  after,
}: {
  lines: ReadonlyArray<ReadonlyArray<CodeToken>>;
  after: ReadonlyArray<CodeToken>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const index = useTicker(ref, bridgeRun.frames.length, bridgeRun.frameMs);
  const frame = bridgeRun.frames[index];

  return (
    <div ref={ref} {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.layout)}>
        <CloudConsole frame={index} xstyle={styles.console} />
        <EditorWindow
          client={frame.client}
          edit={frame.edit}
          lines={lines}
          after={after}
          xstyle={styles.editor}
        />
      </div>
    </div>
  );
}

const styles = stylex.create({
  // The cloud first, behind, top left; the app in front, lower right, so the
  // line the call edits sits clear of the console, in view above the fold.
  root: { position: "relative", minWidth: 0, paddingBottom: space.xxl },
  layout: { position: "relative" },
  console: { width: "84%" },
  editor: { position: "absolute", top: 172, insetInlineEnd: 0, width: "82%" },
});
