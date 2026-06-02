import { motion } from "framer-motion";
import { AlertCircle, ChevronRight, Copy, ExternalLink, X } from "lucide-react";

export function Step3Mockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-132.5 bg-[#111827] rounded-3xl border-2 border-[#319EF666] shadow-2xl overflow-hidden flex flex-col text-white font-sans"
    >
      {/* Header Tags */}
      <div className="p-6 pb-4 flex gap-3 border-b border-blue-500/20">
        <div className="px-4 py-1.5 rounded-full border border-blue-500/50 bg-blue-500/5 text-blue-400 text-sm font-medium">
          News Article
        </div>
        <div className="px-4 py-1.5 rounded-full border border-red-500/40 bg-red-500/5 text-red-500 text-sm font-medium flex items-center gap-2">
          <X className="w-4 h-4" />
          Negative
        </div>
      </div>

      {/* Content Body */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className="p-6 space-y-5"
      >
        <h2 className="text-xl font-bold leading-tight">
          Company faces criticism over customer service practices
        </h2>

        <div className="space-y-4">
          <p className="text-gray-400 text-sm">Source: newsdaily.com</p>

          <div className="flex items-center justify-between bg-transparent py-1">
            <span className="text-gray-300 text-sm truncate pr-4">
              https://newsdaily.com/2024/company-criticism-customer-service
            </span>
            <div className="flex gap-4 shrink-0">
              <Copy className="w-5 h-5 text-blue-400 cursor-pointer hover:text-blue-300 transition-colors" />
              <ExternalLink className="w-5 h-5 text-blue-400 cursor-pointer hover:text-blue-300 transition-colors" />
            </div>
          </div>

          <p className="text-gray-400 text-sm font-medium">
            Published: March 12, 2026
          </p>
        </div>

        <p className="text-gray-300 text-[15px] leading-relaxed">
          Multiple customers have come forward with complaints about the
          company&apos;s handling of service disputes, raising questions about
          their commitment to customer satisfaction...
        </p>

        {/* Why Flagged Box */}
        <div className="bg-[#1C2533]/30 border border-orange-500/50 rounded-xl p-6 flex gap-4">
          <AlertCircle className="w-6 h-6 text-orange-500 shrink-0 mt-1" />
          <div className="space-y-2">
            <h4 className="text-orange-500 font-semibold text-lg">
              Why Flagged
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Flagged due to strong negative sentiment and repeated mentions of
              customer complaints in a high-authority news domain.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Footer Actions */}
      <motion.div className="p-8 pt-0 mt-auto border-t border-gray-800/50 flex items-center justify-between">
        <button className="group flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#359CF5] hover:bg-blue-500 text-white text-md font-semibold transition-all shadow-lg shadow-blue-500/10 hover:scale-[1.02] active:scale-[0.98]">
          Order Removal
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        <button className="text-[#359CF5] hover:text-blue-400 font-semibold text-lg transition-colors">
          View Full Details
        </button>
      </motion.div>
    </motion.div>
  );
}
