import { featureAgents } from "@/marketing/Features/agents/featureAgents";
import { AgentCaret } from "@/marketing/Features/bridge/EditorWindow/EditedFile/AgentCaret";
import type { EditState } from "@/marketing/Features/bridge/bridgeRun";
import { DiffLine } from "@/marketing/Features/bridge/EditorWindow/EditedFile/DiffLine";
import { EditSignature } from "@/marketing/Features/bridge/EditorWindow/EditedFile/EditSignature";
import type { CodeToken } from "@/ui/code/highlight/tokenize";

type EditedLineProps = {
  number: number;
  edit: EditState;
  before: ReadonlyArray<CodeToken>;
  after: ReadonlyArray<CodeToken>;
};

/**
 * The line the client tool replaces, as the edit goes: the old line, then
 * the old struck out over the new one being typed at the agent's caret, then
 * the new one, signed.
 */
export function EditedLine({ number, edit, before, after }: EditedLineProps) {
  if (edit === "before") return <DiffLine number={number} tokens={before} />;
  const replacing = edit === "replacing";
  return (
    <div>
      {replacing && <DiffLine number={number} change="removed" tokens={before} />}
      <DiffLine
        number={number}
        change="added"
        tokens={after}
        caret={replacing && <AgentCaret agent={featureAgents.coding} />}
        end={edit === "after" && <EditSignature />}
      />
    </div>
  );
}
