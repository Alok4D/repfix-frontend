import { Eye, Loader, PlusCircle, RotateCcw, TrendingDown } from "lucide-react";

interface WalletTransaction {
  id: string;
  dbId: string;
  type: string;
  orderId: string | null;
  category: string | null;
  status: string;
  date: string;
  time: string;
  amountRaw: number;
  amount: string;
  paymentMethod: string;
  isNegative: boolean;
  timestamp: number;
}

interface RecentTransactionsProps {
  transactions: WalletTransaction[];
  onViewAll: () => void;
  onViewInvoice: (transaction: WalletTransaction) => void;
  isFetching?: boolean;
  fetchingId?: string | null;
}

const RecentTransactions = ({
  transactions,
  onViewAll,
  onViewInvoice,
  isFetching,
  fetchingId,
}: RecentTransactionsProps) => {
  return (
    <div className="bg-[#1e293b]/30 border border-slate-800/50 rounded-2xl overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b border-slate-800 bg-white/[0.02]">
        <h2 className="text-xl font-bold text-white">Transaction History</h2>
      
      </div>

      {/* Transaction Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-white/[0.01]">
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">Transaction ID</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">Type</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-center">Related Order</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">Service Type</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-center">Amount</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">Payment Method</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">Date</th>
              <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-white/1 transition-colors group">
                <td className="p-5 font-mono font-medium text-slate-300">{tx.id}</td>
                <td className="p-5 text-slate-300 font-bold">{tx.type}</td>
                <td className="p-5 text-center font-bold">
                  {tx.orderId ? (
                    <span className="text-blue-500 cursor-pointer hover:underline">#{tx.orderId}</span>
                  ) : (
                    <span className="text-slate-600">—</span>
                  )}
                </td>
                <td className="p-5 text-slate-400 font-bold">{tx.category || "—"}</td>
                <td className="p-5 text-center font-bold">
                  <span className={tx.isNegative ? "text-rose-500" : "text-emerald-500"}>
                    {tx.amount}
                  </span>
                </td>
                <td className="p-5 text-slate-400 font-bold">{tx.paymentMethod}</td>
                <td className="p-5 text-center">
                  <span className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-tighter border ${
                    tx.status === "Completed"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                      : tx.status === "Failed"
                        ? "border-rose-500/30 bg-rose-500/10 text-rose-500"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-500"
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className="p-5">
                  <div className="space-y-0.5 font-bold">
                    <p className="text-slate-300">{tx.date}</p>
                    <p className="text-slate-600 text-[10px]">{tx.time}</p>
                  </div>
                </td>
                <td className="p-5 text-right">
                  <button 
                    onClick={() => onViewInvoice(tx)}
                    disabled={isFetching && fetchingId === tx.dbId}
                    className="flex items-center gap-1.5 text-blue-500 font-bold hover:underline transition-all justify-end w-full disabled:opacity-50"
                  >
                    {isFetching && fetchingId === tx.dbId ? (
                      <Loader className="h-4 w-4 animate-spin" />
                    ) : (
                      <Eye size={16} />
                    )}
                    Invoice
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
