import { CallsTableHead } from "@/marketing/features/hosted-tools/calls-table-head";
import { ConsoleSidebar } from "@/marketing/features/hosted-tools/console-sidebar";
import { ConsoleToolbar } from "@/marketing/features/hosted-tools/console-toolbar";
import { ToolCallsTable } from "@/marketing/features/hosted-tools/tool-calls-table";
import { toolCallsLog } from "@/marketing/features/hosted-tools/tool-calls-log";
import { toolCallsPage } from "@/marketing/features/hosted-tools/tool-calls-page";
import { ToolResult } from "@/marketing/features/hosted-tools/tool-result";
import { sdk } from "@/sdk/sdk";
import { MockApp } from "@/ui/mock/mock-app";
import { MockWindow } from "@/ui/mock/mock-window";

/**
 * Hosted tools as JAC's console shows them: every call a run made, billed to
 * one key, with what it cost; a pointer opens a call to see what it handed
 * back, as an app would show it.
 */
export function ToolCallsConsole() {
  return (
    <MockWindow address={`${sdk.name} console — ${toolCallsPage.title}`}>
      <MockApp sidebar={<ConsoleSidebar />}>
        <ConsoleToolbar />
        <CallsTableHead />
        <ToolCallsTable
          results={Object.fromEntries(toolCallsLog.map(({ tool }) => [tool, <ToolResult key={tool} tool={tool} />]))}
        />
      </MockApp>
    </MockWindow>
  );
}
