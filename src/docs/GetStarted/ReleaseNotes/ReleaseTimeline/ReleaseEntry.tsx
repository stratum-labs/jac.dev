import type { TimelineEntry } from "@/docs/GetStarted/ReleaseNotes/releaseTimeline";
import { TimelineRow } from "@/docs/GetStarted/ReleaseNotes/ReleaseTimeline/TimelineRow";
import { MarkdownBody } from "@/docs/md/primitives/MarkdownBody/MarkdownBody";
import { MarkdownInline } from "@/docs/md/primitives/MarkdownBody/MarkdownInline";
import { Heading } from "@/ui/primitives/Heading/Heading";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** One entry on the timeline: the day it shipped beside it, a dot on the line, its title and what it says. */
export function ReleaseEntry({ entry }: { entry: TimelineEntry }) {
  return (
    <TimelineRow
      dated={
        <Text as="time" dateTime={entry.date} size="sm" tone="muted">
          {entry.dateLabel}
        </Text>
      }
    >
      <Stack gap="md">
        <Heading level={3} size="lg" id={entry.id}>
          <MarkdownInline tokens={entry.title} />
        </Heading>
        <MarkdownBody blocks={entry.blocks} />
      </Stack>
    </TimelineRow>
  );
}
