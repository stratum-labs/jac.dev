import { footerCopy } from "@/site/Footer/footerCopy";
import { SystemStatus } from "@/site/Footer/FooterLegal/SystemStatus";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The footer's last line, ruled off: the copyright, and the service's status. */
export function FooterLegal() {
  return (
    <Stack direction="row" wrap align="center" justify="between" gap="md" marginTop="xxxl" paddingTop="lg" ruled="top">
      <Text size="xs" tone="subtle">
        {footerCopy.copyright}
      </Text>
      <SystemStatus />
    </Stack>
  );
}
