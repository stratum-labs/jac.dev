import type { TimelineMonth } from "@/docs/GetStarted/ReleaseNotes/releaseTimeline";
import { ReleaseEntry } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/ReleaseEntry";
import { TimelineRow } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/TimelineRow";
import { Box } from "@/ui/primitives/Box/Box";
import { Heading } from "@/ui/primitives/Heading/Heading";

/** A month on the timeline: its name, then each entry it holds. */
export function ReleaseMonth({ month }: { month: TimelineMonth }) {
  return (
    <Box as="section" aria-labelledby={month.id}>
      <TimelineRow>
        <Heading level={2} size="xl" id={month.id}>
          {month.title}
        </Heading>
      </TimelineRow>
      {month.entries.map((entry) => (
        <ReleaseEntry key={entry.id} entry={entry} />
      ))}
    </Box>
  );
}
