import { CodeLanguageProvider } from "@/docs/md/primitives/CodeGroup/codeLanguage/CodeLanguageProvider";
import { CmdK } from "@/docs/CmdK/CmdK";
import { AccountButtons } from "@/site/Header/AccountButtons";
import { Header } from "@/site/Header/Header";
import { JackMark } from "@/site/Logo/mark/JackMark";
import { PagesMenu } from "@/docs/PagesMenu/PagesMenu";

/** Chrome for the docs: the site's header, with the docs' search and, on a phone, their page list in it, over the docs' own three columns, no footer, and the reader's code language held across pages. */
export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header search={<CmdK brand={<JackMark height={18} />} />} menu={<PagesMenu account={<AccountButtons />} />} />
      <CodeLanguageProvider>{children}</CodeLanguageProvider>
    </>
  );
}
