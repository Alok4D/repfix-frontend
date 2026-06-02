"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ShieldAlert, Send, FileText, BarChart, CheckCircle2, AlertCircle, Info, ExternalLink, Loader, Share2, Download } from "lucide-react";
import { toast } from "sonner";
import { useRef, useState } from "react";
import { ShareCard } from "./ShareCard";

interface ReportSource {
  url: string;
  title: string;
  relevance: string;
}

interface ReportTheme {
  label: string;
  sentiment: string;
  summary: string;
  supporting_evidence?: string[];
}

interface ReputationReport {
  subject: string;
  reputation_score: number;
  verdict: string;
  confidence: number;
  strengths: string[];
  risks: string[];
  recommendations: string[];
  model_notes: string;
  themes?: ReportTheme[];
  sources?: ReportSource[];
}

interface FinalReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: ReputationReport;
  onSave?: () => void;
  isSaving?: boolean;
  showSaveButton?: boolean;
  isLocked?: boolean; // Add this prop
  onUnlock?: () => void; // Callback for signup/unlock
}

export function FinalReportModal({
  isOpen,
  onClose,
  report,
  onSave,
  isSaving = false,
  showSaveButton = true,
  isLocked = false,
  onUnlock,
}: FinalReportModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSharing, setIsSharing] = useState(false);

  // Helper to scramble text for locked state
  const protectText = (text: string, isSensitive = true) => {
    if (!isLocked || !text) return text;
    if (!isSensitive) return text;
    // Replace letters with scrambled characters to prevent inspection leaks
    return text.split('').map((char, i) => (char === ' ' ? ' ' : i % 3 === 0 ? '█' : 'x')).join('').substring(0, 300) + "...";
  };

  if (!isOpen || !report) return null;

  const scoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const scoreBg = (score: number) => {
    if (score >= 80) return "bg-green-500/10 border-green-500/20 text-green-500";
    if (score >= 50) return "bg-yellow-500/10 border-yellow-500/20 text-yellow-500";
    return "bg-red-500/10 border-red-500/20 text-red-500";
  };

  const sentimentColor = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case "positive": return "text-green-400 bg-green-400/10";
      case "negative": return "text-red-400 bg-red-400/10";
      default: return "text-slate-400 bg-slate-400/10";
    }
  };

  const getHostname = (url: string) => {
    try {
      if (!url) return "Source";
      return new URL(url).hostname;
    } catch (e) {
      return url || "Source";
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    const toastId = toast.loading("Generating your share card...");

    try {
      // Convert logo to base64 for reliable SVG rendering
      const logoUrl = "/images/header-image/Gemini_Generated_Image_q7wpcvq7wpcvq7wp-Photoroom 1.png";
      let logoBase64 = "";
      try {
        const response = await fetch(logoUrl);
        const blob = await response.blob();
        logoBase64 = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      } catch (e) {
        console.error("Logo loading failed", e);
      }

      // Create SVG for the card matching user's requested design
      const svgString = `
        <svg width="1000" height="1000" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <rect width="1000" height="1000" fill="#0b1220" />
          
          <!-- Background Glows -->
          <defs>
            <radialGradient id="glow1" cx="0" cy="0" r="1">
              <stop offset="0%" style="stop-color:#3da2ff;stop-opacity:0.15" />
              <stop offset="100%" style="stop-color:#3da2ff;stop-opacity:0" />
            </radialGradient>
            <radialGradient id="glow2" cx="0" cy="0" r="1">
              <stop offset="0%" style="stop-color:#9333ea;stop-opacity:0.1" />
              <stop offset="100%" style="stop-color:#9333ea;stop-opacity:0" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="600" fill="url(#glow1)" />
          <circle cx="800" cy="800" r="600" fill="url(#glow2)" />
          
          <!-- Border: Top/Bottom Solid, Left/Right Dashed -->
          <line x1="50" y1="50" x2="950" y2="50" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
          <line x1="50" y1="950" x2="950" y2="950" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
          <line x1="50" y1="50" x2="50" y2="950" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-dasharray="15,15" />
          <line x1="950" y1="50" x2="950" y2="950" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-dasharray="15,15" />

          <!-- Logo -->
          <g transform="translate(500, 150)">
            ${logoBase64 ? `<image href="${logoBase64}" x="-75" y="-75" width="150" height="150" />` : `
              <rect x="-30" y="-30" width="60" height="60" rx="12" fill="rgba(61, 162, 255, 0.2)" stroke="rgba(61, 162, 255, 0.3)" stroke-width="2" />
              <path d="M-10 -2 L-2 6 L12 -8" stroke="#3da2ff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
            `}
          </g>

          <!-- Main Content -->
          <g transform="translate(500, 450)">
            <text font-family="Inter, sans-serif" font-size="28" font-weight="500" fill="#94a3b8" text-anchor="middle">My Online Reputation Score</text>
            
            <g transform="translate(0, 150)">
              <text font-family="Inter, sans-serif" font-size="160" font-weight="700" fill="#ffffff" text-anchor="middle">${report.reputation_score || 0}</text>
              <text x="110" y="-10" font-family="Inter, sans-serif" font-size="42" font-weight="600" fill="#3da2ff" text-anchor="start">/ 100</text>
            </g>

            <text y="280" font-family="Inter, sans-serif" font-size="32" font-weight="500" fill="#3da2ff" text-anchor="middle">Better than ${Math.floor(((report.reputation_score || 0) / 100) * 90)}% of profiles</text>
          </g>

          <!-- Footer -->
          <g transform="translate(500, 850)">
            <line x1="-300" y1="-50" x2="300" y2="-50" stroke="rgba(255,255,255,0.05)" stroke-width="2" />
            <text font-family="Inter, sans-serif" font-size="24" font-weight="500" fill="#64748b" text-anchor="middle">Get yours: <tspan fill="#3da2ff">repfix.ai</tspan></text>
          </g>
        </svg>
      `;

      const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = url;
      
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const canvas = document.createElement("canvas");
      canvas.width = 1000; // High resolution
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");
      
      ctx.drawImage(img, 0, 0, 1000, 1000);
      const dataUrl = canvas.toDataURL("image/png");
      const pngBlob = await (await fetch(dataUrl)).blob();
      const file = new File([pngBlob], `reputation-report-${report.subject}.png`, { type: "image/png" });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Reputation Report: ${report.subject}`,
          text: `Check out my reputation score on RepFix!`,
        });
        toast.success("Shared successfully!", { id: toastId });
      } else {
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `reputation-report-${report.subject}.png`;
        link.click();
        toast.success("Card downloaded! Ready to share.", { id: toastId });
      }

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error sharing:", err);
      toast.error("Failed to generate share card.", { id: toastId });
    } finally {
      setIsSharing(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-start justify-center p-4 md:p-8 md:pt-24 md:pl-[280px] overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          className="bg-[#0b1220] border border-white/10 rounded-md w-full max-w-6xl h-[85vh] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] relative overflow-hidden flex flex-col"
        >
          {/* Header Glow */}
          <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="flex items-center justify-between p-8 border-b border-white/5 shrink-0 bg-[#0b1220]/50 backdrop-blur-xs relative z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-md bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <ShieldCheck className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">Reputation Reputation Report</h2>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-0.5">Subject: {report.subject}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-3 rounded-md hover:bg-white/5 text-slate-400 transition-colors"
            >
              <Send className="w-5 h-5 rotate-45" /> {/* Close-like icon */}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-10">
            <div className="max-w-4xl mx-auto space-y-12">

              {/* Score and Verdict Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 flex flex-col items-center justify-center p-10 rounded-[32px] bg-linear-to-b from-white/5 to-transparent border border-white/5 relative overflow-hidden group">
                  {/* Score */}
                  <div className="relative mb-6">
                    <div className="w-40 h-40 rounded-full border-8 border-white/5 flex items-center justify-center relative">
                      <div className={`absolute inset-0 rounded-full border-8 border-current ${scoreColor(report.reputation_score)} opacity-20`} style={{ clipPath: `inset(${100 - report.reputation_score}% 0 0 0)` }} />
                      <div className="flex flex-col items-center">
                        <span className="text-5xl font-black text-white leading-none">{report.reputation_score}</span>
                        <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-1">Score</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-md text-[10px] font-black uppercase tracking-wider ${scoreBg(report.reputation_score)}`}>
                    Overall Reputation: Excellent
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 relative overflow-hidden h-full flex flex-col">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20">
                        <FileText className="w-5 h-5 text-purple-400" />
                      </div>
                      <h3 className="text-lg font-bold text-white tracking-tight">AI Verdict</h3>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium bg-white/5 p-5 rounded-md italic border border-white/5">
                      &ldquo;{protectText(report.verdict)}&rdquo;
                    </p>
                    <div className="flex items-center gap-6 mt-6">
                      <div className="flex items-center gap-2">
                        <BarChart className="w-4 h-4 text-blue-400" />
                        <span className="text-xs text-slate-400 font-bold">Confidence: <span className="text-blue-400">{(report.confidence * 100).toFixed(0)}%</span></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Strengths and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Reputation Strengths</h3>
                  </div>
                  <div className="space-y-3">
                    {(isLocked ? ['█x█x█x█x', '█x█x█x█x'] : report.strengths).map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-green-500/5 border border-green-500/10 hover:bg-green-500/10 transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0" />
                        <p className="text-xs text-slate-300 font-medium leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 px-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Identified Risks</h3>
                  </div>
                  <div className="space-y-3">
                    {(isLocked ? ['█x█x█x█x', '█x█x█x█x'] : report.risks).map((item, i) => (
                      <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 transition-colors">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                        <p className="text-xs text-slate-300 font-medium leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Key Themes / Sentiment */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white tracking-tight px-2">Key Themes & Sentiment</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(isLocked ? [{} as ReportTheme, {} as ReportTheme] : (report.themes || [])).map((theme: ReportTheme, i: number) => (
                    <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/10 space-y-4 group hover:bg-white/[0.07] transition-all">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">{isLocked ? '█x█x█x' : theme.label}</h4>
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${isLocked ? 'bg-white/10 text-white/20' : sentimentColor(theme.sentiment)}`}>{isLocked ? '---' : theme.sentiment}</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-medium">{protectText(theme.summary)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sources */}
              <div className="p-8 rounded-[40px] bg-linear-to-br from-blue-500/10 to-transparent border border-blue-500/10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 rounded-xl bg-blue-500/10">
                    <Info className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Analyzed Sources</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(isLocked ? [{} as ReportSource, {} as ReportSource, {} as ReportSource] : (report.sources || [])).map((source: ReportSource, i: number) => (
                    <div
                      key={i}
                      className="p-5 rounded-md bg-white/5 border border-white/5"
                    >
                      <h4 className="text-sm font-bold text-white mb-2 line-clamp-1">{isLocked ? '█x█x█x█x' : source.title}</h4>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-4 line-clamp-2">{protectText(source.relevance)}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Lock Overlay */}
            {isLocked && (
              <div className="absolute inset-0 z-50 flex items-center justify-center p-6">
                <div className="bg-[#161d2f]/80 backdrop-blur-xl border border-white/10 rounded-[32px] p-10 max-w-lg w-full shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] text-center relative overflow-hidden group">
                  <div className="absolute top-0 inset-x-0 h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent" />
                  
                  <div className="w-20 h-20 rounded-3xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mx-auto mb-8 animate-bounce">
                    <ShieldAlert className="w-10 h-10 text-blue-500" />
                  </div>

                  <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">Full Analysis Locked</h2>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                    We&apos;ve analyzed your online reputation in depth. Sign up for a free account to unlock all identified risks, analyzed sources, and AI-driven recommendations.
                  </p>

                  <button
                    onClick={onUnlock}
                    className="w-full py-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm transition-all active:scale-95 shadow-[0_20px_40px_-10px_rgba(59,130,246,0.3)] flex items-center justify-center gap-3"
                  >
                    <Send className="w-4 h-4" />
                    Unlock My Reputation
                  </button>

                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-6">
                    Join 10,000+ professionals protecting their brand
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-8 border-t border-white/5 bg-[#0b1220] flex items-center justify-between shrink-0">
            <p className="text-[10px] text-slate-600 font-bold max-w-xl italic">
              *Note: {report.model_notes}
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="px-8 py-3 rounded-md bg-white/5 hover:bg-white/10 text-white font-bold text-sm border border-white/10 transition-all active:scale-95"
              >
                Close Report
              </button>
              
              <button
                onClick={isLocked ? onUnlock : handleShare}
                disabled={isSharing}
                className="px-8 py-3 rounded-md bg-white/5 hover:bg-white/10 text-white font-bold text-sm border border-white/10 transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50"
              >
                {isSharing ? <Loader className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />}
                Share Card
              </button>

              {showSaveButton && onSave && (
                <button
                  onClick={isLocked ? onUnlock : onSave}
                  disabled={isSaving}
                  className="px-8 py-3 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-bold text-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSaving ? <Loader className="w-4 h-4 animate-spin" /> : null}
                  Save Report
                </button>
              )}
            </div>
          </div>

          <ShareCard 
            ref={cardRef} 
            subject={report.subject} 
            score={report.reputation_score || 0} 
          />
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
