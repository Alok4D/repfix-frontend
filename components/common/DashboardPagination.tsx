"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    className?: string;
}

export function DashboardPagination({
    currentPage,
    totalPages,
    onPageChange,
    className
}: DashboardPaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <div className={cn("flex justify-center items-center gap-2 mt-12 mb-8", className)}>
            <button
                onClick={() => {
                    if (currentPage > 1) onPageChange(currentPage - 1);
                }}
                disabled={currentPage === 1}
                className="w-10 h-10 bg-[#1e293b]/40 border border-slate-700/50 rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
            >
                <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={cn(
                        "w-10 h-10 rounded-lg text-xs font-bold transition-all active:scale-95",
                        currentPage === page
                            ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30 border-blue-400"
                            : "bg-[#1e293b]/40 border border-slate-700/50 text-slate-500 hover:text-white"
                    )}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => {
                    if (currentPage < totalPages) onPageChange(currentPage + 1);
                }}
                disabled={currentPage === totalPages}
                className="w-10 h-10 bg-[#1e293b]/40 border border-slate-700/50 rounded-lg flex items-center justify-center text-slate-500 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
}
