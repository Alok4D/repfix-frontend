"use client";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";
import {
    Users,
    ShoppingBag,
    DollarSign,
    Clock,
    Loader2,
    CheckCircle2,
    AlertCircle,
    TrendingUp
} from "lucide-react";
import { AnimatedCounter } from "@/components/admin/animated-counter";
import { useGetAdminOverviewQuery } from "@/lib/feature/adminOverview/adminOverviewApi";
import { Skeleton } from "../../../../components/ui/skeleton";

export function Overview() {
    const { data, isLoading } = useGetAdminOverviewQuery();

    const overviewStats = [
        { label: "Total User", value: data?.data?.totalUser || 0, change: null, icon: Users, prefix: "" },
        { label: "Refunded", value: data?.data?.refundedAmount || 0, change: null, icon: TrendingUp, prefix: "$" },
        { label: "Total Order", value: data?.data?.totalOrder || 0, change: null, icon: ShoppingBag, prefix: "" },
        { label: "Revenue", value: data?.data?.revenue || 0, change: null, icon: DollarSign, prefix: "$" },
        { label: "Pending Orders", value: data?.data?.pendingOrders || 0, change: null, icon: Clock, prefix: "" },
        { label: "In Progress", value: data?.data?.inProgressOrders || 0, change: null, icon: Loader2, prefix: "" },
        { label: "Completed", value: data?.data?.completedOrders || 0, change: null, icon: CheckCircle2, prefix: "" },
        { label: "Refund Requests", value: data?.data?.refundRequestsCount || 0, change: null, icon: AlertCircle, prefix: "" },
    ];

    return (
        <section className="space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {isLoading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <Card key={i} className="bg-card border-dashboard-border-subtle shadow-2xl">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <Skeleton className="h-4 w-24 bg-white/5" />
                                <Skeleton className="h-8 w-8 rounded-lg bg-white/5" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-8 w-20 bg-white/5" />
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    overviewStats.map((stat, i) => (
                        <Card key={i} className="bg-card border-dashboard-border-subtle shadow-2xl hover:border-primary/20 transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <CardTitle className="text-[13px] font-medium text-muted-foreground whitespace-nowrap">
                                    {stat.label}
                                </CardTitle>
                                <div className="p-2 rounded-lg bg-dashboard-primary/5 border border-dashboard-primary/10">
                                    <stat.icon className={`h-4 w-4 text-dashboard-primary ${stat.label === "In Progress" ? "animate-spin" : ""}`} />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-white">
                                    <AnimatedCounter value={stat.value} prefix={stat.prefix} />
                                </div>
                                {stat.change && (
                                    <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/10">
                                        {stat.change}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </section>
    );
}
