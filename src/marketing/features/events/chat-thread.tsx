import * as stylex from "@stylexjs/stylex";

import { AgentTrace } from "@/marketing/features/events/agent-trace";
import type { TraceStep } from "@/marketing/features/events/chat-run";
import { QuestionBubble } from "@/marketing/features/events/question-bubble";
import { researchChat } from "@/marketing/features/events/research-chat";
import { StreamedAnswer } from "@/marketing/features/events/streamed-answer";
import { Text } from "@/ui/primitives/text/text";
import { space } from "@/ui/tokens/space.stylex";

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
    <div {...stylex.props(styles.root)}>
      <Text size="xs" tone="subtle" xstyle={styles.sentAt}>
        {researchChat.sentAt}
      </Text>
      <QuestionBubble>{researchChat.question}</QuestionBubble>
      <div {...stylex.props(styles.turn)}>
        <AgentTrace steps={steps} inspecting={inspecting} />
        <StreamedAnswer lines={researchChat.answer} shown={replyLines} />
      </div>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: space.md,
    padding: space.md,
    minHeight: 300,
  },
  sentAt: { alignSelf: "center", marginBottom: `calc(-1 * ${space.xs})` },
  turn: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    gap: space.sm,
  },
});
