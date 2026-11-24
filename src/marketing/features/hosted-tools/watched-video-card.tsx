import type { WatchedVideo } from "@/marketing/features/hosted-tools/watched-video";
import { TranscriptLine } from "@/marketing/features/hosted-tools/transcript-line";
import { VideoSummary } from "@/marketing/features/hosted-tools/video-summary";
import { Stack } from "@/ui/primitives/stack/stack";

/** A watched video: its thumbnail and length, its title and channel, and the transcript, stamped by time. */
export function WatchedVideoCard({ video }: { video: WatchedVideo }) {
  return (
    <Stack as="article" gap="sm">
      <VideoSummary video={video} />
      <Stack as="ul" gap="xxs">
        {video.transcript.map((entry) => (
          <TranscriptLine key={entry.at} at={entry.at} line={entry.line} />
        ))}
      </Stack>
    </Stack>
  );
}
