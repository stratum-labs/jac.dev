import { ArrowRight, FileText } from "lucide-react";

import { articleCopy } from "@/docs/md/primitives/MarkdownPage/Article/articleCopy";
import { docsHref } from "@/docs/catalog/docsHref";
import type { DocsSource } from "@/docs/catalog/docsCatalog";
import { routes } from "@/site/routes";
import { CopyButton } from "@/ui/code/CopyButton";
import { Button } from "@/ui/primitives/Button/Button";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { TextLink } from "@/ui/primitives/TextLink/TextLink";

/** What a reader can do from the page: copy it for an LLM, or open it as Markdown; then the page's own action, if it has one. */
export function PageActions({ source }: { source: DocsSource }) {
  return (
    <Stack gap="md" align="start">
      <Stack direction="row" align="center" gap="md" wrap>
        <CopyButton text={source.published} label={articleCopy.copyLabel}>
          {articleCopy.copyForLlm}
        </CopyButton>
        <TextLink href={`${docsHref(source.slug)}.md`} size="sm" gap="xs">
          <FileText size={14} aria-hidden />
          {articleCopy.viewMarkdown}
        </TextLink>
      </Stack>
      {source.action === "apiKey" && (
        <Button href={routes.signup} size="sm" trailing={<ArrowRight size={14} aria-hidden />}>
          {articleCopy.getApiKey}
        </Button>
      )}
    </Stack>
  );
}
