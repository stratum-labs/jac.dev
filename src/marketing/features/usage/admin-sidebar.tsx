import { Bot, Box, ChartColumn, House, Settings, Users } from "lucide-react";

import { MockSidebar } from "@/ui/mock/mock-sidebar";

const ICON = 14;
const pages = [
  { id: "home", icon: <House size={ICON} />, label: "Home" },
  { id: "customers", icon: <Users size={ICON} />, label: "Customers" },
  { id: "agents", icon: <Bot size={ICON} />, label: "Agents" },
  { id: "usage", icon: <ChartColumn size={ICON} />, label: "Usage" },
  { id: "settings", icon: <Settings size={ICON} />, label: "Settings" },
];

/** Your app's admin sidebar, on its usage page. */
export function AdminSidebar() {
  return <MockSidebar brand={<Box size={16} />} items={pages} active="usage" />;
}
