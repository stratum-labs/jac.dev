import { Highlighted } from "@/docs/DocsSearch/Highlighted";
import type { SearchRun } from "@/docs/DocsSearch/searchSections";
import { Text } from "@/ui/primitives/Text/Text";

type PreviewRunsProps = {
  runs: ReadonlyArray<SearchRun>;
  terms: ReadonlyArray<string>;
};

/** A block's words in the preview: code spans in the mono face on a chip, the rest as text, matches marked in both. */
export function PreviewRuns({ runs, terms }: PreviewRunsProps) {
  return runs.map((run, index) =>
    run.code ? (
      <Text as="code" key={index} mono fill="raised" radius="sm" paddingInline="xxs">
        <Highlighted text={run.text} terms={terms} />
      </Text>
    ) : (
      <Highlighted key={index} text={run.text} terms={terms} />
    ),
  );
}
