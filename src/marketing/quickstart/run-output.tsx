"use client";

import { useRef } from "react";
import * as stylex from "@stylexjs/stylex";

import { OutputTitle } from "@/marketing/quickstart/output-title";
import { StreamedEvents } from "@/marketing/quickstart/streamed-events";
import { TypedReply } from "@/marketing/quickstart/typed-reply";
import { sampleRun } from "@/sdk/events/sample-run";
import { CodeCard } from "@/ui/code/code-card";
import { useTicker } from "@/ui/motion/use-ticker";
import { space } from "@/ui/tokens/space.stylex";

const FRAME_MS = 1300;

/** The events the run in the last step streams, replayed while the card is on screen. */
export function RunOutput() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = sampleRun[useTicker(ref, sampleRun.length, FRAME_MS)];
  const finished = frame.events.at(-1)?.kind === "finished";

  return (
    <div ref={ref} {...stylex.props(styles.root)}>
      <CodeCard title={<OutputTitle finished={finished} />} xstyle={styles.root}>
        <div {...stylex.props(styles.body)}>
          <StreamedEvents events={frame.events} />
          <TypedReply>{frame.reply}</TypedReply>
        </div>
      </CodeCard>
    </div>
  );
}

const styles = stylex.create({
  root: { height: "100%" },
  body: { display: "flex", flexDirection: "column", paddingBlock: space.md, paddingInline: space.lg },
});
