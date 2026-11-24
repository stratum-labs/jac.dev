import type * as stylex from "@stylexjs/stylex";

import { appProject } from "@/marketing/features/bridge/app-project";
import type { BridgeStatus, EditState } from "@/marketing/features/bridge/bridge-run";
import { EditedFile } from "@/marketing/features/bridge/edited-file";
import { EditorTabs } from "@/marketing/features/bridge/editor-tabs";
import { FileTree } from "@/marketing/features/bridge/file-tree";
import type { CodeToken } from "@/ui/code/tokenize";
import { MockApp } from "@/ui/mock/mock-app";
import { MockWindow } from "@/ui/mock/mock-window";

type EditorWindowProps = {
  client: BridgeStatus;
  edit: EditState;
  /** The file as it opens, highlighted. */
  lines: ReadonlyArray<ReadonlyArray<CodeToken>>;
  /** The line the client tool writes in place of the edited one, highlighted. */
  after: ReadonlyArray<CodeToken>;
  xstyle?: stylex.StyleXStyles;
};

/**
 * The connected desktop app as an editor: its project's files, the open
 * file's tab, and the file itself, where the client tool's edit shows as a
 * diff: typed by the agent's caret, then signed by it.
 */
export function EditorWindow({ client, edit, lines, after, xstyle }: EditorWindowProps) {
  return (
    <MockWindow address={`${appProject.name} — ${appProject.open}`} xstyle={xstyle}>
      <MockApp sidebar={<FileTree />}>
        <EditorTabs client={client} />
        <EditedFile edit={edit} lines={lines} after={after} />
      </MockApp>
    </MockWindow>
  );
}
