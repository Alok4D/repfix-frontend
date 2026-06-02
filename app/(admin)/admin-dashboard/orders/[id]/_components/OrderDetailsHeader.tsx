import { ArrowLeft, User, CreditCard } from "lucide-react";
import Link from "next/link";

interface OrderDetailsHeaderProps {
    clientName?: string;
    clientId?: string;
    service?: string;
    status?: string;
    payment?: string;
    orderId?: string;
    amount?: number;
}

const statusStyles: Record<string, string> = {
    Pending: "bg-amber-500/10 text-amber-500",
    PENDING: "bg-amber-500/10 text-amber-500",
    "In Progress": "bg-blue-500/10 text-blue-400",
    IN_PROGRESS: "bg-blue-500/10 text-blue-400",
    Completed: "bg-emerald-500/10 text-emerald-400",
    COMPLETED: "bg-emerald-500/10 text-emerald-400",
    Cancelled: "bg-red-500/10 text-red-500",
    CANCELLED: "bg-red-500/10 text-red-500",
};

export const OrderDetailsHeader = ({
    clientName = "N/A",
    clientId = "N/A",
    service = "N/A",
    status = "Pending",
    payment = "Paid",
    orderId = "N/A",
    amount = 0,
}: OrderDetailsHeaderProps) => (
    <div>
        <Link
            href="/admin-dashboard/orders"
            className="inline-flex items-center text-gray-400 hover:text-white text-sm mb-4 transition-colors gap-2"
        >
            <ArrowLeft className="h-4 w-4" />
            Back to Orders
        </Link>

        <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-lg p-6 flex justify-between flex-wrap gap-8 lg:gap-24">
            {/* Client */}
            <div className="flex flex-col">
                <p className="text-xs text-gray-400 mb-3">Client</p>
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
                        <User className="text-gray-300 h-4 w-4" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium text-sm leading-tight">{clientName}</h3>
                        <p className="text-[11px] text-gray-400">ID: {clientId}</p>
                    </div>
                </div>
            </div>

            {/* Service */}
            <div className="flex flex-col">
                <p className="text-xs text-gray-400 mb-3">Service</p>
                <div>
                    <h3 className="text-white font-medium text-sm leading-tight">{service}</h3>
                    <p className="text-[11px] text-gray-400">Priority: Medium</p>
                </div>
            </div>

            {/* Status */}
            <div className="flex flex-col">
                <p className="text-xs text-gray-400 mb-3">Status</p>
                <div>
                    <span className={`px-2.5 py-1 rounded text-xs font-semibold ${statusStyles[status] ?? statusStyles["Pending"]}`}>
                        {status}
                    </span>
                </div>
            </div>

            {/* Payment */}
            <div className="flex flex-col">
                <p className="text-xs text-gray-400 mb-3">Payment</p>
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div>
                        <h3 className="text-white font-medium text-sm leading-tight">{payment}</h3>
                        <p className="text-[11px] text-gray-400">${amount.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);