import * as stylex from "@stylexjs/stylex";
import { CreditCard, KeyRound, LayoutGrid, Play, Wrench } from "lucide-react";

import { sdk } from "@/sdk/sdk";
import { MockSidebar } from "@/ui/mock/mock-sidebar";
import { fontSize, fontWeight } from "@/ui/tokens/typography.stylex";

const ICON = 14;
const pages = [
  { id: "overview", icon: <LayoutGrid size={ICON} />, label: "Overview" },
  { id: "runs", icon: <Play size={ICON} />, label: "Runs" },
  { id: "tools", icon: <Wrench size={ICON} />, label: "Tool calls" },
  { id: "keys", icon: <KeyRound size={ICON} />, label: "API keys" },
  { id: "billing", icon: <CreditCard size={ICON} />, label: "Billing" },
];

/** The JAC console's sidebar, on its tool calls page. */
export function ConsoleSidebar() {
  return (
    <MockSidebar brand={<span {...stylex.props(styles.brand)}>{sdk.name}</span>} items={pages} active="tools" />
  );
}

const styles = stylex.create({
  brand: { fontWeight: fontWeight.bold, fontSize: fontSize.sm },
});
