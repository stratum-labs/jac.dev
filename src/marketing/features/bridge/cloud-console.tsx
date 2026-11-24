import type * as stylex from "@stylexjs/stylex";

import { cloudService } from "@/marketing/features/bridge/cloud-service";
import { CloudSidebar } from "@/marketing/features/bridge/cloud-sidebar";
import { ServiceLogs } from "@/marketing/features/bridge/service-logs";
import { ServiceToolbar } from "@/marketing/features/bridge/service-toolbar";
import { MockApp } from "@/ui/mock/mock-app";
import { MockWindow } from "@/ui/mock/mock-window";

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
