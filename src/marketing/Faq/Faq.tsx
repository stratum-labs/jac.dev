import { styles } from "@/marketing/Faq/Faq.styles";
import { faqCopy } from "@/marketing/Faq/faqCopy";
import { type Question, questions } from "@/marketing/Faq/questions";
import { anchors } from "@/marketing/anchors";
import { Disclosure } from "@/ui/Disclosure/Disclosure";
import { Reveal } from "@/ui/motion/Reveal";
import { Section } from "@/ui/primitives/Section/Section";
import { SectionHeading } from "@/ui/primitives/Section/SectionHeading";
import { JsonLd } from "@/ui/seo/JsonLd";

/** Title left, expandable questions right, and the questions as structured data for search. */
export function Faq() {
  return (
    <Section id={anchors.faq} innerStyle={styles.grid}>
      <JsonLd data={faqPageSchema(questions)} />
      <SectionHeading title={faqCopy.title} />
      <Reveal xstyle={styles.list}>
        {questions.map((item, index) => (
          <Disclosure key={item.question} summary={item.question} defaultOpen={index === 0}>
            {item.answer}
          </Disclosure>
        ))}
      </Reveal>
    </Section>
  );
}

/** The questions as a schema.org FAQPage, so search engines can show them as rich results. */
function faqPageSchema(questions: ReadonlyArray<Question>) {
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
