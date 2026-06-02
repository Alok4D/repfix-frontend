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

const recentActivity = [
    { timestamp: "Oct 25, 17:05", action: "Order Created", performedBy: "System", entity: "ORD-005 (Order)" },
    { timestamp: "Oct 25, 16:30", action: "Order Completed", performedBy: "Mike Brown", entity: "ORD-003 (Order)" },
    { timestamp: "Oct 25, 15:15", action: "Payment Received", performedBy: "System", entity: "ORD-003 (Order)" },
    { timestamp: "Oct 24, 22:00", action: "Assigned Employee", performedBy: "Admin User", entity: "ORD-001 (Order)" },
    { timestamp: "Oct 24, 20:50", action: "User Registered", performedBy: "System", entity: "usr_2 (User)" },
    { timestamp: "Oct 24, 18:30", action: "Settings Updated", performedBy: "Admin User", entity: "Site Config" },
    { timestamp: "Oct 24, 15:45", action: "Bulk Upload", performedBy: "Sarah Jenkins", entity: "p_12 (Product)" },
    { timestamp: "Oct 24, 12:10", action: "Draft Created", performedBy: "Mike Brown", entity: "post_4 (Blog)" },
];

export function RecentActivity() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    const paginatedItems = recentActivity.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const totalPages = Math.ceil(recentActivity.length / itemsPerPage);

    return (
        <section>
            <h2 className="text-xl font-semibold text-white tracking-tight mb-2">Recent Activity</h2>
            <div className="rounded-t-3xl rounded-b-xl border border-dashboard-border bg-card overflow-hidden shadow-2xl">
                <Table>
                    <TableHeader className="bg-dashboard-header-bg border-b border-dashboard-border">
                        <TableRow className="hover:bg-transparent border-none">
                            <TableHead className="text-white font-normal text-base h-14 px-6">Timestamp</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Action</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Performed By</TableHead>
                            <TableHead className="text-white font-normal text-base h-14 text-center">Related Entity</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedItems.map((row, i) => (
                            <TableRow key={i} className="border-dashboard-border hover:bg-white/1 transition-colors">
                                <TableCell className="text-dashboard-primary font-medium py-5 px-6">{row.timestamp}</TableCell>
                                <TableCell className="text-center py-5 text-white/90">{row.action}</TableCell>
                                <TableCell className="text-center py-5 text-white/70">{row.performedBy}</TableCell>
                                <TableCell className="text-center py-5 text-white/70 font-mono text-[13px]">{row.entity}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 my-2 px-2">
                        <p className="text-sm text-[#319EF6] font-medium font-['Inter']">
                            Showing {Math.min((currentPage - 1) * itemsPerPage + 1, recentActivity.length)} to {Math.min(currentPage * itemsPerPage, recentActivity.length)} of {recentActivity.length} results
                        </p>
                {totalPages > 1 && (
                    <TablePagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
        </section >
    );
}
