"use client";

import { DashboardPagination } from "./DashboardPagination";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export const TablePagination = (props: PaginationProps) => {
    return <DashboardPagination {...props} />;
};