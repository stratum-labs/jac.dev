import { CodeGroupTabs } from "@/docs/CodeGroup/CodeGroupTabs";
import type { CodeSample } from "@/docs/markdown/parseDocsMarkdown";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { LanguageMark } from "@/ui/code/LanguageMark";
import { Text } from "@/ui/primitives/Text/Text";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { WhenTab } from "@/ui/Tabs/WhenTab";

/**
 * Code samples in one card, highlighted on the server: one sample under its
 * label; several with a tab each, the first open, the copy button copying the
 * one shown. Samples for an SDK language follow the reader's pick across the page.
 */
export function CodeGroup({ samples }: { samples: ReadonlyArray<CodeSample> }) {
  const [only] = samples;
  if (samples.length === 1)
    return (
      <CodeCard title={<Text as="span" size="sm" tone="muted">{only.label}</Text>} actions={<CopyButton text={only.code} />}>
        <CodeBlock code={only.code} lang={only.lang} />
      </CodeCard>
    );
  return (
    <CodeGroupTabs options={samples.map((sample, index) => ({ value: String(index), label: sample.label, sdkLanguage: sample.sdkLanguage }))}>
      <CodeCard
        tabs={
          <TabList label="Language" tone="cells">
            {samples.map((sample, index) => (
              <Tab key={index} value={String(index)} tone="cells">
                <LanguageMark lang={sample.sdkLanguage ?? sample.lang} />
                {sample.label}
              </Tab>
            ))}
          </TabList>
        }
        actions={samples.map((sample, index) => (
          <WhenTab key={index} value={String(index)}>
            <CopyButton text={sample.code} />
          </WhenTab>
        ))}
      >
        {samples.map((sample, index) => (
          <TabPanel key={index} value={String(index)}>
            <CodeBlock code={sample.code} lang={sample.lang} />
          </TabPanel>
        ))}
      </CodeCard>
    </CodeGroupTabs>
  );
}
