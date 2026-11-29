import * as stylex from "@stylexjs/stylex";

import { InstallCard } from "@/marketing/Quickstart/QuickstartCodeColumn/InstallCard/InstallCard";
import { RunOutput } from "@/marketing/Quickstart/QuickstartCodeColumn/RunOutput/RunOutput";
import { languages } from "@/marketing/Quickstart/QuickstartCodeColumn/languages";
import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { StepCard } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/StepCard";
import { StepTitle } from "@/marketing/Quickstart/QuickstartCodeColumn/StepTitle";
import { CardStack } from "@/ui/CardStack/CardStack";
import { TabsGroup } from "@/ui/Tabs/TabsGroup";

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
    <TabsGroup defaultValue={languages[0].id}>
      <CardStack cards={cards} peek={36} xstyle={xstyle} />
    </TabsGroup>
  );
}

