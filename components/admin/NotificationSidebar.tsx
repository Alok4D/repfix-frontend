"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, X } from "lucide-react";

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  type: "error" | "info" | "success" | "warning";
}

interface NotificationSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onMarkAllAsRead: () => void;
  onMarkAsRead: (id: string) => void;
  notifications: Notification[];
  unreadCount: number;
}

export function NotificationSidebar({
  isOpen,
  onClose,
  onMarkAllAsRead,
  onMarkAsRead,
  notifications,
  unreadCount,
}: NotificationSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-[380px] bg-[#0f172a] shadow-2xl border-l border-white/5 z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between pr-14">
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  Notifications
                </h2>
                <p className="text-xs text-blue-400 font-medium mt-0.5">
                  {unreadCount} unread
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onMarkAllAsRead}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                  title="Mark all as read"
                >
                  <CheckCheck className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => notif.unread && onMarkAsRead(notif.id)}
                  className={cn(
                    "p-4 rounded-xl border transition-all cursor-pointer group relative border-l-4",
                    notif.unread
                      ? "bg-[#319EF6]/10 border-[#319EF6] shadow-[0_0_20px_rgba(49,158,246,0.1)]"
                      : "bg-[#1e293b]/20 border-transparent hover:border-white/10",
                  )}
                >
                  <div className="flex justify-between items-start gap-3 mb-1">
                    <h3
                      className={cn(
                        "text-[14px] font-semibold transition-colors",
                        notif.unread
                          ? "text-blue-400"
                          : "text-white group-hover:text-blue-400",
                      )}
                    >
                      {notif.title}
                    </h3>
                    <span className="text-[10px] text-gray-500 font-medium whitespace-nowrap pt-0.5">
                      {notif.time}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      notif.unread
                        ? "text-gray-300 font-medium"
                        : "text-gray-400",
                    )}
                  >
                    {notif.description}
                  </p>
                  {notif.unread && (
                    <div className="absolute right-4 top-[24px] w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(49,158,246,0.6)] border-2 border-[#0f172a]" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
