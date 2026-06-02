"use client";
import { useGetAllActivityLogsQuery } from "@/lib/feature/activityLog/activityLogApi";
import { Skeleton } from "@/components/ui/skeleton";

interface ActivityLogProps {
    orderId?: string;
}

export const ActivityLog = ({ orderId }: ActivityLogProps) => {
    const { data, isLoading } = useGetAllActivityLogsQuery({
        entityId: orderId,
        entityType: "Order",
    });

    const logs = data?.data || [];

    return (
        <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-lg overflow-hidden">
            <div className="p-5 border-b border-slate-700/50">
                <span className="text-sm border-none font-semibold text-white">
                    Activity Log
                </span>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="text-gray-200">
                        <tr>
                            <th className="text-left py-4 px-6 font-semibold text-xs border-b border-slate-700/50">
                                Timestamp
                            </th>
                            <th className="text-left py-4 px-6 font-semibold text-xs border-b border-slate-700/50">
                                Action
                            </th>
                            <th className="text-left py-4 px-6 font-semibold text-xs border-b border-slate-700/50">
                                Performed By
                            </th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-300">
                        {isLoading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <tr key={i} className="border-b border-slate-700/50">
                                    <td colSpan={3} className="p-4"><Skeleton className="h-6 w-full" /></td>
                                </tr>
                            ))
                        ) : logs.length > 0 ? (
                            logs.map((log) => (
                                <tr key={log.id} className="border-b border-slate-700/50 hover:bg-white/5 transition-colors">
                                    <td className="py-4 px-6 text-xs whitespace-nowrap">
                                        {new Date(log.createdAt).toLocaleString()}
                                    </td>
                                    <td className="py-4 px-6 text-sm">
                                        {log.message}
                                    </td>
                                    <td className="py-4 px-6 text-sm">
                                        {log.user?.name || "System"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={3} className="py-8 text-center text-gray-500 text-sm">
                                    No activity logs found for this order.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
