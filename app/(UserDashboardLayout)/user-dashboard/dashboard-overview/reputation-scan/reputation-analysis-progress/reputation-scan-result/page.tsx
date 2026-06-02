"use client";

import { Modal } from "@/components/common/Modal";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Copy,
  ExternalLink,
  Globe,
  Loader2,
  MessageSquare,
  Newspaper,
  Star,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

// --- Types & Data ---
interface Stage {
  id: number;
  title: string;
  icon: React.ElementType;
  threshold: number;
  details: string[];
}

interface ScanResult {
  id: string;
  type: string;
  sentiment: "Negative" | "Positive" | "Neutral";
  title: string;
  source: string;
  url: string;
  date: string;
  desc: string;
  flagReason: string;
}

const STAGES: Stage[] = [
  {
    id: 1,
    title: "Collecting search engine data",
    icon: Globe,
    threshold: 0,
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
    threshold: 25,
    details: ["TechCrunch: Feature found", "Forbes: Mention discovered"],
  },
  {
    id: 3,
    title: "Checking reviews",
    icon: Star,
    threshold: 50,
    details: ["Glassdoor: 4.2/5", "Trustpilot: Analyzed"],
  },
  {
    id: 4,
    title: "Analyzing sentiment",
    icon: MessageSquare,
    threshold: 75,
    details: ["Positive: 487", "Negative: 89"],
  },
];

const MOCK_RESULTS: ScanResult[] = [
  {
    id: "res_1",
    type: "News Article",
    sentiment: "Negative",
    title: "Company faces criticism over customer service practices",
    source: "newsdaily.com",
    url: "https://newsdaily.com/2024/company-criticism",
    date: "March 12, 2026",
    desc: "Multiple customers have come forward with complaints about the company's handling of service disputes...",
    flagReason:
      "Flagged due to strong negative sentiment and repeated mentions in a high-authority domain.",
  },
  {
    id: "res_2",
    type: "Business Listing",
    sentiment: "Positive",
    title: "Verified Business Profile: Tech Solutions Inc",
    source: "yellowpages.com",
    url: "https://yellowpages.com/business/profile",
    date: "Feb 18, 2026",
    desc: "Business listing contains updated contact information and positive community feedback.",
    flagReason:
      "Flagged due to outdated address information found in secondary records.",
  },
];

export default function ReputationScanResult() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ScanResult | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsComplete(true), 800); // Small delay for effect
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // --- Rendering Processing View ---
  if (!isComplete) {
    return (
      <div className="text-slate-300 flex flex-col items-center">
        <div className="w-full space-y-8">
          <header>
            <h1 className="text-xl md:text-2xl font-bold text-white">
              AI Reputation Analysis in Progress
            </h1>
            <p className="text-slate-500">
              Scanning multiple sources for your online footprint
            </p>
          </header>

          <div className="bg-[#161d2f] border border-slate-800 p-6 rounded-xl">
            <div className="flex justify-between mb-4">
              <span className="text-sm">Overall Progress</span>
              <span className="text-sky-500 font-bold">
                {Math.floor(progress)}%
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-sky-500 h-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="bg-[#161d2f]/50 border border-slate-800 rounded-xl p-8 space-y-8">
            {STAGES.map((stage, i) => {
              const active = progress >= stage.threshold;
              const done =
                i < STAGES.length - 1
                  ? progress >= STAGES[i + 1].threshold
                  : progress === 100;
              return (
                <div
                  key={stage.id}
                  className={`flex gap-6 relative transition-opacity ${active ? "opacity-100" : "opacity-20"}`}
                >
                  <div className="z-10 w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-500">
                    {done ? (
                      <CheckCircle2 size={20} />
                    ) : active ? (
                      <Loader2 size={20} className="animate-spin" />
                    ) : (
                      <stage.icon size={20} />
                    )}
                  </div>
                  <div>
                    <h3
                      className={`font-medium ${active ? "text-sky-400" : ""}`}
                    >
                      {stage.title}
                    </h3>
                    {active && (
                      <div className="mt-2 space-y-1">
                        {stage.details.map((d, idx) => (
                          <p key={idx} className="text-xs text-slate-500">
                            • {d}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- Rendering Results View ---
  return (
    <div className="text-slate-300">
      <div className="w-full space-y-8 animate-in fade-in zoom-in-95 duration-700">
        <header className="flex justify-between items-end border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">
              Reputation Scan Results
            </h1>
            <p className="text-slate-500 mt-1">
              Scan ID: abc123 | Scan Date: 17/02/2026
            </p>
          </div>
          <button className="bg-sky-500 hover:bg-sky-400 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-lg shadow-sky-500/20">
            Export Report
          </button>
        </header>

        <div className="grid gap-6">
          {MOCK_RESULTS.map((result, idx) => (
            <div
              key={idx}
              className="bg-[#161d2f] border border-slate-800 rounded-xl overflow-hidden shadow-xl"
            >
              <div className="p-6 space-y-4">
                {/* Tags */}
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-[10px] uppercase tracking-wider text-slate-300">
                    {result.type}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-wider border ${result.sentiment === "Negative" ? "bg-red-500/10 border-red-500/50 text-red-400" : "bg-green-500/10 border-green-500/50 text-green-400"}`}
                  >
                    {result.sentiment}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-white">
                    {result.title}
                  </h2>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span>Source: {result.source}</span>
                    <div className="flex items-center gap-1 text-sky-500 cursor-pointer hover:underline">
                      <span className="truncate max-w-50">{result.url}</span>
                      <Copy size={12} />
                      <ExternalLink size={12} />
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">
                    Published: {result.date}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-400">
                  {result.desc}
                </p>

                {/* Why Flagged Box */}
                <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="text-orange-500 shrink-0" size={18} />
                  <div className="text-xs">
                    <span className="font-bold text-orange-500 block mb-1">
                      Why Flagged
                    </span>
                    <p className="text-slate-400">{result.flagReason}</p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="bg-[#1e293b]/30 border-t border-slate-800 p-4 flex justify-between items-center">
                <Link
                  href={`/user-dashboard/dashboard-overview/reputation-scan/reputation-analysis-progress/reputation-scan-result/${result.id}`}
                >
                  <button className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-sky-400 transition-all">
                    Order Removal <ChevronRight size={16} />
                  </button>
                </Link>
                <button
                  onClick={() => {
                    setSelectedItem(result);
                    setIsDetailsOpen(true);
                  }}
                  className="text-sky-500 text-sm font-medium hover:underline"
                >
                  View Full Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Full Details Modal --- */}
      <Modal
        open={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        className="max-w-2xl bg-[#0b1220] border-slate-800 p-0 overflow-hidden"
      >
        <div className="p-8 space-y-8 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white">Full Details</h2>
            <button
              onClick={() => setIsDetailsOpen(false)}
              className="text-slate-400 hover:text-white transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Classification */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              Classification
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400 font-medium">
                  Content Type
                </span>
                <span className="px-3 py-1 bg-sky-500/10 border border-sky-500/50 text-sky-400 rounded-full text-xs font-semibold">
                  {selectedItem?.type || "News Article"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400 font-medium">
                  Sentiment
                </span>
                <span className="px-3 py-1 bg-red-500/10 border border-red-500/50 text-red-500 rounded-full text-xs font-semibold flex items-center gap-1">
                  <X size={12} className="stroke-3" />{" "}
                  {selectedItem?.sentiment || "Negative"}
                </span>
              </div>
            </div>
          </section>

          {/* Content Details */}
          <section className="space-y-6">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              Content Details
            </h3>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Page Title
              </p>
              <p className="text-sm text-slate-200 leading-relaxed font-medium">
                {selectedItem?.title ||
                  "Company faces criticism over customer service practices"}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Source Domain
              </p>
              <p className="text-sm text-slate-200 font-medium">
                {selectedItem?.source || "newsdaily.com"}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Full URL
              </p>
              <div className="flex items-center justify-between gap-4 p-3 bg-slate-900/50 border border-slate-800 rounded-lg group">
                <span className="text-xs text-sky-500 truncate">
                  {selectedItem?.url || "https://newsdaily.com/..."}
                </span>
                <Copy
                  size={14}
                  className="text-slate-500 group-hover:text-sky-500 cursor-pointer transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Publication Date
              </p>
              <p className="text-sm text-slate-200 font-medium">
                {selectedItem?.date || "March 12, 2024"}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Full Snippet
              </p>
              <p className="text-xs text-slate-400 leading-[1.6]">
                {selectedItem?.desc ||
                  "Multiple customers have come forward with complaints about the company's handling of service disputes, raising questions about their commitment to customer satisfaction..."}
              </p>
            </div>
          </section>

          {/* Scan Reference */}
          <section className="space-y-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              Scan Reference
            </h3>
            <div className="bg-orange-500/5 border border-orange-500/30 rounded-xl p-5">
              <p className="text-xs text-orange-400 leading-relaxed">
                {selectedItem?.flagReason ||
                  "Flagged due to strong negative sentiment and repeated mentions of customer complaints in a high-authority news domain."}
              </p>
            </div>
          </section>

          {/* Action */}
          <div className="pt-4 pb-2">
            <button className="w-full bg-sky-500 hover:bg-sky-400 text-white font-bold py-4 rounded-xl text-sm shadow-lg shadow-sky-500/30 transition-all active:scale-[0.98]">
              Download Report PDF
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
