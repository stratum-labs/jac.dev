import { CalendarDays, Download } from "lucide-react";

import { styles } from "@/marketing/Features/usage/UsageBoard/UsageToolbar/UsageToolbar.styles";
import { usagePage } from "@/marketing/Features/usage/usagePage";
import { Spinner } from "@/ui/icons/Spinner";
import { MockChip } from "@/ui/mock/MockChip";
import { MockToolbar } from "@/ui/mock/MockToolbar";
import { Text } from "@/ui/primitives/Text/Text";

/** The usage page's bar: its title and range, and on the right a run going, or, once it's `done`, the export. */
export function UsageToolbar({ done }: { done: boolean }) {
  return (
    <MockToolbar>
      <Text as="span" size="sm" weight="medium">
        {usagePage.title}
      </Text>
      <MockChip icon={<CalendarDays size={12} aria-hidden />}>{usagePage.range}</MockChip>
      {done ? (
        <MockChip icon={<Download size={12} aria-hidden />} xstyle={styles.end}>
          Export
        </MockChip>
      ) : (
        <MockChip tone="accent" icon={<Spinner />} xstyle={styles.end}>
          1 run going
        </MockChip>
      )}
    </MockToolbar>
  );
}
