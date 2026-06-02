"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, FileText, Wallet, User, Key, Layers, ChevronRight, AlertCircle, ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { TablePagination } from "@/components/common/TablePagination";
import { useGetAllActivityLogsQuery } from "@/lib/feature/activityLog/activityLogApi";
import { Skeleton } from "@/components/ui/skeleton";

export default function ActivityLogPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
    const [selectedModule, setSelectedModule] = useState("all");
    const [selectedAction, setSelectedAction] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;
    const [sortBy, setSortBy] = useState<string | undefined>(undefined);
    const [sortOrder, setSortOrder] = useState<string | undefined>(undefined);

    // Debounce search query
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const { data, isLoading } = useGetAllActivityLogsQuery({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        searchTerm: debouncedSearchQuery,
        module: selectedModule === "all" ? undefined : selectedModule,
        action: selectedAction === "all" ? undefined : selectedAction,
        sortBy,
        sortOrder,
    });

    const logs = data?.data || [];
    const meta = data?.meta;

    const getStatusStyle = (action: string) => {
        switch (action) {
            case "CREATE": return "bg-[#10B981]/10 text-[#10B981] border border-transparent";
            case "STATUS_CHANGE": return "bg-[#F59E0B]/10 text-[#F59E0B] border border-transparent";
            case "REFUND": return "bg-[#F59E0B]/10 text-[#F59E0B] border border-transparent";
            case "DELETE": return "bg-[#EF4444]/10 text-[#EF4444] border border-transparent";
            case "ASSIGNMENT": return "border border-[#4B5563] text-gray-300 bg-transparent";
            case "UPDATE": return "border border-[#3B82F6] text-[#3B82F6] bg-transparent";
            default: return "border border-gray-600 text-gray-400 bg-transparent";
        }
    };

    const getModuleIcon = (module: string) => {
        switch (module.toUpperCase()) {
            case "ORDER": return { icon: FileText, color: "text-blue-400" };
            case "PAYMENT": return { icon: Wallet, color: "text-emerald-400" };
            case "USER": return { icon: User, color: "text-amber-500" };
            case "EMPLOYEE": return { icon: User, color: "text-orange-400" };
            case "SERVICE": return { icon: Layers, color: "text-cyan-400" };
            case "ROLE": return { icon: Key, color: "text-amber-500" };
            default: return { icon: Layers, color: "text-purple-400" };
        }
    };

    const formatAction = (action: string) => {
        return action.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase());
    };

    const totalPages = meta?.totalPage || 1;

    return (
        <div className="w-full space-y-6">
            <div className="justify-start text-Colors-Base-Dark-Text-Strong text-4xl font-semibold font-['Inter'] tracking-tight">
                Activity Log
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search activity, module or performer..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full bg-[#1e293b]/50 border border-slate-700/50 rounded-lg pl-10 pr-4 h-11 text-sm text-gray-200 outline-none focus:border-[#319EF6] transition-colors"
                    />
                </div>

                <Select value={selectedModule} onValueChange={(v) => { setSelectedModule(v); setCurrentPage(1); }}>
                    <SelectTrigger className="w-full md:w-[180px] bg-[#1e293b]/50 border-slate-700/50 text-gray-300 h-11 focus:ring-0">
                        <SelectValue placeholder="All Modules" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-slate-700/50 text-gray-300">
                        <SelectItem value="all">All Modules</SelectItem>
                        <SelectItem value="ORDER">Orders</SelectItem>
                        <SelectItem value="USER">Users</SelectItem>
                        <SelectItem value="PAYMENT">Payments</SelectItem>
                        <SelectItem value="SERVICE">Services</SelectItem>
                        <SelectItem value="EMPLOYEE">Employees</SelectItem>
                        <SelectItem value="ROLE">Roles</SelectItem>
                        <SelectItem value="SYSTEM">System</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={selectedAction} onValueChange={(v) => { setSelectedAction(v); setCurrentPage(1); }}>
                    <SelectTrigger className="w-full md:w-[180px] bg-[#1e293b]/50 border-slate-700/50 text-gray-300 h-11 focus:ring-0">
                        <SelectValue placeholder="All Actions" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1e293b] border-slate-700/50 text-gray-300">
                        <SelectItem value="all">All Actions</SelectItem>
                        <SelectItem value="CREATE">Created</SelectItem>
                        <SelectItem value="UPDATE">Updated</SelectItem>
                        <SelectItem value="DELETE">Deleted</SelectItem>
                        <SelectItem value="STATUS_CHANGE">Status Changed</SelectItem>
                        <SelectItem value="REFUND">Refunded</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="bg-[#1e293b]/20 border border-slate-700/50 rounded-xl overflow-hidden w-full">
                <Table>
                    <TableHeader style={{ backgroundColor: "rgba(49, 158, 246, 0.20)" }}>
                        <TableRow className="border-b border-slate-700/50 hover:bg-transparent">
                            <TableHead
                                className="py-4 px-6 text-[#8B95A5] font-medium text-left cursor-pointer group hover:text-[#319EF6] transition-colors"
                                onClick={() => {
                                    setSortOrder(sortBy === "createdAt" && sortOrder === "desc" ? "asc" : "desc");
                                    setSortBy("createdAt");
                                }}
                            >
                                <div className="flex items-center gap-1.5">
                                    Timestamp
                                    <div className="flex flex-col -space-y-1">
                                        <ArrowUp className={cn("h-2.5 w-2.5 transition-colors", sortBy === "createdAt" && sortOrder === "asc" ? "text-[#319EF6]" : "text-gray-600 opacity-30 group-hover:opacity-100")} />
                                        <ArrowDown className={cn("h-2.5 w-2.5 transition-colors", sortBy === "createdAt" && sortOrder === "desc" ? "text-[#319EF6]" : "text-gray-600 opacity-30 group-hover:opacity-100")} />
                                    </div>
                                </div>
                            </TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Module</TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Action</TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Entity</TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Performed By</TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Description</TableHead>
                            <TableHead className="py-4 px-6 text-[#8B95A5] font-medium text-left">Details</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell colSpan={7} className="p-4"><Skeleton className="h-12 w-full" /></TableCell>
                                </TableRow>
                            ))
                        ) : logs.length > 0 ? (
                            logs.map((log) => {
                                const { icon: Icon, color } = getModuleIcon(log.module);
                                const timestamp = new Date(log.createdAt);
                                return (
                                    <TableRow key={log.id} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                                        <TableCell className="py-4 px-6 align-top">
                                            <div className="flex flex-col">
                                                <span className="text-gray-200 text-sm">{timestamp.toLocaleDateString()}</span>
                                                <span className="text-[11px] text-[#8B95A5] mt-0.5 tracking-wide">{timestamp.toLocaleTimeString()}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <Icon className={cn("h-4 w-4", color)} />
                                                <span className="text-gray-200 text-sm capitalize">{log.module.toLowerCase()}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <span className={cn("inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium mt-0.5", getStatusStyle(log.action))}>
                                                {formatAction(log.action)}
                                            </span>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <div className="flex flex-col">
                                                <span className="text-xs text-[#8B95A5]">{log.entityType}</span>
                                                <span className="text-gray-200 text-sm truncate max-w-[120px]" title={log.entityId}>{log.entityId}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <div className="flex items-center gap-2 mt-0.5">
                                                {log.user?.profilePicture ? (
                                                    <img 
                                                        src={log.user.profilePicture} 
                                                        alt={log.user.name} 
                                                        className="h-6 w-6 rounded-full object-cover border border-slate-700"
                                                    />
                                                ) : (
                                                    <div className="h-6 w-6 rounded-full bg-slate-700 flex items-center justify-center">
                                                        <User className="h-3 w-3 text-gray-400" />
                                                    </div>
                                                )}
                                                <span className="text-gray-100 text-sm">{log.user?.name || "System Automation"}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <span className="text-[#319EF6] text-sm mt-0.5 block max-w-xs truncate" title={log.message === "Order Created" ? "Order created via public API" : log.message}>
                                                {log.message === "Order Created" ? "Order created via public API" : log.message}
                                            </span>
                                        </TableCell>
                                        <TableCell className="py-4 px-6 align-top">
                                            <Button
                                                variant="link"
                                                onClick={() => router.push(`/admin-dashboard/activity-log/${log.id}`)}
                                                className="h-auto p-0 text-[#319EF6] hover:text-[#319EF6]/80 flex items-center gap-1 font-normal text-sm mt-0.5"
                                            >
                                                View <ChevronRight className="h-3 w-3" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={7} className="py-12 text-center text-[#8B95A5]">
                                    <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-20" />
                                    No activity logs found matching your filters.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
                <p className="text-sm text-[#319EF6]">
                    Showing {logs.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} to {Math.min(currentPage * ITEMS_PER_PAGE, meta?.total || 0)} of {meta?.total || 0} results
                </p>
                {totalPages > 1 && (
                    <div className="flex-1 flex justify-end">
                        <TablePagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
