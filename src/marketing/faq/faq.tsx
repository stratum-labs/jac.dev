import * as stylex from "@stylexjs/stylex";

import { faqCopy } from "@/marketing/faq/faq-copy";
import { type Question, questions } from "@/marketing/faq/questions";
import { anchors } from "@/site/anchors";
import { Disclosure } from "@/ui/disclosure/disclosure";
import { Reveal } from "@/ui/motion/reveal";
import { Section } from "@/ui/primitives/section/section";
import { JsonLd } from "@/ui/seo/json-ld";
import { SectionHeading } from "@/ui/primitives/section/section-heading";
import { color } from "@/ui/tokens/color.stylex";
import { media } from "@/ui/tokens/media.stylex";
import { space } from "@/ui/tokens/space.stylex";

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

const styles = stylex.create({
  grid: {
    display: "grid",
    alignItems: "start",
    gap: space.xxl,
    gridTemplateColumns: { default: "minmax(0, 1fr)", [media.md]: "minmax(0, 4fr) minmax(0, 7fr)" },
  },
  list: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: color.line },
});
