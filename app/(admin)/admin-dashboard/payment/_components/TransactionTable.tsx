"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

interface TransactionRow {
  id: string;
  transactionId: string;
  user: string;
  type: string;
  ref: string;
  amount: string;
  refundedAmount: string;
  refundStatus: string;
  status: string;
  date: string;
}

export const TransactionTable = ({ data }: { data: TransactionRow[] }) => {
  const router = useRouter();

  return (
    <div className="rounded-xl border border-white/5 bg-[#1e293b]/20 overflow-hidden shadow-2xl">
      <Table>
        <TableHeader className="bg-[#1e293b]/60 border-b border-white/5">
          <TableRow className="hover:bg-transparent border-none">
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Transaction ID
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Client Name
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Type
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Amount
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Refunded
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Refund Status
            </TableHead>
          
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Status
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-left">
              Date
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow
              key={item.id}
              className="border-white/5 hover:bg-white/5 transition-colors group"
            >
              <TableCell className="py-5 px-6 text-[#319EF6] font-normal text-base text-left">
                {item.transactionId}
              </TableCell>
              <TableCell className="py-5 px-6 text-gray-200 font-normal text-base text-left">
                {item.user}
              </TableCell>
              <TableCell className="py-5 px-6">
                <div className="flex flex-col justify-center items-center">
                  <span className="text-gray-300 text-base font-normal">
                    › {item.type}
                  </span>
                  <span className="text-center text-gray-400 text-xs font-normal">
                    Ref: {item.ref}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-gray-300 py-5 px-6 font-normal text-base text-left">
                {item.amount}
              </TableCell>
              <TableCell className="text-orange-400 py-5 px-6 font-normal text-base text-left">
                {item.refundedAmount}
              </TableCell>
              <TableCell className="py-5 px-6 text-left">
                {item.refundStatus !== "N/A" ? (
                  <span
                    className={`px-3 py-1 rounded-full font-normal text-sm border ${
                      item.refundStatus === "full"
                        ? "bg-red-500/10 text-red-500 border-red-500/20"
                        : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                    }`}
                  >
                    {item.refundStatus.charAt(0).toUpperCase() +
                      item.refundStatus.slice(1)}
                  </span>
                ) : (
                  <span className="text-gray-500 text-sm">No Refund</span>
                )}
              </TableCell>
              <TableCell className="py-5 px-6 text-left">
                <span
                  className={`px-3 py-1 rounded-full font-normal text-sm border ${
                    item.status === "Pending"
                      ? "bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20"
                      : item.status === "Completed"
                        ? "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20"
                        : item.status === "Failed" || item.status === "Refunded"
                          ? "bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20"
                          : "bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/20"
                  }`}
                >
                  {item.status}
                </span>
              </TableCell>
              <TableCell className="text-gray-300 py-5 px-6 font-normal text-base whitespace-nowrap text-left">
                {item.date}
              </TableCell>
              <TableCell className="py-5 px-6 text-center">
                <Button
                  variant="ghost"
                  onClick={() =>
                    router.push(`/admin-dashboard/payment/${item.id}`)
                  }
                  className="p-2 text-[#3b82f6] hover:bg-[#3b82f6]/10 rounded-lg transition-all"
                >
                  <Eye className="h-5! w-5!" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
