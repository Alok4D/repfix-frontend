"use client";

import { useState } from "react";
import { TablePagination } from "@/components/common/TablePagination";
import { OrdersSearch } from "./_components/OrdersSearch";
import { OrdersTable } from "./_components/OrdersTable";
import { OrdersHeader } from "./_components/OrdersHeader";
import { useGetAllOrdersQuery } from "@/lib/feature/adminOrder/adminOrderApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { Loader } from "lucide-react";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { PermissionNotice } from "@/components/common/PermissionNotice";

export default function OrdersPage() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [statusFilter, setStatusFilter] = useState("all");
    const [paymentFilter, setPaymentFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;
    const { data: meData, isLoading: isMeLoading, isFetching: isMeFetching } = useGetMeQuery(undefined);

    const canViewAllOrders = Boolean(meData?.data?.permissions?.orders?.viewAllOrders);
    const isCheckingPermission = isMeLoading || isMeFetching;

    const { data, isLoading, isFetching } = useGetAllOrdersQuery({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        searchTerm: debouncedSearch,
        status: statusFilter === "all" ? undefined : statusFilter.toUpperCase().replace(" ", "_"),
        paymentStatus: paymentFilter === "all" ? undefined : paymentFilter.toUpperCase(),
    }, {
        skip: isCheckingPermission || !canViewAllOrders,
    });

    if (isCheckingPermission) {
        return (
            <div className="w-full min-h-[400px] flex items-center justify-center">
                <Loader className="h-10 w-10 text-[#319EF6] animate-spin" />
            </div>
        );
    }

    if (!canViewAllOrders) {
        return (
            <div className="w-full space-y-6">
                <OrdersHeader title="Orders" />
                <PermissionNotice
                    title="Orders Access Restricted"
                    description="You do not have permission to view the orders list. Please contact your administrator."
                />
            </div>
        );
    }

    const orders = data?.data || [];
    const meta = data?.meta;
    const totalPages = meta?.totalPage || 1;
    const totalResults = meta?.total || 0;

    // Map API data to Table format
    const formattedOrders = orders.map((order) => ({
        id: order.id,
        orderId: order.orderId,
        client: order.user?.name || "Deleted User",
        service: order.serviceName,
        assigned: order.assignedTo || "Not Assigned",
        status: order.status,
        payment: order.paymentStatus,
        unreadMessagesCount: order.unreadMessagesCount || 0,
        date: new Date(order.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }),
    }));

    return (
        <div className="w-full">
            <OrdersHeader title="Orders" />

            <OrdersSearch
                value={search}
                onChange={setSearch}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                paymentFilter={paymentFilter}
                setPaymentFilter={setPaymentFilter}
            />

            <div className="relative min-h-[400px]">
                {(isLoading || isFetching) && (
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-xl">
                        <Loader className="h-10 w-10 text-[#319EF6] animate-spin" />
                    </div>
                )}
                <OrdersTable
                    items={formattedOrders}
                />
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 pb-10">
                <p className="text-sm text-[#319EF6] font-normal">
                    Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, totalResults)} to {Math.min(currentPage * ITEMS_PER_PAGE, totalResults)} of {totalResults} results
                </p>
                {totalPages > 1 && (
                    <TablePagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
        </div>
    );
}
