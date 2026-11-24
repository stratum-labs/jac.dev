import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import { LanguageCells } from "@/marketing/quickstart/language-cells";
import { installCommands } from "@/marketing/quickstart/install-commands";
import { languages } from "@/marketing/quickstart/languages";
import { CodeBlock } from "@/ui/code/code-block";
import { CodeCard } from "@/ui/code/code-card";
import { CopyButton } from "@/ui/code/copy-button";
import { Tab } from "@/ui/tabs/tab";
import { TabList } from "@/ui/tabs/tab-list";
import { TabPanel } from "@/ui/tabs/tab-panel";
import { Tabs } from "@/ui/tabs/tabs";
import { WhenTab } from "@/ui/tabs/when-tab";
import { space } from "@/ui/tokens/space.stylex";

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
              <div {...stylex.props(styles.options)}>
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
              </div>
            </Tabs>
          </TabPanel>
        );
      })}
    </CodeCard>
  );
}

const styles = stylex.create({
  options: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.sm,
    paddingInline: space.lg,
    paddingBottom: space.lg,
  },
});
