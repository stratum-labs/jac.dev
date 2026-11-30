import { MockTableHead } from "@/ui/mock/MockTableHead";
import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";
import { styles } from "@/marketing/Features/usage/UsageBoard/RunsTableHead/RunsTableHead.styles";

/** The labels over the usage page's table of runs, ruled off from the chart above. */
export function RunsTableHead() {
  return (
    <MockTableHead xstyle={styles.head}>
      <Box as="span" width={64} fixed>
        Run
      </Box>
      <Box as="span" xstyle={styles.customer}>
        Agent · customer
      </Box>
      <span>Tokens</span>
      <Text as="span" align="end" width={56}>
        Cost
      </Text>
    </MockTableHead>
  );
}
