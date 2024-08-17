import DashboardNav from "@/components/header/dashboard/dashboard-nav";
import { SidebarNav } from "@/components/header/dashboard/sidebar";

export default function DashboardLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col w-full">
      <DashboardNav />
      <div className="flex w-full h-full">
        <SidebarNav />
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
