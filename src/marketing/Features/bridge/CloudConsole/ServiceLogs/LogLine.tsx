import { styles } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/LogLine.styles";
import type { CloudLog } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/cloudLogs";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** How each kind of log line's badge is filled. */
const levelFills = { conn: "neutral", call: "inverse", result: "accentSoft", done: "accent" } as const;

/** One line of the service's log: when, a badge for its kind, and what it says. */
export function LogLine({ log }: { log: CloudLog }) {
  return (
    <Stack as="span" direction="row" align="center" gap="xs" height={22} overflow="hidden" xstyle={styles.line}>
      <Text as="span" tone="subtle" fixed>
        {log.time}
      </Text>
      <Text as="span" weight="medium" align="center" width={52} radius="sm" fill={levelFills[log.level]} fixed xstyle={styles.level}>
        {log.level}
      </Text>
      <Text as="span" tone="ink" truncate>
        {log.message}
      </Text>
    </Stack>
  );
}
