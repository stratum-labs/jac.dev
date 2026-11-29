import { styles } from "@/marketing/Features/bridge/EditorWindow/EditedFile/EditedFile.styles";
import { DiffLine } from "@/marketing/Features/bridge/EditorWindow/EditedFile/DiffLine";
import { EditedLine } from "@/marketing/Features/bridge/EditorWindow/EditedFile/EditedLine";
import { editorFile } from "@/marketing/Features/bridge/EditorWindow/editorFile";
import type { EditState } from "@/marketing/Features/bridge/bridgeRun";
import type { CodeToken } from "@/ui/code/highlight/tokenize";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The line the client tool replaces. */
const EDITED = editorFile.indexOf(null);

type EditedFileProps = {
  edit: EditState;
  /** The file as it opens, highlighted. */
  lines: ReadonlyArray<ReadonlyArray<CodeToken>>;
  /** The line the client tool writes in place of the edited one, highlighted. */
  after: ReadonlyArray<CodeToken>;
};

/** The open file, numbered, with the client tool's edit showing on its line as a diff. */
export function EditedFile({ edit, lines, after }: EditedFileProps) {
  return (
    <Stack gap="none" paddingBlock="xs" xstyle={styles.code}>
      {lines.map((tokens, index) =>
        index === EDITED ? (
          <EditedLine key={index} number={index + 1} edit={edit} before={tokens} after={after} />
        ) : (
          <DiffLine key={index} number={index + 1} tokens={tokens} />
        ),
      )}
    </Stack>
  );
}
