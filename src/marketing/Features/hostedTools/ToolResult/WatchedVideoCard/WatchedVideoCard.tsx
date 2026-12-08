import type { WatchedVideo } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/watchedVideo";
import { TranscriptLine } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/TranscriptLine";
import { VideoSummary } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/VideoSummary";
import { Stack } from "@/ui/primitives/Stack/Stack";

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
