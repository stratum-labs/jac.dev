import * as stylex from "@stylexjs/stylex";

import type { EditState } from "@/marketing/features/bridge/bridge-run";
import { DiffLine } from "@/marketing/features/bridge/diff-line";
import { EditedLine } from "@/marketing/features/bridge/edited-line";
import { editorFile } from "@/marketing/features/bridge/editor-file";
import type { CodeToken } from "@/ui/code/tokenize";
import { space } from "@/ui/tokens/space.stylex";
import { fontFamily, fontSize } from "@/ui/tokens/typography.stylex";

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
    <div {...stylex.props(styles.root)}>
      {lines.map((tokens, index) =>
        index === EDITED ? (
          <EditedLine key={index} number={index + 1} edit={edit} before={tokens} after={after} />
        ) : (
          <DiffLine key={index} number={index + 1} tokens={tokens} />
        ),
      )}
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    paddingBlock: space.xs,
    fontFamily: fontFamily.mono,
    fontSize: fontSize.xs,
  },
});
