import Toolbar from "../permanent/Toolbar";
import { SidebarButton, SidebarNav } from "../dashboard/sidebar";

export default async function ProfileNav() {
  return (
    <header className="fixed top-0 z-50 w-full bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
      <nav>
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center justify-start rtl:justify-end w-full">
              <SidebarButton />
              <Toolbar />
            </div>
          </div>
        </div>
      </nav>
      <SidebarNav />
    </header>
  );
}