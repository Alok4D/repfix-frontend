"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Clock, 
  User as UserIcon, 
  AlertCircle,
  MapPin,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetActivityLogByIdQuery } from "@/lib/feature/activityLog/activityLogApi";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export default function ActivityLogDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const router = useRouter();
    const resolvedParams = use(params);
    const { id } = resolvedParams;

    const { data, isLoading, error } = useGetActivityLogByIdQuery(id);
    const log = data?.data;

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mb-4 opacity-50" />
                <h2 className="text-xl font-semibold text-white mb-2">Failed to load activity details</h2>
                <Button onClick={() => router.back()} variant="outline" className="mt-4 border-slate-700 text-gray-300">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Go Back
                </Button>
            </div>
        );
    }

    const timestamp = log ? new Date(log.createdAt) : null;

    const renderChangeRows = () => {
        if (!log?.changes || Object.keys(log.changes).length === 0) return null;
        
        return Object.entries(log.changes || {}).map(([key, value]) => {
            const change = value as { old?: string | number | boolean; new?: string | number | boolean };
            return (
                <tr key={key} className="border-b border-slate-700/40">
                    <td className="p-5 text-sm text-[#319EF6] font-normal leading-5 text-center">{key}</td>
                    <td className="p-5 text-sm text-gray-100 font-normal leading-5 text-center">{typeof value === 'object' && value !== null ? change.old?.toString() || "null" : "null"}</td>
                    <td className="p-5 text-sm text-gray-100 font-normal leading-5 text-center">{typeof value === 'object' && value !== null ? change.new?.toString() || value.toString() || "null" : (value as string) || "null"}</td>
                </tr>
            );
        });
    };

    return (
        <div className="w-full space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <Button 
                    variant="ghost" 
                    onClick={() => router.back()}
                    className="text-gray-400 hover:text-white -ml-2"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Logs
                </Button>
            </div>

            {isLoading ? (
                <div className="space-y-8">
                    <Skeleton className="h-[300px] w-full rounded-xl" />
                    <Skeleton className="h-[200px] w-full rounded-xl" />
                    <Skeleton className="h-[250px] w-full rounded-xl" />
                </div>
            ) : log && (
                <div className="w-full flex flex-col gap-8">
                    {/* Event Summary Card */}
                    <div className="w-full p-6 bg-[#1e293b]/20 rounded-lg border border-slate-700/50 flex flex-col gap-6">
                        <div className="text-white text-base font-medium leading-6">Event Summary</div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-6">
                            <div className="flex flex-col gap-4">
                                {/* Timestamp */}
                                <div className="flex flex-col gap-1">
                                    <div className="text-gray-400 text-base font-normal leading-6">Timestamp</div>
                                    <div className="flex items-center gap-2 text-gray-100">
                                        <Clock className="h-4 w-4 text-gray-100" />
                                        <span className="text-base font-normal leading-6">
                                            {timestamp?.toLocaleString('en-US', { 
                                                month: 'long', day: 'numeric', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit', second: '2-digit',
                                                hour12: false
                                            })}
                                        </span>
                                    </div>
                                </div>
                                {/* Module */}
                                <div className="flex flex-col gap-1">
                                    <div className="text-gray-400 text-base font-normal leading-6">Module</div>
                                    <div className="text-gray-100 text-base font-normal leading-6 capitalize">
                                        {log.module.toLowerCase()}s
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                {/* Action Type */}
                                <div className="flex flex-col gap-1">
                                    <div className="text-gray-400 text-base font-normal leading-6">Action Type</div>
                                    <div className={cn(
                                        "w-fit px-2.5 py-0.5 rounded-full text-sm font-medium border",
                                        log.action === "CREATE" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                    )}>
                                        {log.action.charAt(0) + log.action.slice(1).toLowerCase()}
                                    </div>
                                </div>
                                {/* Performed By */}
                                <div className="flex flex-col gap-1">
                                    <div className="text-gray-400 text-base font-normal leading-6">Performed By</div>
                                    <div className="flex items-center gap-2 text-gray-100">
                                        <UserIcon className="h-4 w-4 text-gray-100" />
                                        <span className="text-base font-normal leading-6">{log.user?.name || "System Automation"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="w-full flex flex-col gap-4">
                            <div className="text-gray-100 text-base font-normal leading-6">Description</div>
                            <div className="w-full p-4 bg-blue-500/5 rounded-lg border border-blue-500/20 flex items-center justify-center">
                                <div className="text-[#319EF6] text-base font-normal leading-6 text-center">
                                    {log.message === "Order Created" ? "Order created via public API" : log.message}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Change Details Section */}
                    <div className="w-full flex flex-col gap-4">
                        <div className="text-white text-2xl font-normal leading-8">Change Details</div>
                        <div className="w-full overflow-hidden rounded-xl border border-slate-700/50">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-[#1e293b]/60">
                                    <tr>
                                        <th className="p-5 text-sm font-normal text-gray-100 w-1/3 text-center">Field Name</th>
                                        <th className="p-5 text-sm font-normal text-gray-100 w-1/3 text-center">Old Value</th>
                                        <th className="p-5 text-sm font-normal text-gray-100 w-1/3 text-center">New Value</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-transparent">
                                    {log.changes && Object.keys(log.changes).length > 0 ? renderChangeRows() : (
                                        <tr>
                                            <td colSpan={3} className="p-16 text-gray-500 italic text-sm text-center">No specific field changes recorded.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* System Metadata Section */}
                    <div className="w-full overflow-hidden rounded-xl border border-slate-700/50">
                        <div className="p-4 bg-[#1e293b]/60 text-gray-100 text-sm font-normal leading-5 border-b border-slate-700/50">System Metadata</div>
                        <div className="divide-y divide-slate-700/40">
                            {/* IP Address */}
                            <div className="p-4 flex flex-col gap-1">
                                <div className="text-[#319EF6] text-sm font-normal leading-5">IP Address</div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-gray-100" />
                                    <div className="text-gray-100 text-sm font-normal font-mono leading-5">{log.ipAddress === "::1" ? "127.0.0.1 (Localhost)" : (log.ipAddress || "Not Available")}</div>
                                </div>
                            </div>
                            {/* User Agent */}
                            <div className="p-4 flex flex-col gap-1">
                                <div className="text-[#319EF6] text-sm font-normal leading-5">User Agent / Source</div>
                                <div className="flex items-center gap-2">
                                    <Globe className="h-4 w-4 text-gray-100" />
                                    <div className="text-gray-100 text-sm font-normal font-mono leading-5 break-all">{log.userAgent || "Internal System"}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
