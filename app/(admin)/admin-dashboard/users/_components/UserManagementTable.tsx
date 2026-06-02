"use client";

import { useState } from "react";
import { Eye, Search, Loader } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useRouter } from "next/navigation";
import { StatusBadge, UserStatus } from "@/components/common/StatusBadge";
import { TablePagination } from "@/components/common/TablePagination";
import { useGetAdminUsersQuery } from "@/lib/feature/adminUser/adminUserApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { formatStatusText } from "@/lib/utils";
import { PermissionNotice } from "@/components/common/PermissionNotice";

const ITEMS_PER_PAGE = 10;

export default function UserManagementTable() {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);
    const [currentPage, setCurrentPage] = useState(1);
    const router = useRouter();
    const { data: meData, isLoading: isMeLoading, isFetching: isMeFetching } = useGetMeQuery(undefined);

    const canViewUsers = Boolean(meData?.data?.permissions?.users?.viewUsers);
    const isCheckingPermission = isMeLoading || isMeFetching;

    const { data: usersData, isLoading, isFetching } = useGetAdminUsersQuery({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        searchTerm: debouncedSearch,
    }, {
        skip: isCheckingPermission || !canViewUsers,
    });

    if (isCheckingPermission) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader className="h-10 w-10 text-primary animate-spin" />
            </div>
        );
    }

    if (!canViewUsers) {
        return (
            <PermissionNotice
                title="Users Access Restricted"
                description="You do not have permission to view the users list. Please contact your administrator."
            />
        );
    }

    const users = usersData?.data?.data || [];
    const meta = usersData?.data?.meta;
    const totalPages = meta?.totalPage || 1;
    const totalResults = meta?.total || 0;

    // Status mapping
    const mapStatus = (status: string): UserStatus => {
        const lower = status.toLowerCase();
        if (lower === "active") return "Active";
        if (lower === "inactive") return "Inactive";
        if (lower === "suspended") return "Suspended";
        return "Inactive";
    };

    return (
        <div className="min-h-screen">
            <div>
                {/* Main Card Container */}
                <div className="border border-dashboard-primary/20 rounded-3xl bg-[#0f172a] p-4 shadow-2xl">

                    {/* Search Input */}
                    <div className="relative mb-10 max-w-xl">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                        <Input
                            placeholder="Search by Name or Email"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="pl-12 py-4 h-auto bg-[#111827] text-gray-300 rounded-xl text-lg border-dashboard-primary/20 focus:border-primary/20 outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dashboard-primary/30 transition-all duration-200"
                        />
                    </div>

                    {/* Table */}
                    <div className="overflow-hidden min-h-[400px] relative">
                        {(isLoading || isFetching) && (
                            <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] z-10 flex items-center justify-center">
                                <Loader className="h-10 w-10 text-primary animate-spin" />
                            </div>
                        )}
                        <Table>
                            <TableHeader className="bg-[#1e293b]/40">
                                <TableRow className="border-none hover:bg-transparent">
                                    <TableHead className="py-4 px-6 text-white font-normal">Name</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal">Email</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal text-center">Status</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal text-center">Orders</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal text-center">Wallet</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal text-center">Role</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal">Registered</TableHead>
                                    <TableHead className="py-4 px-6 text-white font-normal text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {users.length > 0 ? (
                                    users.map((user) => (
                                        <TableRow key={user.id} className="border-b border-gray-800/40 hover:bg-white/5 transition-all">
                                            <TableCell className="py-4 px-6 font-normal">{user.name}</TableCell>
                                            <TableCell className="py-4 px-6 text-white font-normal">{user.email}</TableCell>
                                            <TableCell className="py-4 px-6 text-center font-normal">
                                                <StatusBadge status={mapStatus(user.status)} />
                                            </TableCell>
                                            <TableCell className="py-4 px-6 text-center text-white font-normal">{user.orders || 0}</TableCell>
                                            <TableCell className="py-4 px-6 text-center text-white font-normal">${(user.wallet || 0).toFixed(2)}</TableCell>
                                            <TableCell className="py-4 px-6 text-center text-white font-normal">
                                                <span className="text-[10px] bg-white/10 px-2 py-1 rounded">
                                                    {formatStatusText(user.role)}
                                                </span>
                                            </TableCell>
                                            <TableCell className="py-4 px-6 text-white font-normal">
                                                {new Date(user.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </TableCell>
                                            <TableCell className="py-4 px-6 text-right">
                                                <button onClick={() => router.push(`/admin-dashboard/users/${user.id}`)} className="text-white hover:text-blue-500 transition-colors font-normal cursor-pointer">
                                                    <Eye className="h-6 w-6" />
                                                </button>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : !isLoading && (
                                    <TableRow>
                                        <TableCell colSpan={8} className="h-40 text-center text-white text-lg">
                                            No users found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </div>

                {/* Pagination Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-6">
                    <p className="text-sm text-[#319EF6]">
                        Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, totalResults)} to {Math.min(currentPage * ITEMS_PER_PAGE, totalResults)} of {totalResults} results
                    </p>
                    {totalPages > 1 ? (
                        <div className="flex-1 flex justify-end">
                            <TablePagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    ) : (
                        <div className="flex-1"></div>
                    )}
                </div>
            </div>
        </div>
    );
}
