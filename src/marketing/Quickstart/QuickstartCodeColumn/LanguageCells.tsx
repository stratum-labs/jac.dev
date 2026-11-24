import "server-only";

import * as stylex from "@stylexjs/stylex";
import { siPython, siTypescript } from "simple-icons";

import { styles } from "@/marketing/Quickstart/QuickstartCodeColumn/LanguageCells.styles";
import { type Language, languages } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { Tab } from "@/ui/Tabs/Tab";
import { TabList } from "@/ui/Tabs/TabList";

const marks: Record<Language, string> = { python: siPython.path, typescript: siTypescript.path };

/**
 * Icon cells across the top of a code card. Every card renders its own row;
 * all rows drive the same language, and only the `primary` row owns tab ids.
 */
export function LanguageCells({ primary = false }: { primary?: boolean }) {
  return (
    <TabList label="Language" tone="cells">
      {languages.map((language) => (
        <Tab key={language.id} value={language.id} tone="cells" primary={primary} label={language.label}>
          <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden>
            <path d={marks[language.id]} fill="currentColor" />
          </svg>
          <span {...stylex.props(styles.label)}>{language.label}</span>
        </Tab>
      ))}
    </TabList>
  );
}
