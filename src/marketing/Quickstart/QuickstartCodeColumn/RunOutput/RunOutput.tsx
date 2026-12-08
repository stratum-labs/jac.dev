"use client";

import { useRef } from "react";

import { OutputTitle } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/OutputTitle";
import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/RunOutput.styles";
import { StreamedEvents } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/StreamedEvents";
import { TypedReply } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/TypedReply";
import { sampleRun } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/sampleRun";
import { CodeCard } from "@/ui/code/CodeCard/CodeCard";
import { useTicker } from "@/ui/motion/useTicker";
import { Box } from "@/ui/primitives/Box/Box";
import { Stack } from "@/ui/primitives/Stack/Stack";

const FRAME_MS = 1300;

/** The events the run in the last step streams, replayed while the card is on screen. */
export function RunOutput() {
  const ref = useRef<HTMLDivElement>(null);
  const frame = sampleRun[useTicker(ref, sampleRun.length, FRAME_MS)];
  const finished = frame.events.at(-1)?.kind === "finished";

  return (
    <Box ref={ref} height="full">
      <CodeCard title={<OutputTitle finished={finished} />} xstyle={styles.card}>
        <Stack gap="none" paddingBlock="md" paddingInline="lg">
          <StreamedEvents events={frame.events} />
          <TypedReply>{frame.reply}</TypedReply>
        </Stack>
      </CodeCard>
    </Box>
  );
}
