import { CreditCard, KeyRound, LayoutGrid, Play, Wrench } from "lucide-react";

import { product } from "@/site/product";
import { MockSidebar } from "@/ui/mock/MockSidebar";
import { Text } from "@/ui/primitives/Text/Text";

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
    <MockSidebar
      brand={
        <Text as="span" size="sm" weight="bold" leading="inherit">
          {product.name}
        </Text>
      }
      items={pages}
      active="tools"
    />
  );
}
