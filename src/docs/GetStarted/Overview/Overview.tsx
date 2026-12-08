import { Explore } from "@/docs/GetStarted/Overview/Explore/Explore";
import { Hero } from "@/docs/GetStarted/Overview/Hero/Hero";
import { HostedTools } from "@/docs/GetStarted/Overview/HostedTools/HostedTools";
import { Docs } from "@/docs/Docs";
import { Stack } from "@/ui/primitives/Stack/Stack";

/** The docs' home: a hero that tabs through an agent, its events and its tools in code, the hosted tools, and every page by group. Wide, with no headings column. */
export function Overview() {
  return (
    <Docs active="overview">
      <Stack gap="xl">
        <Hero />
        <HostedTools />
        <Explore />
      </Stack>
    </Docs>
  );
}
