"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="min-h-screen bg-[#0b1220] flex items-center justify-center p-4 md:p-8">


      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl relative"
      >
        <div className="bg-[#161d2f]/80 backdrop-blur-xl border border-white/10 rounded-md overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
          {/* Top Decorative Bar */}
          <div className="h-2 bg-linear-to-r from-emerald-500 to-blue-500" />
          
          <div className="p-8 md:p-12">
            <div className="text-center space-y-6">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mx-auto w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center relative"
              >
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping opacity-20" />
                <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              </motion.div>

              <div className="space-y-2">
                <h1 className="text-3xl md:text-4xl font-medium text-white tracking-tight uppercase">
                  Payment Successful
                </h1>
                <p className="text-slate-400 font-medium">
                  Your transaction has been processed successfully.
                </p>
              </div>

              <div className="bg-[#0b1220]/50 rounded-3xl p-6 border border-white/5 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Session ID</span>
                  <span className="text-slate-300 font-mono text-[11px] truncate max-w-[200px]">{sessionId || "N/A"}</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Status</span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-black uppercase tracking-widest">Confirmed</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <Link
                  href="/user-dashboard/orders"
                  className="flex items-center justify-center rounded-lg bg-[#3da2ff] px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#49a9ff]"
                >
                  Go to Order Details
                </Link>
                <Link
                  href="/user-dashboard/dashboard-overview"
                  className="flex items-center justify-center rounded-lg border border-sky-500/50 bg-sky-500/5 px-4 py-3.5 text-sm font-medium text-sky-400 transition-colors hover:bg-sky-500/10"
                >
                  Return to Dashboard
                </Link>
              </div>
            </div>
          </div>

     
        </div>
      </motion.div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0b1220] flex items-center justify-center"><CheckCircle2 className="animate-pulse text-emerald-500 w-12 h-12" /></div>}>
      <SuccessContent />
    </Suspense>
  );
}
