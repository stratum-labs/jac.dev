import type { ReactNode } from "react";

import { installCommands } from "@/marketing/Quickstart/QuickstartCodeColumn/InstallCard/installCommands";
import { LanguageCells } from "@/marketing/Quickstart/QuickstartCodeColumn/LanguageCells";
import { languages } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { Tabs } from "@/ui/Tabs/Tabs";
import { WhenTab } from "@/ui/Tabs/WhenTab";

/**
 * The install command, one per language. In the quick start's deck its
 * language follows the deck's. `title`, if given, labels it, as a step in a
 * walkthrough.
 */
export function InstallCard({ title }: { title?: ReactNode }) {
  return (
    <Tabs defaultValue={languages[0].id}>
      <CodeCard
        tabs={<LanguageCells />}
        title={title}
        actions={languages.map((language) => (
          <WhenTab key={language.id} value={language.id}>
            <CopyButton text={installCommands[language.id]} label="Copy install command" />
          </WhenTab>
        ))}
      >
        {languages.map((language) => (
          <TabPanel key={language.id} value={language.id}>
            <CodeBlock code={installCommands[language.id]} lang="bash" />
          </TabPanel>
        ))}
      </CodeCard>
    </Tabs>
  );
}
