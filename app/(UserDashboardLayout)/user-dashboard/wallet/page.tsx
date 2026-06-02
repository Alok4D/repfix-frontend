"use client";

import { DashboardPagination } from "@/components/common/DashboardPagination";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Eye,
  RotateCcw,
  Search,
  TrendingDown,
  Wallet as WalletIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import InvoiceModal from "./components/InvoiceModal";
import PaymentSuccessModal from "./components/PaymentSuccessModal";
import RecentTransactions from "./components/RecentTransactions";
import TopUpModal from "./components/TopUpModal";
import { useGetMyPaymentsQuery, useLazyGetPaymentByIdQuery } from "@/lib/feature/payment/paymentApi";
import { Loader, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const ITEMS_PER_PAGE = 10;

interface WalletTransaction {
  id: string;
  dbId: string;
  type: string;
  orderId: string | null;
  category: string | null;
  date: string;
  time: string;
  amountRaw: number;
  amount: string;
  paymentMethod: string;
  status: string;
  isNegative: boolean;
  timestamp: number;
}

const WalletDashboard = () => {
  const { data, isLoading, isError } = useGetMyPaymentsQuery();
  const [view, setView] = useState<"dashboard" | "history">("dashboard");
  const [balance, setBalance] = useState(2450.0);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] =
    useState<WalletTransaction | null>(null);
  const [selectedInvoiceDetail, setSelectedInvoiceDetail] = useState<any>(null);
  const [lastTopUp, setLastTopUp] = useState({
    id: "",
    amount: "",
    balance: "",
  });
  const [getPaymentDetail, { isLoading: isFetchingInvoice }] = useLazyGetPaymentByIdQuery();
  const [fetchingId, setFetchingId] = useState<string | null>(null);

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Date");
  const [currentPage, setCurrentPage] = useState(1);

  const transactions: WalletTransaction[] = useMemo(() => {
    if (!data?.data) return [];
    return data.data.map((payment: any) => {
      const dateObj = new Date(payment.createdAt);
      const isRefund = payment.paymentStatus === 'REFUNDED';
      
      return {
        id: payment.transactionId || payment.id,
        dbId: payment.id,
        type: isRefund ? "Refund" : (payment.gateway === 'WALLET' ? "Wallet Payment" : "Payment"),
        orderId: payment.order?.orderId || null,
        category: payment.order?.serviceName || "Top-up",
        date: dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }),
        time: dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
        amountRaw: payment.amount,
        amount: `${isRefund ? '+' : '-'}$${payment.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        paymentMethod: payment.gateway === 'STRIPE' ? 'Credit Card' : payment.gateway === 'WALLET' ? 'Wallet' : payment.gateway || 'N/A',
        status: payment.paymentStatus === 'PAID' ? 'Completed' : payment.paymentStatus === 'REFUNDED' ? 'Refunded' : 'Pending',
        isNegative: !isRefund,
        timestamp: dateObj.getTime(),
      };
    });
  }, [data]);

  const totalStats = useMemo(() => ({
    paid: data?.meta?.totalPaidAmount || 0,
    refunded: data?.meta?.totalRefundedAmount || 0
  }), [data]);

  // Derived filtered and sorted transactions
  const processedTransactions = useMemo(() => {
    let result = [...transactions];

    // Search
    if (searchTerm) {
      result = result.filter(
        (tx) =>
          tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (tx.orderId &&
            tx.orderId.toLowerCase().includes(searchTerm.toLowerCase())),
      );
    }

    // Type Filter
    if (typeFilter !== "All") {
      result = result.filter(
        (tx) =>
          tx.type === typeFilter ||
          (tx.category &&
            tx.category.toLowerCase().includes(typeFilter.toLowerCase())),
      );
    }

    // Status Filter
    if (statusFilter !== "All") {
      result = result.filter((tx) => tx.status === statusFilter);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "Date") {
        return b.timestamp - a.timestamp;
      } else if (sortBy === "Amount") {
        return Math.abs(b.amountRaw) - Math.abs(a.amountRaw);
      }
      return 0;
    });

    return result;
  }, [transactions, searchTerm, typeFilter, statusFilter, sortBy]);

  // Pagination
  const totalPages = Math.ceil(processedTransactions.length / ITEMS_PER_PAGE);
  const displayedTransactions = processedTransactions.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleTopUpSuccess = (amount: number) => {
    const newId = Math.floor(
      Math.random() * 9000000000 + 1000000000,
    ).toString();
    const newBalance = balance + amount;
    const now = new Date();

    const newTransaction = {
      id: newId,
      type: "Top-up" as const,
      orderId: null,
      category: "Balance Add",
      date: now.toLocaleDateString("en-GB"),
      time: now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      amountRaw: amount,
      amount: `+$${amount.toFixed(2)}`,
      paymentMethod: "Credit Card (**** 4532)",
      status: "Completed" as const,
      isNegative: false,
      timestamp: now.getTime(),
    };

    // Transactions are now handled by the API
    setBalance(newBalance);
    setLastTopUp({
      id: newId,
      amount: `$${amount.toFixed(2)}`,
      balance: `$${newBalance.toFixed(2)}`,
    });
    setIsTopUpOpen(false);
    setIsSuccessOpen(true);
  };

  const handleViewInvoice = async (tx: WalletTransaction) => {
    try {
      setFetchingId(tx.dbId);
      const res = await getPaymentDetail(tx.dbId).unwrap();
      if (res.success) {
        setSelectedInvoice(tx);
        setSelectedInvoiceDetail(res.data);
        setIsInvoiceOpen(true);
      }
    } catch (error) {
      toast.error("Failed to load invoice details");
    } finally {
      setFetchingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-500">
          <Loader className="h-10 w-10 animate-spin text-blue-500" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Loading Wallet Data...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Failed to load wallet</h2>
        <p className="text-slate-500 font-medium text-sm">Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">
        <AnimatePresence mode="wait">
          {view === "dashboard" ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Dashboard Content */}
              {/* <div className="mb-8">
                <h1 className="text-2xl font-bold text-white mb-2">Wallet</h1>
                <p className="text-slate-400 text-sm font-medium">
                  Manage your account balance and transaction history
                </p>
              </div> */}

              {/* <div className="bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 shadow-sm">
                <div className="w-10 h-10 bg-[#334155]/50 border border-slate-700 rounded-lg flex items-center justify-center mb-6 text-slate-300">
                  <WalletIcon size={20} />
                </div>

                <div className="space-y-1 mb-8">
                  <p className="text-sm font-medium text-slate-200">
                    Current Wallet Balance
                  </p>
                  <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-none">
                    $
                    {balance.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </h2>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pt-2">
                    Last updated: Today, 10:25 AM
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setView("history")}
                    className="flex-1 bg-[#334155]/40 hover:bg-[#334155]/60 border border-slate-700 text-slate-200 py-3 rounded-lg text-sm font-bold transition-colors"
                  >
                    View Transactions
                  </button>
                  <button
                    onClick={() => setIsTopUpOpen(true)}
                    className="flex-1 bg-[#3b82f6] hover:bg-blue-600 text-white py-3 rounded-lg text-sm font-bold transition-shadow shadow-lg shadow-blue-500/20"
                  >
                    Top Up Wallet
                  </button>
                </div>
              </div> */}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 relative">
                  <div className="absolute top-6 right-6 p-2 bg-[#334155]/30 border border-slate-700 rounded-lg">
                    <TrendingDown size={18} className="text-blue-400" />
                  </div>
                  <p className="text-sm font-bold text-slate-200 mb-6 uppercase tracking-tight">
                    Total Spent
                  </p>
                  <div className="space-y-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      ${totalStats.paid.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">
                      Across all service orders
                    </p>
                  </div>
                </div>

                <div className="bg-[#1e293b]/40 border border-slate-800 rounded-xl p-6 relative">
                  <div className="absolute top-6 right-6 p-2 bg-[#334155]/30 border border-slate-700 rounded-lg">
                    <RotateCcw size={18} className="text-amber-500" />
                  </div>
                  <p className="text-sm font-bold text-slate-200 mb-6 uppercase tracking-tight">
                    Total Refunded
                  </p>
                  <div className="space-y-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      ${totalStats.refunded.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase">
                      Processed to source account
                    </p>
                  </div>
                </div>
              </div>

              <RecentTransactions
                transactions={transactions.slice(0, 5)}
                onViewAll={() => setView("history")}
                onViewInvoice={handleViewInvoice}
                isFetching={isFetchingInvoice}
                fetchingId={fetchingId}
              />
            </motion.div>
          ) : (
            <motion.div
              key="history"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
            

  {/* History Header */}
              <div className="flex justify-between items-end">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-2">
                    Transaction History
                  </h1>
                  <p className="text-slate-500 font-medium text-sm">
                    Complete record of all wallet transactions
                  </p>
                </div>
                <button
                  onClick={() => setView("dashboard")}
                  className="px-6 py-2.5 bg-[#1e293b]/40 hover:bg-[#1e293b]/60 border border-blue-500/30 text-blue-400 rounded-lg text-xs font-bold uppercase tracking-widest transition-all"
                >
                  Back to wallet
                </button>
              </div>

              {/* Filters Block */}
              <div className="bg-[#1e293b]/20 border border-slate-800/50 rounded-2xl p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      Search
                    </label>
                    <div className="relative">
                      <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600"
                        size={16}
                      />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                          setCurrentPage(1);
                        }}
                        placeholder="Search by Transaction ID or Order ID"
                        className="w-full bg-[#1e293b]/40 border border-slate-800 rounded-xl py-3 pl-12 pr-4 text-xs text-white focus:outline-none focus:border-blue-500/30"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      Type
                    </label>
                    <div className="relative">
                      <select
                        value={typeFilter}
                        onChange={(e) => {
                          setTypeFilter(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-[#1e293b]/40 border border-slate-800 rounded-xl py-3 px-4 text-xs text-slate-300 focus:outline-none appearance-none font-bold"
                      >
                        <option value="All">All Types</option>
                        <option value="Payment">Payment</option>
                        <option value="Top-up">Top-up</option>
                        <option value="Refund">Refund</option>
                        <option value="Article Removal">Article Removal</option>
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
                        size={16}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      Status
                    </label>
                    <div className="relative">
                      <select
                        value={statusFilter}
                        onChange={(e) => {
                          setStatusFilter(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="w-full bg-[#1e293b]/40 border border-slate-800 rounded-xl py-3 px-4 text-xs text-slate-300 focus:outline-none appearance-none font-bold"
                      >
                        <option value="All">All Statuses</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                        <option value="Failed">Failed</option>
                      </select>
                      <ChevronDown
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600"
                        size={16}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                    Showing {displayedTransactions.length} of{" "}
                    {processedTransactions.length} transactions
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                      Sort by:
                    </span>
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-[#1e293b]/40 border border-slate-800 rounded-lg py-1.5 pl-4 pr-8 text-[10px] text-white font-bold appearance-none uppercase tracking-widest"
                      >
                        <option value="Date">Date</option>
                        <option value="Amount">Amount</option>
                      </select>
                      <ChevronDown
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-600"
                        size={14}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Transactions Table */}
              <div className="bg-[#1e293b]/20 border border-slate-800/50 rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-white/2">
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Transaction ID
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Type
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Related Order
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Service Type
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-center">
                          Amount
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Payment Method
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-center">
                          Status
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest">
                          Date
                        </th>
                        <th className="p-5 font-bold text-slate-400 uppercase tracking-widest text-right">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {displayedTransactions.length > 0 ? (
                        displayedTransactions.map((tx) => (
                          <tr
                            key={tx.id}
                            className="hover:bg-white/1 transition-colors group"
                          >
                            <td className="p-5 font-mono font-medium text-slate-300">
                              {tx.id}
                            </td>
                            <td className="p-5 text-slate-300 font-bold">
                              {tx.type}
                            </td>
                            <td className="p-5 font-bold">
                              {tx.orderId ? (
                                <span className="text-blue-500 cursor-pointer hover:underline">
                                  {tx.orderId}
                                </span>
                              ) : (
                                <span className="text-slate-600">—</span>
                              )}
                            </td>
                            <td className="p-5 text-slate-400 font-bold">
                              {tx.category || "—"}
                            </td>
                            <td className="p-5 text-center font-bold">
                              <span
                                className={
                                  tx.isNegative
                                    ? "text-rose-500"
                                    : "text-emerald-500"
                                }
                              >
                                {tx.amount}
                              </span>
                            </td>
                            <td className="p-5 text-slate-400 font-bold">
                              {tx.paymentMethod}
                            </td>
                            <td className="p-5 text-center">
                              <span
                                className={`px-4 py-1.5 rounded-full font-bold uppercase tracking-tighter border ${
                                  tx.status === "Completed"
                                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                                    : tx.status === "Failed"
                                      ? "border-rose-500/30 bg-rose-500/10 text-rose-500"
                                      : "border-amber-500/30 bg-amber-500/10 text-amber-500"
                                }`}
                              >
                                {tx.status}
                              </span>
                            </td>
                            <td className="p-5">
                              <div className="space-y-0.5 font-bold">
                                <p className="text-slate-300">{tx.date}</p>
                                <p className="text-slate-600 text-[10px]">
                                  {tx.time}
                                </p>
                              </div>
                            </td>
                            <td className="p-5 text-right">
                              <button
                                onClick={() => handleViewInvoice(tx)}
                                disabled={isFetchingInvoice && fetchingId === tx.dbId}
                                className="flex items-center gap-1.5 text-blue-500 font-bold hover:underline transition-all justify-end w-full disabled:opacity-50"
                              >
                                {isFetchingInvoice && fetchingId === tx.dbId ? (
                                  <Loader className="h-4 w-4 animate-spin" />
                                ) : (
                                  <Eye size={16} />
                                )}
                                Invoice
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={9}
                            className="p-10 text-center text-slate-500 font-bold uppercase tracking-widest"
                          >
                            No transactions found matching your filters
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination */}
              <DashboardPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                className="pt-4"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals */}
        <TopUpModal
          isOpen={isTopUpOpen}
          onClose={() => setIsTopUpOpen(false)}
          onSuccess={handleTopUpSuccess}
        />
        <PaymentSuccessModal
          isOpen={isSuccessOpen}
          onClose={() => setIsSuccessOpen(false)}
          transactionId={lastTopUp.id}
          amount={lastTopUp.amount}
          balance={lastTopUp.balance}
        />
        {selectedInvoice && (
          <InvoiceModal
            isOpen={isInvoiceOpen}
            onClose={() => {
              setIsInvoiceOpen(false);
              setSelectedInvoiceDetail(null);
            }}
            invoice={selectedInvoiceDetail}
          />
        )}
      </div>
    </div>
  );
};

export default WalletDashboard;
