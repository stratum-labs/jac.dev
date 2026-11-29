import { CodeGroup } from "@/docs/CodeGroup/CodeGroup";
import { OverviewHeroCopy } from "@/docs/DocsOverview/OverviewHero/OverviewHeroCopy";
import { overviewCopy } from "@/docs/DocsOverview/overviewCopy";
import { RisingCodePanel } from "@/docs/DocsOverview/RisingCodePanel/RisingCodePanel";
import type { SdkLanguage } from "@/docs/markdown/parseDocsMarkdown";
import { firstRequest } from "@/docs/samples/firstRequest";
import { sdkSamples } from "@/docs/samples/sdkSamples";
import { quickstartSteps } from "@/marketing/Quickstart/QuickstartCodeColumn/StepCard/quickstartSteps";
import { TabPanel } from "@/ui/Tabs/TabPanel";
import { Tabs } from "@/ui/Tabs/Tabs";

type Topic = (typeof overviewCopy.hero.topics)[number];

/**
 * The overview's hero: the title, a line on where to start, the two ways in
 * and a tab per topic in the order you'd build (an agent, its events, its
 * tools), beside that topic's code rising out of the panel.
 */
export function OverviewHero() {
  const { topics } = overviewCopy.hero;
  return (
    <Tabs defaultValue={topics[0].id}>
      <RisingCodePanel
        copy={<OverviewHeroCopy />}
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

/** Agents show the first request, with no tools; events and tools show their quickstart steps. */
function topicCode(id: Topic["id"]): Readonly<Record<SdkLanguage, string>> {
  if (id === "agents") return firstRequest;
  const step = quickstartSteps.find((candidate) => candidate.id === topicSteps[id]);
  if (!step) throw new Error(`No quickstart step shows "${id}".`);
  return step.code;
}
