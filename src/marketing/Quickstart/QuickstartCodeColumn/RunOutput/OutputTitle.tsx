import { StatusMark } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/StatusMark";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

/** The output card's title: whether the run is still going or done, and "Output". */
export function OutputTitle({ finished }: { finished: boolean }) {
  return (
    <Stack as="span" inline direction="row" align="center" gap="xs">
      <StatusMark status={finished ? "done" : "running"} />
      <Text as="span" size="sm" weight="medium" tone="ink">
        Output
      </Text>
    </Stack>
  );
}
