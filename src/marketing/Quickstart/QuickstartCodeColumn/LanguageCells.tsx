import "server-only";

import * as stylex from "@stylexjs/stylex";

import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/LanguageCells.styles";
import { sdkLanguages } from "@/site/sdkLanguages";
import { LanguageMark } from "@/ui/code/LanguageMark";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";

/** Icon cells across the top of a code card. Every card renders its own row, and a <TabsGroup> around the cards makes them pick as one. */
export function LanguageCells() {
  return (
    <TabList label="Language" tone="cells">
      {sdkLanguages.map((language) => (
        <Tab key={language.id} value={language.id} tone="cells" label={language.label}>
          <LanguageMark lang={language.lang} />
          <span {...stylex.props(styles.label)}>{language.label}</span>
        </Tab>
      ))}
    </TabList>
  );
}
