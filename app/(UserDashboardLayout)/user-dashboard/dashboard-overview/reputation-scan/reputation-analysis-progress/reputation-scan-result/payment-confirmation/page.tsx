"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle2, Wallet } from "lucide-react";
import OrderSuccessModal from "./components/OrderSuccessModal";

const PaymentConfirmation = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="w-full animate-in slide-in-from-bottom-6 duration-700">
        <button className="flex items-center gap-2 text-sky-500 text-xs font-bold mb-6 hover:text-sky-400 transition-colors"><ArrowLeft size={14} /> Back</button>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-8">Payment Confirmation</h1>

        <div className="bg-[#161d2f] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/5">
          <div className="p-10 flex flex-col items-center border-b border-slate-800/50 bg-gradient-to-b from-sky-500/5 to-transparent">
            <div className="w-12 h-12 bg-sky-500/10 rounded-xl flex items-center justify-center mb-4 border border-sky-500/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
              <Wallet className="text-sky-400" size={24} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-1">Article Removal</h2>
            <p className="text-xs text-slate-500">Review your order details and confirm payment</p>
          </div>

          <div className="p-8 space-y-6">
            {/* Order Summary */}
            <div className="bg-[#0b0f1a]/50 rounded-xl border border-slate-800 p-6 space-y-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Order Summary</p>
              <div className="flex justify-between text-xs font-medium"><span className="text-slate-400">Service</span><span className="text-sky-400">Article Removal</span></div>
              <div className="flex justify-between text-xs font-medium"><span className="text-slate-400">URL</span><span className="text-slate-500 italic">N/A</span></div>
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center"><span className="text-sm font-bold text-white">Total Price</span><span className="text-2xl font-bold text-sky-500">$350.00</span></div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#0b0f1a]/50 rounded-xl border border-slate-800 p-6 space-y-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Payment Method</p>
              <div className="flex justify-between text-xs text-slate-400"><span>Current Wallet Balance</span><span className="text-white">$1250.00</span></div>
              <div className="flex justify-between text-xs text-slate-400"><span>Service Cost</span><span className="text-white">-$350.00</span></div>
              <div className="pt-4 border-t border-slate-800 flex justify-between items-center"><span className="text-sm font-bold text-green-500">Remaining Balance</span><span className="text-xl font-bold text-green-500">$900.00</span></div>
            </div>

            <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4 flex gap-3 ring-1 ring-green-500/10">
              <CheckCircle2 className="text-green-500 shrink-0" size={18} />
              <div className="text-xs">
                <p className="font-bold text-green-500">Sufficient Balance</p>
                <p className="text-slate-400 mt-1 opacity-80">Your wallet has enough balance to complete this order.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <button className="py-3.5 rounded-xl border border-slate-800 font-bold text-sm text-slate-400 hover:bg-slate-800 transition-all">Cancel</button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="py-3.5 rounded-xl bg-sky-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(14,165,233,0.3)] hover:bg-sky-400 transition-all active:scale-95"
              >
                Confirm & Place Order
              </button>
            </div>

            <p className="text-[10px] text-center text-slate-500 px-10 leading-relaxed">
              By confirming this order, you agree to our <span className="text-sky-500 cursor-pointer">Terms of Service</span>. Completion times are estimates.
            </p>
          </div>
        </div>
      </div>
      <OrderSuccessModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default PaymentConfirmation;
