"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Headphones,
    ClipboardList,
    CreditCard,
    UserRound,
    History,
    Settings,
    ChevronLeft,
    ChevronRight,
    LogOut,
    Shield,
    BookOpenCheck
} from "lucide-react";
import { motion } from "framer-motion";
import { decodeJwt } from "jose";
import { cn } from "@/lib/utils";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useLogout } from "@/lib/hooks/use-logout";

const fullAdminRoles = new Set(["ADMIN", "SUPER_ADMIN"]);
const limitedAdminRoles = new Set(["EMPLOYEE", "MANAGER"]);
const limitedAdminMenuLinks = new Set([
    "/admin-dashboard/users",
    "/admin-dashboard/orders",
    "/admin-dashboard/payment",
]);

const normalizeRole = (role?: string) => role?.trim().toUpperCase();
const noopSubscribe = () => () => {};

const getRoleFromStoredToken = () => {
    if (typeof window === "undefined") {
        return undefined;
    }

    const token = localStorage.getItem("accessToken");

    if (!token) {
        return undefined;
    }

    try {
        const decoded = decodeJwt(token) as {
            role?: string;
            userRole?: string;
            user?: { role?: string; userRole?: string };
            data?: { role?: string; userRole?: string };
        };

        const role =
            decoded.role ??
            decoded.userRole ??
            decoded.user?.role ??
            decoded.user?.userRole ??
            decoded.data?.role ??
            decoded.data?.userRole;

        return normalizeRole(role);
    } catch {
        return undefined;
    }
};

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/admin-dashboard" },
    { icon: Users, label: "Users", href: "/admin-dashboard/users" },
    { icon: Headphones, label: "Support", href: "/admin-dashboard/support" },
    // { icon: ShoppingBag, label: "Marketplace", href: "/admin-dashboard/marketplace" },
    { icon: BookOpenCheck, label: "Blog", href: "/admin-dashboard/blog" },
    { icon: ClipboardList, label: "Orders", href: "/admin-dashboard/orders" },
    { icon: CreditCard, label: "Payments", href: "/admin-dashboard/payment" },
    { icon: UserRound, label: "Employees", href: "/admin-dashboard/employees" },
    { icon: History, label: "Activity Log", href: "/admin-dashboard/activity-log" },
    { icon: Settings, label: "Settings", href: "/admin-dashboard/settings" },
];

export function SidebarContent({ isCollapsed, isMobile = false }: {
    isCollapsed: boolean,
    isMobile?: boolean
}) {
    const pathname = usePathname();
    const { data: userData, isLoading, isFetching } = useGetMeQuery(undefined);
    const logout = useLogout();
    const roleFromToken = useSyncExternalStore(
        noopSubscribe,
        getRoleFromStoredToken,
        () => undefined,
    );

    const user = userData?.data;
    const role = normalizeRole(user?.role) ?? roleFromToken;
    const visibleMenuItems = role && fullAdminRoles.has(role)
        ? menuItems
        : role && limitedAdminRoles.has(role)
        ? menuItems.filter((item) => limitedAdminMenuLinks.has(item.href))
        : menuItems.filter((item) => limitedAdminMenuLinks.has(item.href));
    const isUserInfoLoading = isLoading || isFetching;
    const userDisplayName = user?.name ?? (isUserInfoLoading ? "Loading..." : "");
    const userDisplayEmail = user?.email ?? "";
    const userInitials = user?.name
        ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
        : isUserInfoLoading
        ? "..."
        : "--";

    return (
        // 🎨 SIDEBAR BG COLOR — change `bg-sidebar` below OR update --sidebar in .dashboard in globals.css
        <div className={cn("flex flex-col h-full bg-sidebar", isMobile && "w-full")}>
            {/* Logo Section */}
            <div className="h-20 flex items-center px-6 overflow-hidden">
               <Link href={"/"}>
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
                            <span className="font-bold text-sidebar-foreground text-[16px] tracking-tight whitespace-nowrap font-sans">ReputationalAI</span>
                            <span className="text-[10px] text-muted-foreground font-medium whitespace-nowrap tracking-wide uppercase">Enterprise CRM</span>
                        </motion.div>
                    )}
                </div>
               </Link>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto no-scrollbar scroll-smooth">
                {visibleMenuItems.map((item) => {
                    const isActive = item.href === "/admin-dashboard"
                        ? pathname === "/admin-dashboard"
                        : pathname === item.href || pathname.startsWith(item.href + "/");
                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={cn(
                                "group relative w-full flex items-center h-11 px-3 rounded-xl transition-all duration-200 outline-none",
                                isActive
                                    ? "bg-sidebar-primary/20 text-white"
                                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                        >
                            {/* Active Indicator Bar */}
                            {isActive && (
                                <motion.div
                                    layoutId={isMobile ? "mobile-sidebar-active-indicator" : "sidebar-active-indicator"}
                                    className="absolute left-0 w-1 h-5 bg-sidebar-primary rounded-r-full shadow-[0_0_10px_rgba(49,158,246,0.5)]"
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}

                            <div className={cn(
                                "flex items-center transition-all duration-300",
                                (isCollapsed && !isMobile) ? "mx-auto" : "w-full gap-3"
                            )}>
                                <item.icon className={cn(
                                    "h-4.5 w-4.5 shrink-0 transition-colors",
                                    isActive ? "text-sidebar-primary" : "group-hover:text-sidebar-foreground"
                                )} />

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
                <div className={cn(
                    "flex items-center gap-3 p-2.5 rounded-2xl transition-all duration-300",
                    (isCollapsed && !isMobile)
                        ? "justify-center bg-transparent border-none"
                        : "px-3 bg-sidebar-accent/10 border border-sidebar-border"
                )}>
                    <div className="w-10 h-10 rounded-full bg-sidebar-primary/10 flex items-center justify-center border border-sidebar-primary/20 shrink-0 overflow-hidden">
                        {user?.profilePicture ? (
                            <img src={user.profilePicture} alt={user.name || "User"} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-sidebar-primary font-bold text-xs">{userInitials}</span>
                        )}
                    </div>
                    {(!isCollapsed || isMobile) && (
                        <div className="flex-1 min-w-0">
                            <p className="text-[13px] font-semibold text-sidebar-foreground truncate">{userDisplayName}</p>
                            <p className="text-[10px] text-muted-foreground font-medium truncate">{userDisplayEmail}</p>
                        </div>
                    )}
                    {(!isCollapsed || isMobile) && (
                        <button
                            onClick={logout}
                            className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all duration-300"
                        >
                            <LogOut className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export function AdminDashboardSidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <motion.aside
            initial={false}
            animate={{ width: isCollapsed ? 80 : 280 }}
            className="relative hidden lg:flex flex-col h-screen bg-sidebar border-r border-sidebar-border shadow-2xl z-50 transition-[width] duration-300 ease-in-out"
        >
            <SidebarContent
                isCollapsed={isCollapsed}
            />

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
