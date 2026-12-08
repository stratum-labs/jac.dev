import { questions } from "@/marketing/Faq/questions";

/** The home page's FAQ as Markdown (`{{faq}}`): each question a heading, its answer under it. */
export function faqSnippet(): string {
  return questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n");
}
