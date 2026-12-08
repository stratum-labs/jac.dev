import { styles } from "@/marketing/Features/events/ChatThread/InlineCodeText.styles";
import { Text } from "@/ui/primitives/Text/Text";

/** A line of a model's answer, its `backticked` code set in mono on a chip, as a chat app renders it. */
export function InlineCodeText({ children }: { children: string }) {
  return children.split("`").map((part, index) =>
    index % 2 ? (
      <Text key={index} as="code" size="xs" mono radius="sm" fill="surface" xstyle={styles.chip}>
        {part}
      </Text>
    ) : (
      part
    ),
  );
}
