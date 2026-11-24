import type { ReactNode } from "react";

import { installCommands } from "@/marketing/Quickstart/QuickstartCodeColumn/InstallCard/installCommands";
import { LanguageCells } from "@/marketing/Quickstart/QuickstartCodeColumn/LanguageCells";
import { languages } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { CodeBlock } from "@/ui/code/CodeBlock";
import { CodeCard } from "@/ui/code/CodeCard";
import { CopyButton } from "@/ui/code/CopyButton";
import { Stack } from "@/ui/primitives/Stack/Stack";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { Tabs } from "@/ui/Tabs/Tabs";
import { WhenTab } from "@/ui/Tabs/WhenTab";

/**
 * The install command. Owns the primary language row. Inside each language, a
 * second set of tabs picks the package manager. `title`, if given, labels it,
 * as a step in a walkthrough.
 */
export function InstallCard({ title }: { title?: ReactNode }) {
  return (
    <CodeCard tabs={<LanguageCells primary />} title={title}>
      {languages.map((language) => {
        const options = installCommands[language.id];
        return (
          <TabPanel key={language.id} value={language.id}>
            <Tabs defaultValue={options[0].id}>
              {options.map((option) => (
                <TabPanel key={option.id} value={option.id}>
                  <CodeBlock code={option.code} lang="bash" />
                </TabPanel>
              ))}
              <Stack direction="row" align="center" justify="between" gap="sm" paddingInline="lg" paddingBottom="lg">
                <TabList label="Package manager">
                  {options.map((option) => (
                    <Tab key={option.id} value={option.id}>
                      {option.label}
                    </Tab>
                  ))}
                </TabList>
                {options.map((option) => (
                  <WhenTab key={option.id} value={option.id}>
                    <CopyButton text={option.code} label="Copy install command" />
                  </WhenTab>
                ))}
              </Stack>
            </Tabs>
          </TabPanel>
        );
      })}
    </CodeCard>
  );
}
