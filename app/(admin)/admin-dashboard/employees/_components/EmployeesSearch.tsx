import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SearchProps {
    value: string;
    onChange: (val: string) => void;
    roleFilter: string;
    setRoleFilter: (val: string) => void;
    statusFilter: string;
    setStatusFilter: (val: string) => void;
}

export const EmployeesSearch = ({
    value,
    onChange,
    roleFilter,
    setRoleFilter,
    statusFilter,
    setStatusFilter
}: SearchProps) => (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 w-full">
        <div className="relative w-full md:max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
                placeholder="Search Name email or ID..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-12 bg-[#1e293b]/40 border-white/10 h-12 text-gray-300 focus:ring-[#319EF6] w-full"
            />
        </div>

        <div className="flex gap-4 w-full md:w-auto">
            {/* Role Filter */}
            <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full md:w-40 bg-[#1e293b]/40 border-white/10 text-gray-400 h-12 focus:ring-0">
                    <SelectValue placeholder="All Roles" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Manager">Manager</SelectItem>
                    <SelectItem value="Employee">Employee</SelectItem>
                </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-36 bg-[#1e293b]/40 border-white/10 text-gray-400 h-12 focus:ring-0">
                    <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                    <SelectItem value="Suspended">Suspended</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
);
