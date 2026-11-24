import { styles } from "@/marketing/Features/events/ChatThread/QuestionBubble.styles";
import { Text } from "@/ui/primitives/Text/Text";

/** The user's message, right-aligned like any chat app, in the page's inverse. */
export function QuestionBubble({ children }: { children: string }) {
  return (
    <Text size="sm" push="end" paddingBlock="sm" paddingInline="md" radius="xl" fill="inverse" xstyle={styles.bubble}>
      {children}
    </Text>
  );
}
