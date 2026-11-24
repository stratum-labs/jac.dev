import { AdminSidebar } from "@/marketing/Features/usage/AdminSidebar";
import { UsageBoard } from "@/marketing/Features/usage/UsageBoard/UsageBoard";
import { usagePage } from "@/marketing/Features/usage/usagePage";
import { MockApp } from "@/ui/mock/MockApp";
import { MockWindow } from "@/ui/mock/MockWindow";

/** Your app's admin usage page: its sidebar, and the page itself, live. */
export function UsageAdminViz() {
  return (
    <MockWindow address={usagePage.address}>
      <MockApp sidebar={<AdminSidebar />}>
        <UsageBoard />
      </MockApp>
    </MockWindow>
  );
}
