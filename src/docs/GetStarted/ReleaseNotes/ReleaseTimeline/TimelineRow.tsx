import type { ReactNode } from "react";

import { styles } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/TimelineRow.styles";
import { Box } from "@/ui/primitives/Box/Box";

type TimelineRowProps = {
  /** The day beside an entry, with a dot on the line beside it; a month's row has none. */
  dated?: ReactNode;
  children: ReactNode;
};

/** A row of the timeline: the day at the left and its dot on the line, both staying in view as the row scrolls by, and what it holds to the right. */
export function TimelineRow({ dated, children }: TimelineRowProps) {
  return (
    <Box xstyle={styles.row}>
      <Box xstyle={styles.date}>
        {dated && <Box aria-hidden radius="pill" fill="accent" xstyle={styles.dot} />}
        {dated}
      </Box>
      <Box xstyle={styles.content}>{children}</Box>
    </Box>
  );
}
