import type { Question } from "@/marketing/faq/questions";

/** The questions as a schema.org FAQPage, so search engines can show them as rich results. */
export function faqPageSchema(questions: ReadonlyArray<Question>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
