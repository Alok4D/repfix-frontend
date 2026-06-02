import { motion } from "framer-motion";
import { CheckCircle2, Clock, Loader2 } from "lucide-react";

export function Step4Mockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-125 bg-[#111827] rounded-xl border-2 border-[#319EF666] shadow-2xl p-8 text-white font-sans"
    >
      {/* Header Section */}
      <div className="flex items-center gap-3 mb-10">
        <Clock className="w-6 h-6 text-blue-500" />
        <h3 className="text-xl font-semibold">Order Timeline</h3>
      </div>

      {/* Timeline Container */}
      <div className="relative space-y-0">
        {/* 1. Order Placed - Completed */}
        <div className="relative pl-12 pb-12">
          {/* Vertical Line */}
          <div className="absolute left-4.75 top-10 bottom-0 w-0.5 bg-gray-700"></div>

          {/* Status Icon */}
          <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          </div>

          <div className="space-y-1.5">
            <h4 className="text-lg font-medium text-gray-200">Order Placed</h4>
            <p className="text-sm text-gray-500">Feb 17, 2026 - 2:30 PM</p>
          </div>
        </div>

        {/* 2. Assigned to Employee - Completed */}
        <div className="relative pl-12 pb-12">
          {/* Vertical Line */}
          <div className="absolute left-4.75 top-10 bottom-0 w-0.5 bg-gray-700"></div>

          <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/30">
            <CheckCircle2 className="w-6 h-6 text-green-500" />
          </div>

          <div className="space-y-1.5">
            <h4 className="text-lg font-medium text-gray-200">
              Assigned to Employee
            </h4>
            <p className="text-sm text-gray-500">Feb 17, 2026 - 3:15 PM</p>
          </div>
        </div>

        {/* 3. In Review - Current Status */}
        <div className="relative pl-12 pb-12">
          {/* Vertical Line */}
          <div className="absolute left-4.75 top-10 bottom-0 w-0.5 bg-gray-700"></div>

          <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center border border-orange-500/30">
            <Clock className="w-6 h-6 text-orange-500" />
          </div>

          <div className="flex items-start justify-between">
            <div className="space-y-1.5">
              <h4 className="text-lg font-medium text-gray-200">In Review</h4>
              <p className="text-sm text-gray-500">Feb 17, 2026 - 4:00 PM</p>
              <p className="text-sm text-blue-500 font-medium mt-2">
                Currently in progress...
              </p>
            </div>
            <span className="bg-[#1E3A5F] text-[#359CF5] text-xs font-semibold px-4 py-1.5 rounded-lg border border-blue-500/20">
              Current
            </span>
          </div>
        </div>

        {/* 4. In Progress - Pending */}
        <div className="relative pl-12 pb-12">
          {/* Vertical Line */}
          <div className="absolute left-4.75 top-10 bottom-0 w-0.5 bg-gray-700"></div>

          <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1C2533] flex items-center justify-center border border-gray-800">
            <Loader2 className="w-6 h-6 text-gray-600 animate-spin" />
          </div>

          <div className="pt-1.5">
            <h4 className="text-lg font-medium text-gray-500">In Progress</h4>
          </div>
        </div>

        {/* 5. Completed - Pending */}
        <div className="relative pl-12">
          <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-[#1C2533] flex items-center justify-center border border-gray-800">
            <Loader2 className="w-6 h-6 text-gray-600 animate-spin" />
          </div>

          <div className="pt-1.5">
            <h4 className="text-lg font-medium text-gray-500">Completed</h4>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
