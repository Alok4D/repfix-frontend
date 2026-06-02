"use client";
import { motion } from "framer-motion";
import {
  CircleDollarSign,
  EyeOff,
  Globe,
  ShieldCheck,
} from "lucide-react";

export default function ReputationStatsSection() {
  return (
    <div className="bg-[#020817] py-16 md:py-24 px-5 sm:px-6 lg:px-8 text-white text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[24px] sm:text-[36px] md:text-[48px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white mb-6 max-w-4xl mx-auto">
          Why Professionals Choose{" "}
          <span className="text-[#319EF6]">RepFix.ai</span> for Online
          Reputation Management
        </h2> 
        <p className="text-[#B6C2D0] text-[15px] sm:text-[18px] mb-12 md:mb-20 leading-relaxed text-center max-w-3xl mx-auto px-2">
          Reputation services have existed for 15 years. Most still rely on
          manual labor, slow turnarounds, and opaque pricing. We built RepFix.ai
          to solve all three with AI — without compromising on the human
          oversight that makes removal requests successful.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8 mb-10 md:mb-16 text-left">
          {[
            {
              title: "Bank-Grade Security",
              desc: "AES-256 encryption at rest. TLS 1.3 in transit. Your data is never used for AI training. SOC 2 Type 1 in progress.",
              icon: ShieldCheck,
              linkText: "Read our security overview",
              linkUrl: "/security",
            },
            {
              title: "Truly Confidential",
              desc: "Zero data sharing with third parties. Per-user access controls inside our team. Your scans are visible only to you and assigned analysts working on your case.",
              icon: EyeOff,
              linkText: "Read our privacy policy",
              linkUrl: "/privacy",
            },
            {
              title: "Global Coverage, Real People",
              desc: "AI works 24/7 to scan the web. Our human analysts work across US, EU, and APAC time zones to file removal requests during each platform's optimal review window.",
              icon: Globe,
              linkText: "Meet the team",
              linkUrl: "/team",
            },
            {
              title: "Pay-Per-Result Pricing",
              desc: "We don't charge for unsuccessful removals. If a request fails, you receive a full refund — no questions, no friction. Aligned incentives mean we only file requests we believe will succeed.",
              icon: CircleDollarSign,
              linkText: "See pricing",
              linkUrl: "/pricing",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col bg-[linear-gradient(180deg,rgba(10,37,64,0.6)_0%,rgba(5,22,42,0.8)_100%)] p-6 md:p-8 rounded-2xl border border-[#12385D] hover:-translate-y-1.5 hover:border-[#319EF6]/50 hover:shadow-[0_10px_40px_rgba(49,158,246,0.1)] transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#319EF6]/10 rounded-xl flex items-center justify-center mb-6 shrink-0 border border-[#319EF6]/20">
                <item.icon className="w-6 h-6 text-[#319EF6]" />
              </div>
              <h3 className="text-[18px] sm:text-[20px] font-bold mb-3 text-white leading-tight">
                {item.title}
              </h3>
              <p className="text-[#B6C2D0] text-[14px] sm:text-[15px] leading-relaxed mb-6 grow">
                {item.desc}
              </p>

            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
