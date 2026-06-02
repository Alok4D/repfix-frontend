"use client";

import { useLogout } from "@/lib/hooks/use-logout";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Scan,
  Settings,
  Star,
  Shield,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";

const menuItems = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: "/user-dashboard/dashboard-overview",
  },
  {
    icon: Scan,
    label: "Reputation Analyze",
    href: "/user-dashboard/reputation-analyze",
  },
  {
    icon: FileText,
    label: "All Reputation Reports",
    href: "/user-dashboard/reputation-reports",
  },
  { icon: ClipboardList, label: "Orders", href: "/user-dashboard/orders" },
  { icon: Wallet, label: "Wallet", href: "/user-dashboard/wallet" },
  { icon: Star, label: "Reviews", href: "/user-dashboard/reviews" },
  {
    icon: MessageSquare,
    label: "Help & Support",
    href: "/user-dashboard/help-support",
  },
  { icon: Settings, label: "Settings", href: "/user-dashboard/settings" },
];

export function UserSidebar({
  isCollapsed,
  isMobile = false,
}: {
  isCollapsed: boolean;
  isMobile?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useLogout();
  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;

  return (
    // 🎨 SIDEBAR BG COLOR — change `bg-sidebar` below OR update --sidebar in .dashboard in globals.css
    <div
      className={cn("flex flex-col h-full bg-sidebar", isMobile && "w-full")}
    >
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 overflow-hidden">
        <Link href="/">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sidebar-primary/10 flex items-center justify-center border border-sidebar-primary/20 shrink-0">
              <Shield className="h-5 w-5 text-sidebar-primary" />
            </div>
            {(!isCollapsed || isMobile) && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col"
              >
                <span className="font-bold text-sidebar-foreground text-[16px] tracking-tight whitespace-nowrap font-sans">
                  ReputationAI
                </span>
                <span className="text-[10px] text-muted-foreground font-medium whitespace-nowrap tracking-wide uppercase">
                  Enterprise ORM
                </span>
              </motion.div>
            )}
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto no-scrollbar scroll-smooth">
        {menuItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "group relative w-full flex items-center h-11 px-3 rounded-md transition-all duration-200 outline-none",
                isActive
                  ? "bg-sidebar-primary/20 text-white"
                  : "text-muted-foreground hover:text-white hover:bg-sidebar-accent/50",
              )}
            >
              {/* Active Indicator Bar */}
              {isActive && (
                <motion.div
                  layoutId={
                    isMobile
                      ? "mobile-sidebar-active-indicator"
                      : "sidebar-active-indicator"
                  }
                  className="absolute left-0 w-1 h-5 bg-sidebar-primary rounded-md shadow-[0_0_10px_rgba(49,158,246,0.5)]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}

              <div
                className={cn(
                  "flex items-center transition-all duration-300",
                  isCollapsed && !isMobile ? "mx-auto" : "w-full gap-3",
                )}
              >
                <item.icon
                  className={cn(
                    "h-4.5 w-4.5 shrink-0 transition-colors",
                    isActive
                      ? "text-sidebar-primary"
                      : "group-hover:text-sidebar-foreground",
                  )}
                />

                {(!isCollapsed || isMobile) && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[13px] font-medium whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-sidebar-border bg-sidebar-accent/5">
        {user ? (
          <button
            onClick={logout}
            className="w-full h-10 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-500 font-medium text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            {(!isCollapsed || isMobile) && <span>Logout</span>}
          </button>
        ) : (
          <button
            onClick={() => router.push("/login")}
            className="w-full h-10 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Shield className="h-4 w-4" />
            {(!isCollapsed || isMobile) && <span>Login to RepFix</span>}
          </button>
        )}
      </div>
    </div>
  );
}

export function UserDashboardSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="relative hidden lg:flex flex-col h-screen bg-sidebar border-sidebar-border shadow-2xl z-50 transition-[width] duration-300 ease-in-out border-r"
    >
      <UserSidebar isCollapsed={isCollapsed} />

      {/* Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3.5 top-24 w-7 h-7 rounded-full bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center border-4 border-sidebar shadow-[0_4px_10px_rgba(49,158,246,0.3)] hover:scale-110 transition-all z-60 group cursor-pointer"
      >
        {isCollapsed ? (
          <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5 group-hover:-translate-x-0.5 transition-transform" />
        )}
      </button>
    </motion.aside>
  );
}
