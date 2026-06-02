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
    className="relative w-11 h-6 rounded-full transition-colors duration-200 outline-none border border-white/5"
  >
    <motion.div
      animate={{ x: enabled ? 22 : 2 }}
      initial={false}
      className="absolute top-px w-4.5 h-4.5 bg-white rounded-full shadow-sm"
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
  <div className="flex items-center justify-between py-6 border-b border-white/5 last:border-0 first:pt-0">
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
    newOrder: true,
    orderMessage: true,
    support: true,
  });

  const toggleSetting = (key: keyof typeof settings, label: string) => {
    const newValue = !settings[key];
    setSettings({ ...settings, [key]: newValue });
    toast.info(`${label} notifications ${newValue ? "enabled" : "disabled"}`);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Notifications Card */}
      <div className="p-8 rounded-xl bg-[#1e293b]/20 border border-white/5">
        <h3 className="text-sm font-semibold text-white tracking-wider mb-8">
          Notifications
        </h3>

        <div className="flex flex-col">
          <NotificationItem
            title="New Order"
            description="A new order has been placed."
            enabled={settings.newOrder}
            onChange={() => toggleSetting("newOrder", "New Order")}
          />
          <NotificationItem
            title="Order message"
            description="You have a new message regarding an order."
            enabled={settings.orderMessage}
            onChange={() => toggleSetting("orderMessage", "Order message")}
          />
          <NotificationItem
            title="Support"
            description="Customer needs assistance."
            enabled={settings.support}
            onChange={() => toggleSetting("support", "Support")}
          />
        </div>
      </div>
    </div>
  );
}
