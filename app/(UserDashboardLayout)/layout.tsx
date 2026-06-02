import { UserDashboardHeader } from "@/components/user/user-dashboard-header";
import { UserDashboardSidebar } from "@/components/user/user-dashboard-sidebar";
import type React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard flex h-screen bg-background overflow-hidden text-foreground">
      <UserDashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <UserDashboardHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-8 relative scroll-smooth no-scrollbar bg-background text-foreground">
          {/* Background Mesh Effect */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/3 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 w-full mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
