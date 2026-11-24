import type { ReactNode } from "react";
import * as stylex from "@stylexjs/stylex";

import type { Product } from "@/billing/pricing";
import { ToolCallLine } from "@/marketing/features/hosted-tools/tool-call-line";
import { ToolCallResult } from "@/marketing/features/hosted-tools/tool-call-result";
import type { ToolCall } from "@/marketing/features/hosted-tools/tool-calls-log";
import { color } from "@/ui/tokens/color.stylex";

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
    <div {...stylex.props(styles.root, open && styles.opened)}>
      <ToolCallLine call={call} product={product} done={done} open={open} />
      <ToolCallResult open={open}>{children}</ToolCallResult>
    </div>
  );
}

const styles = stylex.create({
  root: {
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: color.line,
  },
  opened: { backgroundColor: color.surface },
});
