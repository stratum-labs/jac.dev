import * as stylex from "@stylexjs/stylex";
import { CalendarDays, Download } from "lucide-react";

import { usagePage } from "@/marketing/features/usage/usage-page";
import { Spinner } from "@/ui/icons/spinner";
import { MockChip } from "@/ui/mock/mock-chip";
import { MockToolbar } from "@/ui/mock/mock-toolbar";
import { Text } from "@/ui/primitives/text/text";

/** The usage page's bar: its title and range, and on the right a run going, or, once it has `landed`, the export. */
export function UsageToolbar({ landed }: { landed: boolean }) {
  return (
    <MockToolbar>
      <Text as="span" size="sm" weight="medium">
        {usagePage.title}
      </Text>
      <MockChip icon={<CalendarDays size={12} aria-hidden />}>{usagePage.range}</MockChip>
      {landed ? (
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

const styles = stylex.create({
  end: { marginInlineStart: "auto" },
});
