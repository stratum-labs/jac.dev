import { AgentTrace } from "@/marketing/Features/events/ChatThread/AgentTrace/AgentTrace";
import { styles } from "@/marketing/Features/events/ChatThread/ChatThread.styles";
import { QuestionBubble } from "@/marketing/Features/events/ChatThread/QuestionBubble";
import { StreamedAnswer } from "@/marketing/Features/events/ChatThread/StreamedAnswer";
import type { TraceStep } from "@/marketing/Features/events/chatRun";
import { researchChat } from "@/marketing/Features/events/researchChat";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Text } from "@/ui/primitives/Text/Text";

type ChatThreadProps = {
  steps: ReadonlyArray<TraceStep>;
  /** How many lines of the answer have streamed in. */
  replyLines: number;
  /** The step whose event is open, if one is. */
  inspecting?: string;
};

/** The conversation: when it was asked, the question, then the agent's turn: its steps and its answer so far. */
export function ChatThread({ steps, replyLines, inspecting }: ChatThreadProps) {
  return (
    <Stack gap="md" padding="md" minHeight={300}>
      <Text size="xs" tone="subtle" xstyle={styles.sentAt}>
        {researchChat.sentAt}
      </Text>
      <QuestionBubble>{researchChat.question}</QuestionBubble>
      <Stack gap="sm" grow>
        <AgentTrace steps={steps} inspecting={inspecting} />
        <StreamedAnswer lines={researchChat.answer} shown={replyLines} />
      </Stack>
    </Stack>
  );
}
