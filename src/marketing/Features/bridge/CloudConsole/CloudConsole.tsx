import type * as stylex from "@stylexjs/stylex";

import { cloudService } from "@/marketing/Features/bridge/CloudConsole/cloudService";
import { CloudSidebar } from "@/marketing/Features/bridge/CloudConsole/CloudSidebar";
import { ServiceLogs } from "@/marketing/Features/bridge/CloudConsole/ServiceLogs/ServiceLogs";
import { ServiceToolbar } from "@/marketing/Features/bridge/CloudConsole/ServiceToolbar/ServiceToolbar";
import { MockApp } from "@/ui/mock/MockApp";
import { MockWindow } from "@/ui/mock/MockWindow";

/**
 * The cloud the agent runs in, as its console shows it: the agent's service
 * running, and its logs growing a line at a time, up to bridge frame
 * `frame`, as the desktop app connects and the client tool call goes out to
 * it and comes back.
 */
export function CloudConsole({ frame, xstyle }: { frame: number; xstyle?: stylex.StyleXStyles }) {
  return (
    <MockWindow address={`cloud console — ${cloudService.name}`} xstyle={xstyle}>
      <MockApp sidebar={<CloudSidebar />}>
        <ServiceToolbar />
        <ServiceLogs frame={frame} />
      </MockApp>
    </MockWindow>
  );
}
