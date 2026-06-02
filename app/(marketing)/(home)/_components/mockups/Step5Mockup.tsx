import { motion } from "framer-motion";
import { Paperclip, Send, User } from "lucide-react";

export function Step5Mockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-125 h-155 bg-[#111827] flex flex-col rounded-2xl border-2 border-[#319EF666] shadow-2xl overflow-hidden font-sans text-white"
    >
      {/* Chat Header */}
      <div className="p-6 pb-2">
        <h3 className="text-xl font-semibold text-white">Order Chat</h3>
        <p className="text-sm text-gray-500">Order #efined</p>
      </div>

      {/* Chat Area - Scrollbar Hidden */}
      <div
        className="flex-1 p-5 overflow-y-auto space-y-5 bg-transparent flex flex-col scrollbar-hide"
        style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
                    .scrollbar-hide::-webkit-scrollbar {
                        display: none;
                    }
                `,
          }}
        />

        {/* User Message (Sarah Mitchell) - Right Aligned */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-end space-y-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-300">
              Sarah Mitchell
            </span>
            <div className="w-8 h-8 rounded-full bg-[#1C2533] flex items-center justify-center border border-gray-700">
              <User className="w-4 h-4 text-orange-400" />
            </div>
          </div>
          <div className="bg-[#1C324A] text-gray-200 px-5 py-3 rounded-xl rounded-tr-none max-w-[80%] text-[13px] leading-relaxed shadow-sm">
            Thank you! Do you need any additional documentation from my side?
          </div>
          <span className="text-[11px] text-gray-500 mr-2">
            Feb 17, 2026 - 4:15 PM
          </span>
        </motion.div>

        {/* Support Message (Customer Care) - Left Aligned */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col items-start space-y-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1C2533] flex items-center justify-center border border-gray-700">
              <User className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-sm font-medium text-gray-300">
              Customer Care
            </span>
          </div>
          <div className="bg-[#1C2533] text-gray-300 px-5 py-4 rounded-xl rounded-tl-none max-w-[85%] text-[13px] leading-relaxed border border-gray-800 shadow-sm">
            Hello! I&apos;ve been assigned to your Article Removal case.
            I&apos;ve reviewed your submission and the supporting evidence looks
            strong. I&apos;ll be reaching out to the publisher today.
          </div>
          <span className="text-[11px] text-gray-500 ml-10">
            Feb 17, 2026 - 4:32 PM
          </span>
        </motion.div>

        {/* 3rd Message: Client Typing Indicator - Right Aligned */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-end space-y-2 pb-2"
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-300">
              Sarah Mitchell
            </span>
            <div className="w-8 h-8 rounded-full bg-[#1C2533] flex items-center justify-center border border-gray-700">
              <User className="w-4 h-4 text-orange-400" />
            </div>
          </div>
          <div className="bg-[#1C324A] border border-gray-700/50 rounded-2xl rounded-tr-sm px-4 py-3 flex gap-1.5 items-center h-9.5 shadow-sm">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
                delay: 0,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 bg-blue-300 rounded-full"
            />
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
                delay: 0.2,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 bg-blue-300 rounded-full"
            />
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 0.8,
                delay: 0.4,
                ease: "easeInOut",
              }}
              className="w-1.5 h-1.5 bg-blue-300 rounded-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Input Area */}
      <div className="p-6 pt-2 bg-transparent">
        <div className="flex items-center gap-3">
          <button className="text-gray-400 hover:text-white transition-colors">
            <Paperclip className="w-6 h-6 rotate-45" />
          </button>

          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full bg-[#1C2533] border border-gray-700 rounded-xl py-3.5 px-5 text-sm text-white focus:outline-none focus:border-blue-500/50 placeholder:text-gray-500"
            />
          </div>

          <button className="group p-3 bg-[#359CF5] hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-500/10 flex items-center justify-center hover:scale-105 active:scale-95">
            <Send className="w-5 h-5 fill-current group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
