import { motion } from "framer-motion";
import {
  Briefcase,
  Lightbulb,
  MapPin,
  ScanFace,
  Search,
  User,
  X,
} from "lucide-react";

export function Step2Mockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-125 bg-[#111827] rounded-2xl border-2 border-[#319EF666] shadow-2xl overflow-hidden p-8 text-white font-sans"
    >
      {/* Individual vs Business Toggle */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-[#1C2533] border border-gray-700 rounded-xl p-4 flex items-center gap-4 cursor-pointer">
          <div className="w-10 h-10 bg-[#0B111B] rounded-lg flex items-center justify-center">
            <User className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold">Individual</p>
            <p className="text-[11px] text-gray-500">
              Personal reputation scan
            </p>
          </div>
        </div>
        <div className="border border-blue-500/30 bg-transparent rounded-xl p-4 flex items-center gap-4 cursor-pointer">
          <div className="w-10 h-10 bg-[#0B111B] rounded-lg flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold">Business</p>
            <p className="text-[11px] text-gray-500">Company reputation scan</p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="space-y-4"
      >
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="block mb-1.5 text-xs text-gray-300 ml-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="e.g., John Davidson"
              className="w-full bg-[#1C2533] border border-gray-700 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* URL */}
        <div className="space-y-1.5">
          <label className="block mb-1.5 text-xs text-gray-300 ml-1">
            Enter your url <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="https://kafeel/facebook.com/"
              className="w-full bg-[#1C2533] border border-gray-700 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        {/* Keywords */}
        <div className="space-y-1.5">
          <label className="block mb-1.5 text-xs text-gray-300 ml-1">
            Additional Keywords
          </label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="e.g., CEO, Tech Entrepreneur, Startup"
              className="w-full bg-[#1C2533] border border-gray-700 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
          <p className="text-[10px] text-gray-500 ml-1">
            Add relevant terms to refine search results
          </p>
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <label className="block mb-1.5 text-xs text-gray-300 ml-1">
            Location (Optional)
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="e.g., San Francisco, CA"
              className="w-full bg-[#1C2533] border border-gray-700 rounded-xl py-3.5 pl-11 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>
      </motion.div>

      {/* Info Box */}
      <div className="mt-6 bg-[#1C2533] rounded-xl p-5 flex gap-4 border border-gray-800">
        <Lightbulb className="w-6 h-6 text-yellow-500 shrink-0" />
        <div>
          <h4 className="text-sm font-semibold mb-1">What happens next?</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            Our AI will scan thousands of online sources to analyze your
            reputation. This typically takes 3-5 minutes. You&apos;ll receive a
            comprehensive report with actionable insights and recommendations.
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-end gap-4">
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-xl border border-gray-700 text-sm font-medium hover:bg-gray-800 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <X className="w-4 h-4" />
          Cancel
        </button>
        <button className="group flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#359CF5] hover:bg-blue-500 text-white text-sm font-medium transition-all shadow-lg shadow-blue-500/10 hover:scale-[1.02] active:scale-[0.98]">
          <ScanFace className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          Start Reputation Scan
        </button>
      </div>
    </motion.div>
  );
}
