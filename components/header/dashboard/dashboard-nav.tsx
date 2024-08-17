import { getUsersOrganizations } from "@/actions/organization";
import Toolbar from "../permanent/toolbar";
import OrgSwitcher from "./org-switcher";
import { SidebarButton, SidebarNav } from "./sidebar";

export default async function DashboardNav() {
  const orgs = await getUsersOrganizations()
  return (
    <header>
      <nav className="z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end w-full">
              <SidebarButton />
              <OrgSwitcher className="ml-4" items={orgs} />
              <Toolbar />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
