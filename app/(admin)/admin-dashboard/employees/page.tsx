"use client";

import { useState, useMemo } from "react";
import { Loader, Loader2 } from "lucide-react";
import { TablePagination } from "@/components/common/TablePagination";
import { EmployeesHeader } from "./_components/EmployeesHeader";
import { EmployeesSearch } from "./_components/EmployeesSearch";
import { EmployeesTable } from "./_components/EmployeesTable";
import { useGetEmployeesQuery } from "@/lib/feature/employee/employeeApi";

const formatDate = (dateString: string) => {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    } catch (e) {
        return dateString;
    }
};

export default function EmployeesPage() {
    const { data: apiResponse, isLoading, isError } = useGetEmployeesQuery();
    
    const employees = useMemo(() => {
        return apiResponse?.data.map((emp: any) => ({
            id: emp.id,
            name: emp.name,
            email: emp.email,
            role: emp.role.charAt(0).toUpperCase() + emp.role.slice(1).toLowerCase().replace("_", " "),
            status: emp.status.charAt(0).toUpperCase() + emp.status.slice(1).toLowerCase(),
            joined: formatDate(emp.createdAt)
        })) || [];
    }, [apiResponse]);

    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 5;

    // Filter Logic
    const filteredEmployees = useMemo(() => {
        return employees.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.email.toLowerCase().includes(search.toLowerCase()) ||
                item.id.toLowerCase().includes(search.toLowerCase());

            const matchesRole = roleFilter === "all" || item.role === roleFilter;
            const matchesStatus = statusFilter === "all" || item.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [search, roleFilter, statusFilter, employees]);

    // Pagination Logic
    const totalPages = Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE);
    const currentItems = useMemo(() => {
        const start = (currentPage - 1) * ITEMS_PER_PAGE;
        return filteredEmployees.slice(start, start + ITEMS_PER_PAGE);
    }, [filteredEmployees, currentPage]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader className="h-8 w-8 text-[#319EF6] animate-spin" />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-400">
                <p>Failed to load employees.</p>
                <button onClick={() => window.location.reload()} className="mt-4 text-[#319EF6] hover:underline">
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="w-full">
            <EmployeesHeader title="Employees" />

            <EmployeesSearch
                value={search}
                onChange={(val) => { setSearch(val); setCurrentPage(1); }}
                roleFilter={roleFilter}
                setRoleFilter={(val) => { setRoleFilter(val); setCurrentPage(1); }}
                statusFilter={statusFilter}
                setStatusFilter={(val) => { setStatusFilter(val); setCurrentPage(1); }}
            />

            <EmployeesTable items={currentItems} />

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-[#319EF6]">
                    Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredEmployees.length)} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredEmployees.length)} of {filteredEmployees.length} results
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
    );
}
