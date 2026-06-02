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
import { Eye, ArrowUp, ArrowDown, ArrowUpDown, MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";

const getStatusStyles = (status: string) => {
  const normalizedStatus = status.toUpperCase();
  switch (normalizedStatus) {
    case "PENDING":
      return "bg-orange-500/10 text-orange-500 border-orange-500/20";
    case "IN_PROGRESS":
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    case "COMPLETED":
      return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
    case "CANCELLED":
      return "bg-red-500/10 text-red-500 border-red-500/20";
    default:
      return "bg-gray-500/10 text-gray-400";
  }
};

const getPaymentStyles = (pay: string) => {
  const normalizedPay = pay.toUpperCase();
  if (normalizedPay === "PAID") return "text-emerald-500";
  if (normalizedPay === "UNPAID") return "text-red-500";
  if (normalizedPay === "REFUNDED") return "text-orange-500";
  return "text-gray-400";
};

interface OrderRow {
  id: string;      // mongo database id
  orderId: string; // human readable id (e.g. ORD-001)
  client: string;
  service: string;
  assigned: string;
  status: string;
  payment: string;
  unreadMessagesCount: number;
  date: string;
}

interface OrdersTableProps {
  items: OrderRow[];
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  onSort?: (field: string) => void;
}

export const OrdersTable = ({ items, sortBy, sortOrder, onSort }: OrdersTableProps) => {
  const router = useRouter();

  const handleSort = (field: string) => {
    if (onSort) onSort(field);
  };

  return (
    <div className="rounded-xl overflow-hidden border border-white/5 bg-[#1e293b]/20">
      <Table>
        <TableHeader className="bg-[#1e293b]/60">
          <TableRow className="border-none">
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Order ID
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Client
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Service
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Assigned To
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Status
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Messages
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Payment
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium">
              Date
            </TableHead>
            <TableHead className="py-5 px-6 text-gray-300 font-medium text-center">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((order, index) => (
            <TableRow
              key={index}
              className="border-b border-white/5 hover:bg-white/5"
            >
              <TableCell className="text-[#319EF6] px-6 font-medium whitespace-nowrap">{order.orderId}</TableCell>
              <TableCell className="py-5 px-6">{order.client}</TableCell>
              <TableCell className="max-w-[300px] min-w-[200px] py-5 px-6 truncate" title={order.service}>
                {order.service}
              </TableCell>
              <TableCell className="py-5 px-6">{order.assigned}</TableCell>
              <TableCell className="text-center py-5 px-6">
                <span
                  className={`px-3 py-1 rounded-full text-xs border ${getStatusStyles(order.status)}`}
                >
                  {order.status}
                </span>
              </TableCell>
              <TableCell className="text-center py-5 px-6">
                {order.unreadMessagesCount > 0 ? (
                  <div className="flex items-center justify-center gap-1.5 text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold w-fit mx-auto">
                    <MessageSquare size={12} />
                    <span>{order.unreadMessagesCount} New</span>
                  </div>
                ) : (
                  <span className="text-gray-600 text-xs">-</span>
                )}
              </TableCell>
              <TableCell
                className={`text-center font-medium py-5 px-6 ${getPaymentStyles(order.payment)}`}
              >
                {order.payment}
              </TableCell>
              <TableCell className="text-gray-400 py-5 px-6">
                {order.date}
              </TableCell>
              <TableCell className="text-center py-5 px-6">
                <Button
                  onClick={() =>
                    router.push(`/admin-dashboard/orders/${order.id}`)
                  }
                  size="icon"
                  variant="ghost"
                  className="h-10 w-10 text-[#319EF6] hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <Eye className="h-5! w-5! mx-auto" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
