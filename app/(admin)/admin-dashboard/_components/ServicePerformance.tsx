"use client";

import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { TablePagination } from "@/components/common/TablePagination";
import { useGetServicePerformanceQuery } from "@/lib/feature/adminOverview/adminOverviewApi";
import { Skeleton } from "../../../../components/ui/skeleton";

export function ServicePerformance() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const { data, isLoading } = useGetServicePerformanceQuery({
        page: currentPage,
        limit: itemsPerPage
    });

    const serviceData = data?.data || [];
    const meta = data?.meta;
    const totalPages = meta?.totalPage || 1;

    return (
        <section>
            <h2 className="text-xl font-semibold text-white tracking-tight mb-2">Service Performance</h2>
            <div className="rounded-t-3xl rounded-b-xl border border-dashboard-border bg-card overflow-hidden shadow-2xl">
                <Table>
                    <TableHeader className="bg-dashboard-header-bg border-b border-dashboard-border">
                        <TableRow className="hover:bg-transparent border-none">
                            <TableHead className="text-white font-normal text-base h-14 px-6">Service Name</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Total Orders</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Completed</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Revenue</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Refunds</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Net Revenue</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <TableRow key={i} className="border-dashboard-border">
                                    <TableCell className="py-5 px-6"><Skeleton className="h-4 w-40" /></TableCell>
                                    <TableCell className="text-center py-5"><Skeleton className="h-4 w-10 mx-auto" /></TableCell>
                                    <TableCell className="text-center py-5"><Skeleton className="h-4 w-10 mx-auto" /></TableCell>
                                    <TableCell className="text-center py-5"><Skeleton className="h-4 w-16 mx-auto" /></TableCell>
                                    <TableCell className="text-center py-5"><Skeleton className="h-4 w-16 mx-auto" /></TableCell>
                                    <TableCell className="text-center py-5"><Skeleton className="h-4 w-16 mx-auto" /></TableCell>
                                </TableRow>
                            ))
                        ) : serviceData.length > 0 ? (
                            serviceData.map((row, i) => (
                                <TableRow key={i} className="border-dashboard-border hover:bg-white/1 transition-colors">
                                    <TableCell className="font-medium text-dashboard-primary py-5 px-6">{row.serviceName}</TableCell>
                                    <TableCell className="text-center py-5 text-white/90">{row.totalOrders}</TableCell>
                                    <TableCell className="text-center py-5 text-white/90">{row.completed}</TableCell>
                                    <TableCell className="text-center py-5 text-white/90">${row.revenue.toFixed(2)}</TableCell>
                                    <TableCell className="text-center py-5 text-white/90">${row.refunds.toFixed(2)}</TableCell>
                                    <TableCell className="text-center py-5 text-dashboard-success font-semibold">${row.netRevenue.toFixed(2)}</TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-10 text-muted-foreground">
                                    No data available
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 my-6 px-2">
                {!isLoading && serviceData.length > 0 && (
                    <>
                        <p className="text-sm text-[#319EF6] font-medium font-['Inter']">
                            Showing {((meta?.page || 1) - 1) * (meta?.limit || 10) + 1} to {Math.min((meta?.page || 1) * (meta?.limit || 10), meta?.total || 0)} of {meta?.total || 0} results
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
                    </>
                )}
            </div>
        </section >
    );
}
