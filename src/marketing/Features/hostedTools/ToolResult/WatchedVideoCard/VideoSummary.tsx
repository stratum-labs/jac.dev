import type { WatchedVideo } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/watchedVideo";
import { VideoThumb } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/VideoThumb";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** A video at a glance: its thumbnail and length, beside its title and channel. */
export function VideoSummary({ video }: { video: WatchedVideo }) {
  return (
    <Stack direction="row" align="center" gap="sm">
      <VideoThumb duration={video.duration} />
      <Stack gap="xxs">
        <Text size="sm" weight="medium" clamp={2}>
          {video.title}
        </Text>
        <Text size="xs" tone="subtle">
          {video.channel}
        </Text>
      </Stack>
    </Stack>
  );
}
