"use client";

import { useState } from "react";
import { TransactionTable } from "./TransactionTable";
import { TablePagination } from "@/components/common/TablePagination";
import { PageHeader } from "@/components/common/PageHeader";
import { SearchInput } from "./SearchInput";
import { useGetAllPaymentsQuery } from "@/lib/feature/adminPayment/adminPaymentApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { Skeleton } from "@/components/ui/skeleton";

import { useDebounce } from "@/lib/hooks/use-debounce";
import { PermissionNotice } from "@/components/common/PermissionNotice";

export default function Transactions() {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const itemsPerPage = 10;
    const { data: meData, isLoading: isMeLoading, isFetching: isMeFetching } = useGetMeQuery(undefined);

    const canViewTransactions = Boolean(meData?.data?.permissions?.payments?.viewTransactions);
    const isCheckingPermission = isMeLoading || isMeFetching;

    const { data, isLoading } = useGetAllPaymentsQuery({
        page: currentPage,
        limit: itemsPerPage,
        searchTerm: debouncedSearchTerm.trim() || undefined,
        name: debouncedSearchTerm.trim() || undefined,
    }, {
        skip: isCheckingPermission || !canViewTransactions,
    });

    const payments = data?.data || [];
    const meta = data?.meta;

    const formattedData = payments.map((payment) => ({
        id: payment.id,
        transactionId: payment.transactionId || payment.id.slice(0, 8),
        user: payment.user?.name || "Unknown",
        type: "Payment",
        ref: payment.order?.orderId || "N/A",
        amount: `$${(payment.amount).toFixed(2)}`,
        refundedAmount: payment.refundedAmount ? `$${payment.refundedAmount.toFixed(2)}` : "$0.00",
        refundStatus: payment.refundStatus || "N/A",
        status: payment.paymentStatus === "PAID" ? "Completed" : payment.paymentStatus === "REFUNDED" ? "Refunded" : "Pending",
        date: new Date(payment.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        }),
    }));

    // Frontend filter for "instant" feel
    const filteredData = formattedData.filter(item => {
        const search = searchTerm.toLowerCase().trim();
        if (!search) return true;
        return (
            item.user.toLowerCase().includes(search) || 
            item.transactionId.toLowerCase().includes(search)
        );
    });

    const totalPages = meta?.totalPage || 1;

    if (isCheckingPermission) {
        return (
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <PageHeader title="Transactions" showBackButton={true} />
                </div>
                <div className="space-y-4">
                    <Skeleton className="h-12 w-full" />
                    {Array.from({ length: 5 }).map((_, i) => (
                        <Skeleton key={i} className="h-16 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    if (!canViewTransactions) {
        return (
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <PageHeader title="Transactions" showBackButton={true} />
                </div>
                <PermissionNotice
                    title="Transactions Access Restricted"
                    description="You do not have permission to view transactions. Please contact your administrator."
                />
            </div>
        );
    }

    return (
        <div className="space-y-8">
        <div className="flex justify-between items-center">
                <PageHeader title="Transactions" showBackButton={true} />

            <SearchInput
                placeholder="Search Transaction ID or Client Name"
                value={searchTerm}
                onChange={(val) => { setSearchTerm(val); setCurrentPage(1); }}
            />
        </div>

            <div>
                {isLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-12 w-full" />
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Skeleton key={i} className="h-16 w-full" />
                        ))}
                    </div>
                ) : (
                    <TransactionTable data={filteredData} />
                )}

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
                    <p className="text-sm text-[#319EF6]">
                        Showing {payments.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to {Math.min(currentPage * itemsPerPage, meta?.total || 0)} of {meta?.total || 0} results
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
        </div>
    );
}
