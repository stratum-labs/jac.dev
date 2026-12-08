import { CodeGroup } from "@/docs/md/primitives/CodeGroup/CodeGroup";
import { HeroCopy } from "@/docs/GetStarted/Overview/Hero/HeroCopy";
import { overviewCopy } from "@/docs/GetStarted/Overview/overviewCopy";
import { RisingCodePanel } from "@/docs/GetStarted/Overview/Hero/RisingCodePanel/RisingCodePanel";
import type { CodeSample } from "@/docs/md/codeSample";
import { type SdkLanguage, sdkLanguages } from "@/site/sdkLanguages";
import { firstRequest } from "@/docs/GetStarted/Quickstart/firstRequest";
import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { Tabs } from "@/ui/Tabs/Tabs";

type Topic = (typeof overviewCopy.hero.topics)[number];

/** Agents show the first request, with no tools; events and tools show their quickstart steps. */
function topicCode(id: Topic["id"]): Readonly<Record<SdkLanguage, string>> {
  if (id === "agents") return firstRequest;
  const step = quickstartSteps.find((candidate) => candidate.id === topicSteps[id]);
  if (!step) throw new Error(`No quickstart step shows "${id}".`);
  return step.code;
}

/** Code written once per SDK language, as a code group's samples, in the order every code tab shows them, each following the reader's pick. */
function sdkSamples(code: Readonly<Record<SdkLanguage, string>>): CodeSample[] {
  return sdkLanguages.map((language) => ({ lang: language.lang, label: language.label, code: code[language.id], sdkLanguage: language.id }));
}

/**
 * The overview's hero: the title, a line on where to start, the two ways in
 * and a tab per topic in the order you'd build (an agent, its events, its
 * tools), beside that topic's code rising out of the panel.
 */
export function Hero() {
  const { topics } = overviewCopy.hero;
  return (
    <Tabs defaultValue={topics[0].id}>
      <RisingCodePanel
        copy={<HeroCopy />}
        code={topics.map((topic) => (
          <TabPanel key={topic.id} value={topic.id}>
            <CodeGroup samples={sdkSamples(topicCode(topic.id))} />
          </TabPanel>
        ))}
      />
    </Tabs>
  );
}

/** The quick start step each topic shows past the first: tools, the agent with its hosted tools; events, its run. */
const topicSteps = { events: "run", tools: "define" } as const;
