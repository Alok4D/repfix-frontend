"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  Bell,
  CheckCheck,
  FileText,
  Menu,
  MessageSquare,
  Scan,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { UserSidebar } from "./user-dashboard-sidebar";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useGetMyNotificationsQuery, useMarkAsReadMutation, useMarkAllAsReadMutation } from "@/lib/feature/notification/notificationApi";

const getNotificationConfig = (type: string) => {
  switch (type.toUpperCase()) {
    case "REPUTATION":
      return { color: "bg-purple-500", icon: Scan };
    case "PAYMENT":
      return { color: "bg-yellow-500", icon: Wallet };
    case "ORDER":
      return { color: "bg-blue-500", icon: FileText };
    case "MESSAGE":
      return { color: "bg-green-500", icon: MessageSquare };
    default:
      return { color: "bg-gray-500", icon: Bell };
  }
};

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



export function UserDashboardHeader() {
  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;

  const { data: apiNotifications } = useGetMyNotificationsQuery(undefined, {
    pollingInterval: 5000,
    skip: !user, // Skip if no user is logged in
  });
  const [markAsRead] = useMarkAsReadMutation();
  const [markAllAsRead] = useMarkAllAsReadMutation();
  
  const notifs = apiNotifications?.map(n => ({
    id: n.id,
    title: n.title,
    description: n.message,
    time: formatTime(n.createdAt),
    unread: !n.isRead,
    ...getNotificationConfig(n.type)
  })) || [];

  const unreadCount = notifs.filter((n) => n.unread).length;

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead().unwrap();
    } catch (error) {
      console.error("Failed to mark all as read:", error);
    }
  };


  return (
    <header className="flex h-20 items-center justify-between border-b border-sidebar-primary/20 bg-sidebar px-4 md:px-8 sticky top-0 z-40">
      {/* Mobile Menu Toggle & Logo */}
      <div className="flex items-center gap-4 lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-xl border border-sidebar-border"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="p-0 border-none w-[280px] bg-[#111827]"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>User Dashboard Navigation</SheetTitle>
            </SheetHeader>
            <div className="dashboard h-full">
              <UserSidebar isCollapsed={false} isMobile={true} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* user name */}
      <div className="flex items-center gap-2">
        <span className="hidden sm:inline text-muted-foreground text-xl font-medium">Welcome,</span>
        <h2 className="text-sidebar-foreground text-lg font-bold tracking-tight">
          {user?.name?.trim() || "Guest User"}
        </h2>
      </div>

      {/* Action Buttons */}
      <div className="flex-1 flex items-center justify-end gap-3 md:gap-4">
        {/* <button className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sidebar-primary/30 text-sidebar-primary hover:bg-sidebar-primary/10 transition-all font-medium text-sm">
          <FileClock className="h-4 w-4" />
          <span>View History</span>
        </button> */}

        <Link href="/user-dashboard/reputation-analyze">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90 transition-all font-medium text-sm shadow-[0_0_20px_rgba(49,158,246,0.3)]">
            <Scan className="h-4 w-4" />
            <span>Reputation Analyze</span>
          </button>
        </Link>
        
        {/* Notifications Sheet */}
        <Sheet onOpenChange={(open) => !open && markAllAsRead()}>
          <SheetTrigger asChild>
            <button className="relative group p-2 rounded-xl bg-sidebar-accent/10 hover:bg-sidebar-accent/20 transition-all border border-sidebar-border text-muted-foreground hover:text-sidebar-foreground">
              <Bell className="h-5 w-5 transition-colors" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground border-2 border-sidebar">
                  {unreadCount}
                </span>
              )}
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="p-0 border-none w-full sm:max-w-md bg-sidebar text-sidebar-foreground flex flex-col"
          >
            <SheetHeader className="p-6 border-b border-sidebar-border flex flex-row items-center justify-between pr-14">
              <div>
                <SheetTitle className="text-xl font-bold text-sidebar-foreground text-left">
                  Notifications
                </SheetTitle>
                <p className="text-xs text-muted-foreground text-left mt-1">
                  {unreadCount} unread
                </p>
              </div>
              <div className="flex items-center gap-4 pr-6">
                <button 
                  onClick={handleMarkAllAsRead}
                  className="text-muted-foreground hover:text-sidebar-primary transition-all p-1"
                  title="Mark all as read"
                >
                  <CheckCheck className="h-5 w-5" />
                </button>
              </div>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="divide-y divide-sidebar-border">
                {notifs.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => notif.unread && markAsRead(notif.id)}
                    className={cn(
                      "p-6 flex gap-4 transition-all group cursor-pointer relative border-l-4",
                      notif.unread
                        ? "bg-sidebar-primary/10 border-sidebar-primary shadow-[inset_0_0_20px_rgba(49,158,246,0.05)]"
                        : "bg-transparent border-transparent hover:bg-sidebar-accent/10",
                    )}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${notif.color}/20 flex items-center justify-center shrink-0 border border-${notif.color}/30 shadow-sm`}
                    >
                      <notif.icon
                        className={`h-5 w-5 ${notif.color.replace("bg-", "text-")}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0 pr-4">
                      <h4
                        className={cn(
                          "text-sm font-semibold transition-colors truncate",
                          notif.unread
                            ? "text-sidebar-primary"
                            : "text-sidebar-foreground group-hover:text-sidebar-primary",
                        )}
                      >
                        {notif.title}
                      </h4>
                      <p
                        className={cn(
                          "text-xs mt-1 leading-relaxed line-clamp-2",
                          notif.unread
                            ? "text-sidebar-foreground/80 font-medium"
                            : "text-muted-foreground",
                        )}
                      >
                        {notif.description}
                      </p>
                      <span className="text-[10px] text-muted-foreground/70 mt-2 block font-medium">
                        {notif.time}
                      </span>
                    </div>
                    {notif.unread && (
                      <div className="absolute right-6 top-[34px] w-2.5 h-2.5 rounded-full bg-sidebar-primary shadow-[0_0_12px_rgba(49,158,246,0.6)] border-2 border-sidebar" />
                    )}
                  </div>
                ))}
              </div>
            </div>

          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
