import { Activity, Cloud, KeyRound, ScrollText, Server } from "lucide-react";

import { MockSidebar } from "@/ui/mock/mock-sidebar";

const ICON = 14;
const pages = [
  { id: "services", icon: <Server size={ICON} />, label: "Services" },
  { id: "logs", icon: <ScrollText size={ICON} />, label: "Logs" },
  { id: "metrics", icon: <Activity size={ICON} />, label: "Metrics" },
  { id: "secrets", icon: <KeyRound size={ICON} />, label: "Secrets" },
];

/** The cloud console's sidebar, on its services page. */
export function CloudSidebar() {
  return <MockSidebar brand={<Cloud size={16} />} items={pages} active="services" />;
}
