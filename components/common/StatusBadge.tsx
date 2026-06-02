import { cn } from "@/lib/utils";

export type UserStatus = "Active" | "Inactive" | "Suspended";

export interface StatusBadgeProps {
    status: UserStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
    const styles: Record<UserStatus, string> = {
        Active: "bg-[#064e3b]/40 text-[#10b981]",
        Inactive: "bg-[#374151]/60 text-[#9ca3af]",
        Suspended: "bg-[#450a0a]/40 text-[#ef4444]",
    };

    return (
        <span
            className={cn(
                "px-4 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider",
                styles[status]
            )}
        >
            {status}
        </span>
    );
};