import { styles } from "@/marketing/Features/hostedTools/ToolCallsTable/CallsTableHead.styles";
import { MockTableHead } from "@/ui/mock/MockTableHead";
import { Box } from "@/ui/primitives/Box/Box";
import { Text } from "@/ui/primitives/Text/Text";

/** The labels over the tool calls table: who called it and how long it took only once there's room for them. */
export function CallsTableHead() {
  return (
    <MockTableHead xstyle={styles.head}>
      <Box as="span" width={104} fixed>
        Tool
      </Box>
      <Box as="span" xstyle={styles.input}>
        Input
      </Box>
      <Box as="span" width={18} xstyle={styles.wide}>
        Agent
      </Box>
      <Text as="span" align="end" width={44} xstyle={styles.wide}>
        Time
      </Text>
      <Text as="span" align="end" width={48}>
        Cost
      </Text>
    </MockTableHead>
  );
}
