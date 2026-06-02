"use client";

import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface PermissionNoticeProps {
  title: string;
  description: string;
  className?: string;
}

export function PermissionNotice({
  title,
  description,
  className,
}: PermissionNoticeProps) {
  return (
    <div
      className={cn(
        "w-full min-h-[280px] rounded-2xl border border-dashboard-primary/20 bg-[#0f172a] flex items-center justify-center p-8",
        className,
      )}
    >
      <div className="max-w-lg text-center space-y-3">
        <div className="mx-auto h-12 w-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
    </div>
  );
}
