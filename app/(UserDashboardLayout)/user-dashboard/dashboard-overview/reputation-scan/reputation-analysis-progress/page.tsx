"use client";

import {
  CheckCircle2,
  Globe,
  Loader2,
  MessageSquare,
  Newspaper,
  Star,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Data structure to manage the stages and their trigger points
const STAGES = [
  {
    id: 1,
    title: "Collecting search engine data",
    icon: Globe,
    threshold: 0, // Starts immediately
    details: [
      "Google: Found 1,247 results",
      "Bing: Found 892 results",
      "DuckDuckGo: Found 534 results",
    ],
  },
  {
    id: 2,
    title: "Scanning news sources",
    icon: Newspaper,
    threshold: 20, // Opens when progress > 20%
    details: [
      "TechCrunch: 'Innovator of the Year' feature",
      "Forbes: Leadership profile discovered",
      "Business Insider: 3 mentions found",
    ],
  },
  {
    id: 3,
    title: "Checking reviews",
    icon: Star,
    threshold: 40,
    details: [
      "Glassdoor: Company rating 4.2/5",
      "Trustpilot: 89 reviews analyzed",
      "Google Reviews: Aggregating feedback",
    ],
  },
  {
    id: 4,
    title: "Analyzing sentiment",
    icon: MessageSquare,
    threshold: 60,
    details: [
      "Positive mentions: 487",
      "Neutral mentions: 234",
      "Negative mentions: 89",
    ],
  },
  {
    id: 5,
    title: "Detecting harmful content",
    icon: Globe,
    threshold: 80,
    details: [
      "Scanning negative articles...",
      "Checking complaint boards...",
      "Analyzing risk factors...",
    ],
  },
  {
    id: 6,
    title: "Generating AI summary",
    icon: TrendingUp,
    threshold: 95,
    details: [
      "Processing reputation score...",
      "Identifying key trends...",
      "Generating recommendations...",
    ],
  },
];

const ReputationAnalysisProgress = () => {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Small random increments to look natural
        const diff = Math.random() * 5;
        return Math.min(oldProgress + diff, 100);
      });
    }, 800);

    return () => clearInterval(timer);
  }, []);

  // ✅ REDIRECT WHEN PROGRESS COMPLETE
  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        router.replace(
          "/user-dashboard/dashboard-overview/reputation-scan/reputation-analysis-progress/reputation-scan-result",
        );
      }, 1000); // optional 1 sec delay

      return () => clearTimeout(timeout);
    }
  }, [progress, router]);

  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-white">
            AI Reputation Analysis in Progress
          </h1>
          <p className="text-slate-500 text-sm">
            Scanning multiple sources and analyzing your online reputation
          </p>
        </div>

        {/* Progress Card */}
        <div className="bg-[#161d2f] border border-slate-800 rounded-xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium">Overall Progress</span>
            <span className="text-xl font-bold text-white tracking-tighter">
              {Math.floor(progress)}%
            </span>
          </div>
          <div className="w-full bg-[#1e293b] h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-sky-500 h-full rounded-full transition-all duration-700 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="mt-4 text-[11px] text-slate-500">
            This process typically takes 3-5 minutes. Please do not close this
            window.
          </p>
        </div>

        {/* Processing Stages Container */}
        <div className="bg-[#161d2f]/50 border border-slate-800 rounded-xl p-8">
          <h2 className="text-white font-medium mb-8">Processing Stages</h2>

          <div className="space-y-0 relative">
            {STAGES.map((stage, index) => {
              const isStarted = progress >= stage.threshold;
              const isCompleted =
                index < STAGES.length - 1
                  ? progress >= STAGES[index + 1].threshold
                  : progress === 100;
              const isActive = isStarted && !isCompleted;

              return (
                <div
                  key={stage.id}
                  className={`relative flex gap-6 pb-10 last:pb-0 transition-opacity duration-500 ${isStarted ? "opacity-100" : "opacity-30"}`}
                >
                  {/* Vertical Line Connector */}
                  {index !== STAGES.length - 1 && (
                    <div className="absolute left-4.75 top-10 bottom-0 w-[1.5px] bg-slate-800">
                      {isCompleted && (
                        <div className="absolute inset-0 bg-sky-500/50 w-full" />
                      )}
                    </div>
                  )}

                  {/* Icon Logic */}
                  <div className="relative z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-500 ${
                        isCompleted
                          ? "bg-sky-500/10 border-sky-500 text-sky-500"
                          : isActive
                            ? "bg-sky-500/10 border-sky-500 text-sky-500"
                            : "bg-slate-800 border-slate-700 text-slate-500"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 size={18} />
                      ) : isActive ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <stage.icon size={18} />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3
                      className={`font-medium transition-colors ${isStarted ? "text-sky-400" : "text-slate-500"}`}
                    >
                      {stage.title}
                    </h3>

                    {/* Expandable Details (only if stage has started) */}
                    {isStarted && (
                      <div className="mt-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-700">
                        {stage.details.map((detail, dIdx) => (
                          <div
                            key={dIdx}
                            className="bg-[#1e293b]/40 border border-slate-800/50 p-3 rounded-lg flex items-center gap-3"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-sky-500 shadow-[0_0_5px_rgba(14,165,233,0.8)]" />
                            <p className="text-xs text-slate-400">{detail}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Info Box */}
        <div className="bg-sky-500/5 border border-sky-500/20 rounded-xl p-5 flex gap-4">
          <div className="text-sky-500 shrink-0">
            <TrendingUp size={20} />
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-sky-400">
              Advanced AI Analysis
            </h4>
            <p className="text-[12px] text-slate-400 leading-relaxed">
              Our proprietary AI engine is analyzing thousands of data points
              across news articles, reviews, social media, and public records.
              We&apos;re identifying sentiment patterns, flagging potential
              risks, and preparing actionable recommendations for reputation
              management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReputationAnalysisProgress;
