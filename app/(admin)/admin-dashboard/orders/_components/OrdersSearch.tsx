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
    statusFilter: string;
    setStatusFilter: (val: string) => void;
    paymentFilter: string;
    setPaymentFilter: (val: string) => void;
}

export const OrdersSearch = ({
    value,
    onChange,
    statusFilter,
    setStatusFilter,
    paymentFilter,
    setPaymentFilter
}: SearchProps) => (
    <div className="flex justify-between items-center gap-4 mb-6">
        <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
            <Input
                placeholder="Search Order ID or Client Name"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pl-12 bg-[#1e293b]/40 border-white/10 h-12 text-gray-300 focus:ring-[#319EF6]"
            />
        </div>

        <div className="flex gap-4">
            {/* Status Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-45 bg-[#1e293b]/40 border-white/10 text-gray-400 h-12 focus:ring-0">
                    <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Pending">Pending</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
            </Select>

            {/* Payment Filter */}
            <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="w-45 bg-[#1e293b]/40 border-white/10 text-gray-400 h-12 focus:ring-0">
                    <SelectValue placeholder="All Payments" />
                </SelectTrigger>
                <SelectContent className="bg-[#1e293b] border-white/10 text-gray-300">
                    <SelectItem value="all">All Payments</SelectItem>
                    <SelectItem value="Paid">Paid</SelectItem>
                    <SelectItem value="Unpaid">Unpaid</SelectItem>
                    <SelectItem value="Refunded">Refunded</SelectItem>
                </SelectContent>
            </Select>
        </div>
    </div>
);