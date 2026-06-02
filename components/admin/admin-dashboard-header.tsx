"use client";

import { Bell, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SidebarContent } from "./admin-dashboard-sidebar";

import { NotificationSidebar } from "./NotificationSidebar";
import { useState } from "react";
import { useGetMyNotificationsQuery, useMarkAllAsReadMutation, useMarkAsReadMutation } from "@/lib/feature/notification/notificationApi";

const formatTime = (dateString: string) => {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString();
  } catch (e) {
    return dateString;
  }
};



export function AdminDashboardHeader() {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const { data: apiNotifications } = useGetMyNotificationsQuery(undefined, {
    pollingInterval: 5000,
  });
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();

  const notifs = apiNotifications?.map(n => ({
    id: n.id,
    title: n.title,
    description: n.message,
    time: formatTime(n.createdAt),
    unread: !n.isRead,
    type: (n.type.toLowerCase() === "error" || n.type.toLowerCase() === "warning" || n.type.toLowerCase() === "success") ? n.type.toLowerCase() as any : "info" as const
  })) || [];

  const unreadCount = notifs.filter(n => n.unread).length;

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };

  const handleOpenNotif = () => {
    setIsNotifOpen(true);
  };

  return (
    <>
      <header className="flex h-20 items-center justify-between lg:justify-end border-b border-sidebar-primary/20 bg-sidebar px-4 md:px-8 sticky top-0 z-40">
        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-xl border border-sidebar-border">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            {/* 🎨 MOBILE SIDEBAR BG COLOR — Change #111827 below to update the outer sheet background */}
            <SheetContent side="left" className="p-0 border-none w-[280px] bg-[#111827]">
              <SheetHeader className="sr-only">
                <SheetTitle>Admin Navigation</SheetTitle>
              </SheetHeader>
              {/* 🎨 MOBILE SIDEBAR INNER BG — SidebarContent uses bg-sidebar from .dashboard scope below */}
              <div className="dashboard h-full">
                <SidebarContent
                  isCollapsed={false}
                  isMobile={true}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleOpenNotif}
            className="relative group p-2 rounded-xl bg-sidebar-accent/10 hover:bg-sidebar-accent/20 transition-all border border-sidebar-border"
          >
            <Bell className="h-5 w-5 text-muted-foreground group-hover:text-sidebar-foreground transition-colors" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground border-2 border-sidebar">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <NotificationSidebar
        isOpen={isNotifOpen}
        onClose={() => {
          setIsNotifOpen(false);
        }}
        onMarkAllAsRead={handleMarkAllAsRead}
        onMarkAsRead={(id) => markAsRead(id)}
        notifications={notifs}
        unreadCount={unreadCount}
      />
    </>
  );
}
