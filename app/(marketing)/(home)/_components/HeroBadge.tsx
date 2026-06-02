"use client";

import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function HeroBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="inline-flex items-center gap-1.5 xs:gap-2 px-3 py-1 xs:px-4 xs:py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
    >
      <Sparkles className="size-3.5 xs:size-4 text-primary animate-pulse shrink-0" />
      <span className="text-white/90 text-xs sm:text-sm md:text-base font-semibold tracking-wide">
        AI-Powered Online Reputation Management
      </span>
    </motion.div>
  );
}
