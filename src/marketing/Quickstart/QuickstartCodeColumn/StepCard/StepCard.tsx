import { LanguageCells } from "@/marketing/Quickstart/QuickstartCodeColumn/LanguageCells";
import { sdkLanguages } from "@/site/sdkLanguages";
import type { QuickstartStep } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { StepTitle } from "@/marketing/Quickstart/QuickstartCodeColumn/StepTitle";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { Tabs } from "@/ui/Tabs/Tabs";
import { WhenTab } from "@/ui/Tabs/WhenTab";

/**
 * One quick-start step. Every language's code is highlighted on the server;
 * the shared language tabs decide which one shows.
 */
export function StepCard({ step, number }: { step: QuickstartStep; number: number }) {
  return (
    <Tabs defaultValue={sdkLanguages[0].id}>
      <CodeCard
        tabs={<LanguageCells />}
        title={<StepTitle step={number}>{step.title}</StepTitle>}
        actions={sdkLanguages.map((language) => (
          <WhenTab key={language.id} value={language.id}>
            <CopyButton text={step.code[language.id]} />
          </WhenTab>
        ))}
      >
        {sdkLanguages.map((language) => (
          <TabPanel key={language.id} value={language.id}>
            <CodeBlock code={step.code[language.id]} lang={language.lang} />
          </TabPanel>
        ))}
      </CodeCard>
    </Tabs>
  );
}
