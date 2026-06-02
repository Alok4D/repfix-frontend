"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { TAdminUserPayment } from "@/lib/types/adminUser";

export function WalletLedger({ ledger }: { ledger: TAdminUserPayment[] }) {
    return (
        <div className="bg-[#0f172a] border border-slate-800 rounded-xl overflow-hidden mt-6 mb-10">
            <div className="p-5">
                <h3 className="text-2xl font-bold text-white">Wallet Ledger</h3>
            </div>
            <div className="overflow-x-auto px-5 pb-5">
                <Table>
                    <TableHeader className="bg-[#1e293b]/50">
                        <TableRow className="hover:bg-transparent border-slate-800">
                            <TableHead className="text-slate-400 font-medium py-4">Transaction ID</TableHead>
                            <TableHead className="text-slate-400 font-medium py-4">Gateway</TableHead>
                            <TableHead className="text-slate-400 font-medium py-4 text-center">Amount</TableHead>
                            <TableHead className="text-slate-400 font-medium py-4 text-center">Status</TableHead>
                            <TableHead className="text-slate-400 font-medium py-4">Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {(() => {
                            const paidLedger = ledger?.filter((txn) => txn.paymentStatus === "PAID") || [];
                            
                            if (paidLedger.length === 0) {
                                return (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-10 text-slate-500">
                                            No transactions found.
                                        </TableCell>
                                    </TableRow>
                                );
                            }

                            return paidLedger.map((txn, index) => {
                                const referenceId = txn.id || txn.orderId || `TXN-${index}`;
                                return (
                                    <TableRow key={referenceId} className="border-slate-800/50 hover:bg-slate-800/30">
                                        <TableCell className="text-blue-400 py-4 max-w-[200px] truncate text-xs font-mono">
                                            {txn.transactionId || "Verification Pending"}
                                        </TableCell>
                                        <TableCell className="text-slate-300 py-4 uppercase text-xs">
                                            {txn.gateway}
                                        </TableCell>
                                        <TableCell className={cn(
                                            "font-bold py-4 text-center tabular-nums",
                                            "text-emerald-400"
                                        )}>
                                            +${(txn.amount || 0).toFixed(2)}
                                        </TableCell>
                                        <TableCell className="py-4 text-center">
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-xs border capitalize",
                                                txn.paymentStatus === 'PAID' 
                                                    ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                                                    : "bg-amber-500/10 text-amber-500 border-amber-500/20"
                                            )}>
                                                {txn.paymentStatus}
                                            </span>
                                        </TableCell>
                                        <TableCell className="text-slate-300 py-4 text-xs">
                                            {new Date(txn.createdAt).toLocaleDateString()}
                                        </TableCell>
                                    </TableRow>
                                );
                            });
                        })()}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
