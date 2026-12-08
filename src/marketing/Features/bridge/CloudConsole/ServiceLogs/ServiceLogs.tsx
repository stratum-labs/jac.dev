"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";

import { LogLine } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/LogLine";
import { styles } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/ServiceLogs.styles";
import { cloudLogs } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/cloudLogs";
import { transition } from "@/ui/motion/transition";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The service's log growing a line at a time, up to bridge frame `frame`, each line easing in. */
export function ServiceLogs({ frame }: { frame: number }) {
  return (
    <Stack gap="none" minHeight={104} paddingBlock="xs" paddingInline="md" xstyle={styles.log}>
      <AnimatePresence initial={false}>
        {cloudLogs
          .filter((log) => log.from <= frame)
          .map((log) => (
            <m.div key={log.level} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={transition.enter}>
              <LogLine log={log} />
            </m.div>
          ))}
      </AnimatePresence>
    </Stack>
  );
}
