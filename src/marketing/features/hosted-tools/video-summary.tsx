import * as stylex from "@stylexjs/stylex";

import type { WatchedVideo } from "@/marketing/features/hosted-tools/watched-video";
import { VideoThumb } from "@/marketing/features/hosted-tools/video-thumb";
import { Stack } from "@/ui/primitives/stack/stack";
import { Text } from "@/ui/primitives/text/text";

/** A video at a glance: its thumbnail and length, beside its title and channel. */
export function VideoSummary({ video }: { video: WatchedVideo }) {
  return (
    <Stack direction="row" align="center" gap="sm">
      <VideoThumb duration={video.duration} />
      <Stack gap="xxs">
        <Text size="sm" weight="medium" xstyle={styles.title}>
          {video.title}
        </Text>
        <Text size="xs" tone="subtle">
          {video.channel}
        </Text>
      </Stack>
    </Stack>
  );
}

const styles = stylex.create({
  title: {
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: 2,
    overflow: "hidden",
  },
});
