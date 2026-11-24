import * as stylex from "@stylexjs/stylex";

import { InstallCard } from "@/marketing/quickstart/install-card";
import { RunOutput } from "@/marketing/quickstart/run-output";
import { languages } from "@/marketing/quickstart/languages";
import { quickstartSteps } from "@/marketing/quickstart/quickstart-steps";
import { StepCard } from "@/marketing/quickstart/step-card";
import { StepTitle } from "@/marketing/quickstart/step-title";
import { CardStack } from "@/ui/card-stack/card-stack";
import { Tabs } from "@/ui/tabs/tabs";

/** Install, each step, and the live output as one deck, sharing one language choice. */
export function QuickstartCardDeck({ xstyle }: { xstyle?: stylex.StyleXStyles }) {
  const cards = [
    { id: "install", label: "step 1, install", content: <InstallCard title={<StepTitle step={1}>Install</StepTitle>} /> },
    ...quickstartSteps.map((step, index) => ({
      id: step.id,
      label: `step ${index + 2}, ${step.title.toLowerCase()}`,
      content: <StepCard step={step} number={index + 2} />,
    })),
    { id: "output", label: "the run output", content: <RunOutput /> },
  ];

  return (
    <Tabs defaultValue={languages[0].id}>
      <CardStack cards={cards} peek={36} xstyle={xstyle} />
    </Tabs>
  );
}

