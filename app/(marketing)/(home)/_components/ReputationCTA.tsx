"use client";

import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const ReputationCTA = () => {
  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;
  const isAdmin = user?.role?.toLowerCase() === "admin";

  return (
    <section className="flex w-full justify-center bg-[#020817] px-3 py-12 md:px-8 lg:px-0  lg:py-10">
      <div className="relative w-full max-w-[1325px] rounded-md bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0)_100%)] p-px">
        {/* Inner card */}
        <div className="relative overflow-hidden rounded-[31px] bg-[linear-gradient(180deg,rgba(14,24,39,0.98)_0%,rgba(10,19,32,0.98)_100%)] px-5 py-14 text-center sm:px-10 sm:py-16 md:px-16 md:py-20 lg:px-20 lg:py-24">
          <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.18)_50%,rgba(255,255,255,0)_100%)] sm:inset-x-10 md:inset-x-16 lg:inset-x-20" />
          <div className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.12)_50%,rgba(255,255,255,0)_100%)] sm:inset-x-10 md:inset-x-16 lg:inset-x-20" />
          
          <h2
            className="mx-auto max-w-4xl text-[30px] font-bold leading-[1.1] tracking-tight text-white sm:text-[42px] md:text-[48px] lg:text-[54px]"
            style={{
              fontFamily: "var(--font-manrope), sans-serif",
            }}
          >
            Ready to Take Control of Your <br className="hidden sm:block" /> Online Reputation?
          </h2>

          <div className="mx-auto mt-6 max-w-3xl">
            <p className="text-[16px] leading-[1.6] text-[#A8B3C2] sm:text-[18px] md:text-[20px]">
              Run a free reputation scan in 60 seconds. No credit card. No commitment.
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B] sm:text-[16px]">
              See exactly what people find when they search your name — and what to do about it.
            </p>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link href={isAdmin ? "#" : "/login"} className="w-full sm:w-auto">
              <button
                disabled={isAdmin}
                className={`group flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-[16px] font-medium text-white transition-all duration-300 sm:w-auto ${
                  isAdmin 
                    ? "bg-gray-700 cursor-not-allowed opacity-60" 
                    : "bg-[#319EF6] hover:bg-[#1a8de0] hover:shadow-[0_12px_32px_rgba(49,158,246,0.35)]"
                }`}
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                }}
              >
                Run a Free Reputation Scan
                {!isAdmin && <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />}
              </button>
            </Link>

            <Link href="#contact" className="w-full sm:w-auto">
              <button
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-[16px] font-medium text-white transition-all duration-300 hover:bg-white/10 hover:border-white/20 sm:w-auto"
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                }}
              >
                Talk to a Specialist
              </button>
            </Link>
          </div>

          {/* Trust micro-bar */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-[12px] sm:text-[13px] text-[#7B8694] border-t border-white/5 pt-8">
            <div className="flex items-center gap-2">
              <Check className="size-4 text-[#319EF6]" strokeWidth={3} />
              <span>Free forever for the first scan</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4 text-[#319EF6]" strokeWidth={3} />
              <span>AES-256 encrypted, GDPR-compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="size-4 text-[#319EF6]" strokeWidth={3} />
              <span>Results in your inbox within 5 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReputationCTA;

