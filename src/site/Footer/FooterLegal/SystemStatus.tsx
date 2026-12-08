import { footerCopy } from "@/site/Footer/footerCopy";
import { StatusDot } from "@/ui/primitives/StatusDot/StatusDot";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The service's status, as the footer shows it: a sage dot and "All systems normal". */
export function SystemStatus() {
  return (
    <Stack as="span" inline direction="row" align="center" gap="xs">
      <StatusDot />
      <Text as="span" size="xs" tone="subtle">
        {footerCopy.status}
      </Text>
    </Stack>
  );
}
