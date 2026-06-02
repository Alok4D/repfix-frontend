"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

const Toggle = ({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: () => void;
}) => (
  <button
    onClick={onChange}
    style={{ backgroundColor: enabled ? "#319EF6" : "rgba(255,255,255,0.1)" }}
    className="relative w-[44px] h-[24px] rounded-full transition-colors duration-200 outline-none"
  >
    <motion.div
      animate={{ x: enabled ? 22 : 2 }}
      initial={false}
      className="absolute top-[3px] w-[18px] h-[18px] bg-white rounded-full shadow-sm"
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
    />
  </button>
);

interface NotificationItemProps {
  title: string;
  description: string;
  enabled: boolean;
  onChange: () => void;
}

const NotificationItem = ({
  title,
  description,
  enabled,
  onChange,
}: NotificationItemProps) => (
  <div className="flex items-center justify-between py-6 border-b border-white/5 last:border-0">
    <div className="space-y-1">
      <h4 className="text-[15px] font-medium text-white">{title}</h4>
      <p className="text-xs text-gray-400 font-normal leading-relaxed">
        {description}
      </p>
    </div>
    <div className="shrink-0">
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  </div>
);

export default function Notification() {
  const [settings, setSettings] = useState({
    orderStatus: true,
    newChat: true,
    walletTransactions: true,
    scanCompletion: true,
    orderUpdates: true,
    supportReplies: true,
    paymentUpdates: true,
  });

  const toggleSetting = (key: keyof typeof settings, label: string) => {
    const newValue = !settings[key];
    setSettings({ ...settings, [key]: newValue });
    toast.info(`${label} notifications ${newValue ? "enabled" : "disabled"}`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Email Notifications */}
      <div className="p-8 rounded-2xl bg-[#111827]/50 border border-white/5 shadow-xl">
        <h3 className="text-[15px] font-semibold text-white mb-6">
          Email Notifications
        </h3>
        <div className="flex flex-col">
          <NotificationItem
            title="Order Status Updates"
            description="Receive emails when order status changes"
            enabled={settings.orderStatus}
            onChange={() =>
              toggleSetting("orderStatus", "Order Status Updates")
            }
          />
          <NotificationItem
            title="New Chat Messages"
            description="Get notified of new messages in order chat"
            enabled={settings.newChat}
            onChange={() => toggleSetting("newChat", "New Chat Messages")}
          />
          <NotificationItem
            title="Wallet Transactions"
            description="Alerts for wallet top-ups and payments"
            enabled={settings.walletTransactions}
            onChange={() =>
              toggleSetting("walletTransactions", "Wallet Transactions")
            }
          />
          <NotificationItem
            title="Scan Completion"
            description="Notification when reputation scan completes"
            enabled={settings.scanCompletion}
            onChange={() => toggleSetting("scanCompletion", "Scan Completion")}
          />
        </div>
      </div>

      {/* In-App Notifications */}
      <div className="p-8 rounded-2xl bg-[#111827]/50 border border-white/5 shadow-xl">
        <h3 className="text-[15px] font-semibold text-white mb-6">
          In-App Notifications
        </h3>
        <div className="flex flex-col">
          <NotificationItem
            title="Order Updates"
            description="Show notifications for order status changes"
            enabled={settings.orderUpdates}
            onChange={() => toggleSetting("orderUpdates", "Order Updates")}
          />
          <NotificationItem
            title="Support Replies"
            description="Alert when support team responds"
            enabled={settings.supportReplies}
            onChange={() => toggleSetting("supportReplies", "Support Replies")}
          />
          <NotificationItem
            title="Payment Updates"
            description="Notifications for payment events"
            enabled={settings.paymentUpdates}
            onChange={() => toggleSetting("paymentUpdates", "Payment Updates")}
          />
        </div>
      </div>
    </div>
  );
}
