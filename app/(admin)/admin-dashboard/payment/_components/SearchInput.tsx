"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchInputProps {
    placeholder: string;
    value?: string;
    onChange: (value: string) => void;
}

export const SearchInput = ({ placeholder, value, onChange }: SearchInputProps) => {
    return (
        <div className="relative w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-12 py-6 bg-[#1e293b]/50 text-gray-300 rounded-lg border-white/10 focus:ring-1 focus:ring-[#319EF6] outline-none h-14 text-base"
            />
        </div>
    );
};