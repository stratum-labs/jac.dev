import type { ReactNode } from "react";

import type { Product } from "@/billing/pricing";
import { ToolCallLine } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallLine";
import { ToolCallResult } from "@/marketing/Features/hostedTools/ToolCallsTable/ToolCallResult";
import type { ToolCall } from "@/marketing/Features/hostedTools/toolCallsLog";
import { Box } from "@/ui/primitives/Box/Box";

/** One hosted tool call in the console's table: its line, and, when `open`, what it handed back under it, on a wash. */
export function ToolCallRow({
  call,
  product,
  done,
  open,
  children,
}: {
  call: ToolCall;
  product: Product;
  done: boolean;
  open: boolean;
  children: ReactNode;
}) {
  return (
    <Box ruled="bottom" fill={open ? "surface" : undefined}>
      <ToolCallLine call={call} product={product} done={done} open={open} />
      <ToolCallResult open={open}>{children}</ToolCallResult>
    </Box>
  );
}
