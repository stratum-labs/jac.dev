import { LanguageCells } from "@/marketing/quickstart/language-cells";
import { languages } from "@/marketing/quickstart/languages";
import type { QuickstartStep } from "@/marketing/quickstart/quickstart-steps";
import { StepTitle } from "@/marketing/quickstart/step-title";
import { CodeBlock } from "@/ui/code/code-block";
import { CodeCard } from "@/ui/code/code-card";
import { CopyButton } from "@/ui/code/copy-button";
import { TabPanel } from "@/ui/tabs/tab-panel";
import { WhenTab } from "@/ui/tabs/when-tab";

/**
 * One quick-start step. Every language's code is highlighted on the server;
 * the shared language tabs decide which one shows.
 */
export function StepCard({ step, number }: { step: QuickstartStep; number: number }) {
  return (
    <CodeCard
      tabs={<LanguageCells />}
      title={<StepTitle step={number}>{step.title}</StepTitle>}
      actions={languages.map((language) => (
        <WhenTab key={language.id} value={language.id}>
          <CopyButton text={step.code[language.id]} />
        </WhenTab>
      ))}
    >
      {languages.map((language) => (
        <TabPanel key={language.id} value={language.id}>
          <CodeBlock code={step.code[language.id]} lang={language.lang} />
        </TabPanel>
      ))}
    </CodeCard>
  );
}
