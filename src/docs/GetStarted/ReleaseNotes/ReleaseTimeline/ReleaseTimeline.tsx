import type { TimelineMonth } from "@/docs/GetStarted/ReleaseNotes/releaseTimeline";
import { ReleaseMonth } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/ReleaseMonth";
import { Box } from "@/ui/primitives/Box/Box";

/** What shipped, month by month, newest first, along one line. */
export function ReleaseTimeline({ months }: { months: ReadonlyArray<TimelineMonth> }) {
  return (
    <Box>
      {months.map((month) => (
        <ReleaseMonth key={month.id} month={month} />
      ))}
    </Box>
  );
}
