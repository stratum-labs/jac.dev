import { CallsTableHead } from "@/marketing/Features/hostedTools/ToolCallsTable/CallsTableHead";
import { ConsoleSidebar } from "@/marketing/Features/hostedTools/ConsoleSidebar";
import { ConsoleToolbar } from "@/marketing/Features/hostedTools/ConsoleToolbar";
import { ToolCallsTable } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallsTable";
import { toolCallsLog } from "@/marketing/Features/hostedTools/toolCallsLog";
import { toolCallsPage } from "@/marketing/Features/hostedTools/toolCallsPage";
import { ToolResult } from "@/marketing/Features/hostedTools/ToolResult/ToolResult";
import { product } from "@/site/product";
import { MockApp } from "@/ui/mock/MockApp";
import { MockWindow } from "@/ui/mock/MockWindow";

/**
 * Hosted tools as JAC's console shows them: every call a run made, billed to
 * one key, with what it cost; a pointer opens a call to see what it handed
 * back, as an app would show it.
 */
export function ToolCallsConsole() {
  return (
    <MockWindow address={`${product.name} console — ${toolCallsPage.title}`}>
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
