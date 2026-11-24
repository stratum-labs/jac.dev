import { AdminSidebar } from "@/marketing/features/usage/admin-sidebar";
import { UsageBoard } from "@/marketing/features/usage/usage-board";
import { usagePage } from "@/marketing/features/usage/usage-page";
import { MockApp } from "@/ui/mock/mock-app";
import { MockWindow } from "@/ui/mock/mock-window";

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
