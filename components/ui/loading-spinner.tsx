"use client";

import { Loader2 } from "lucide-react";

export function LoadingSpinner() {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d1117]/60 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-4">
                <div className="relative">
                    <Loader2 className="w-12 h-12 text-[#319EF6] animate-spin" />
                    <div className="absolute inset-0 w-12 h-12 rounded-full border-4 border-[#319EF6]/20 border-t-[#319EF6] animate-ping opacity-20" />
                </div>
                <p className="text-[#319EF6] font-medium animate-pulse tracking-widest text-sm uppercase">Loading</p>
            </div>
        </div>
    );
}
