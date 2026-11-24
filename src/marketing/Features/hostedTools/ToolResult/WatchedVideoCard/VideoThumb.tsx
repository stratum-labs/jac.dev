import { styles } from "@/marketing/Features/hostedTools/ToolResult/WatchedVideoCard/VideoThumb.styles";
import { YoutubeMark } from "@/ui/icons/YoutubeMark";
import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";

/** A video's thumbnail: the YouTube mark on a dark frame, its length in the corner. */
export function VideoThumb({ duration }: { duration: string }) {
  return (
    <Box as="span" aria-hidden position="relative" width={112} radius="md" fill="inverse" fixed xstyle={styles.frame}>
      <YoutubeMark size={22} />
      <Text as="span" size="xs" mono leading="inherit" paddingInline="xxs" radius="sm" fill="inverse" xstyle={styles.length}>
        {duration}
      </Text>
    </Box>
  );
}
