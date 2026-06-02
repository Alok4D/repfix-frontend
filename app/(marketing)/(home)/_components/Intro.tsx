"use client";

import { Button } from "@/components/ui/button";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ActivityMarquee from "./ActivityMarquee";
import Header from "./Header";
import HeroBadge from "./HeroBadge";
import RaindropEffect from "./RaindropEffect";

const RepFixHero = () => {
  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* hero */}
      <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-blue-500/30 relative overflow-hidden">
        <Image
          src="/hero.svg"
          alt="Dashboard showing AI-powered online reputation analysis with safety score and risk indicators"
          fill
          draggable={false}
          className="object-cover object-center pointer-events-none select-none"
          priority
        />
        {/* Background Glow Effect */}
        {/* Background Glow Effect - Multiple layers for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.4)_0%,transparent_70%)]" />
        {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,_rgba(59,130,246,0.15)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,_rgba(59,130,246,0.15)_0%,_transparent_50%)]" /> */}

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[40px_40px]" />

        {/* Raindrop Effect */}
        <RaindropEffect />

        <Header />

        {/* Hero Content */}
        <main className="relative z-10 flex flex-col items-center pt-8 pb-20 xs:pt-12 xs:pb-24 md:pt-20 md:pb-40 px-4 sm:px-6">
          <div className="mb-6 xs:mb-8">
            <HeroBadge />
          </div>

          <h1 className="text-[1.85rem] xs:text-[2.25rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-center max-w-5xl leading-[1.2] tracking-tight mb-5 xs:mb-6 drop-shadow-2xl px-2 text-balance">
            Take Control of What People Find When They{" "}
            <span className="text-primary">Google You</span>
          </h1>

          <p className="text-gray-400 text-center max-w-3xl mb-8 xs:mb-10 text-[13px] xs:text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed px-4 opacity-90">
            RepFix.ai scans the open web for harmful content about you, scores
            your reputation risk, and helps you remove what shouldn&apos;t be
            there — all powered by AI, all in one dashboard.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 xs:gap-4 mb-12 xs:mb-16 w-full sm:w-auto px-4 sm:px-0">
            <Link
              href="/user-dashboard/reputation-analyze"
              className="w-full sm:w-auto"
            >
              <Button className="w-full sm:w-auto px-5 py-4 xs:px-6 xs:py-5 sm:px-8 sm:py-6 text-base sm:text-lg font-semibold group flex items-center justify-center shadow-[0_0_20px_rgba(49,158,246,0.2)] hover:shadow-[0_0_30px_rgba(49,158,246,0.4)] transition-all duration-300">
                Run a Free Reputation Scan{" "}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform size-5" />
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={() => scrollToSection("how-it-works")}
              className="w-full sm:w-auto px-5 py-4 xs:px-6 xs:py-5 sm:px-8 sm:py-6 text-base sm:text-lg font-semibold border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 backdrop-blur-md text-white group transition-all duration-300 cursor-pointer"
            >
              See How It Works{" "}
              <ArrowDown className="ml-2 group-hover:translate-y-1 transition-transform size-5" />
            </Button>
          </div>

          {/* Trust micro-bar */}
          <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-4 xs:gap-8 text-xs sm:text-sm md:text-base text-gray-400/80 border-t border-white/5 pt-8 w-full max-w-2xl">
            <span className="flex items-center gap-2">
              <Check className="text-primary size-3.5 sm:size-4" /> No credit
              card required
            </span>
            <span className="flex items-center gap-2">
              <Check className="text-primary size-3.5 sm:size-4" /> Results in
              60 seconds
            </span>
            <span className="flex items-center gap-2">
              <Check className="text-primary size-3.5 sm:size-4" />{" "}
              GDPR-compliant
            </span>
          </div>
        </main>
      </div>
      <div className="relative z-20 -mt-12 xs:-mt-16 md:-mt-20">
        <div className="bg-black/80 backdrop-blur-md py-8 xs:py-10 md:py-16">
          <h2 className="text-center text-lg xs:text-xl sm:text-2xl md:text-3xl font-bold text-gray-200 px-4 mb-8 md:mb-12">
            Coverage Across the Platforms That Shape Your{" "}
            <span className="text-primary">Reputation</span>
          </h2>
          <ActivityMarquee />
          <p className="text-center text-[10px] xs:text-xs text-gray-500/60 px-6 mt-4 max-w-4xl mx-auto leading-relaxed">
            Logos are trademarks of their respective owners. RepFix.ai is an
            independent service and is not affiliated with or endorsed by these
            platforms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RepFixHero;
