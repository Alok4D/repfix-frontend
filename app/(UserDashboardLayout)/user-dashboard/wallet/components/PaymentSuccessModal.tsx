"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  transactionId: string;
  amount: string;
  balance: string;
}

const PaymentSuccessModal = ({
  isOpen,
  onClose,
  transactionId,
  amount,
  balance,
}: PaymentSuccessModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-2xl"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        className="relative w-full max-w-[450px] bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-10 text-center backdrop-blur-md"
      >
        <div className="mb-6 inline-flex p-4 bg-emerald-500/10 rounded-full">
          <CheckCircle2 className="text-emerald-500" size={40} />
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          Payment Successful!
        </h2>
        <p className="text-slate-400 text-sm mb-8 font-medium">
          Your wallet has been topped up
        </p>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 space-y-4 text-left">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-tight">
              Transaction ID
            </span>
            <span className="text-slate-300 font-mono font-medium">
              {transactionId}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-500 font-semibold uppercase tracking-tight">
              Amount Credited
            </span>
            <span className="text-emerald-500 font-bold">+{amount}</span>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-white/10 text-sm">
            <span className="text-slate-500 font-semibold uppercase tracking-tight">
              Updated Balance
            </span>
            <span className="text-white font-bold">{balance}</span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          Return to Wallet
        </button>
      </motion.div>
    </div>
  );
};

export default PaymentSuccessModal;
