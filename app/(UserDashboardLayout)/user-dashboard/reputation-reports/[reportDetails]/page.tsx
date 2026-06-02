"use client";

import { useGetReputationWorkflowByIdQuery } from "@/lib/feature/reputation/reputationApi";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  ShieldCheck, 
  BarChart, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  ExternalLink,
  Calendar,

  Loader
} from "lucide-react";
import { useCreateOrderMutation } from "@/lib/feature/order/orderApi";
import { toast } from "sonner";


const ReputationReportDetailsPage = () => {
  const { reportDetails } = useParams();
  const router = useRouter();
  const { data, isLoading, isError } = useGetReputationWorkflowByIdQuery(reportDetails as string);
  const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();

  const handleOrder = async () => {
    try {
      const response = await createOrder({ workflowId: reportDetails as string }).unwrap();
      if (response.success) {
        toast.success("Order created successfully!");
        router.push(`/user-dashboard/reputation-reports/payment-modal?orderId=${response.data.id}`);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create order");
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <Loader className="h-12 w-12 animate-spin text-blue-500" />
            <p className="text-slate-500 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Retrieving Report Data...</p>
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
            <AlertCircle className="h-12 w-12 text-red-500" />
        </div>
        <div className="text-center space-y-2">
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">Report Not Found</h2>
            <p className="text-slate-500 font-medium">The requested reputation report does not exist or has been removed.</p>
        </div>
        <button 
          onClick={() => router.push('/user-dashboard/reputation-reports')}
          className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-xl"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const report = data.data;
  let finalReport: any = {};
  try {
    finalReport = typeof report.finalReport === 'string' ? JSON.parse(report.finalReport) : report.finalReport;
  } catch (e) {
    console.error("Failed to parse report:", e);
    // Fallback if it's already an object or parsing fails
    finalReport = report.finalReport || {};
  }

  const scoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 50) return "text-yellow-500";
    return "text-red-500";
  };

  const scoreBg = (score: number) => {
    if (score >= 80) return "bg-green-500/10 border-green-500/20 text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.1)]";
    if (score >= 50) return "bg-yellow-500/10 border-yellow-500/20 text-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.1)]";
    return "bg-red-500/10 border-red-500/20 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.1)]";
  };

  const getHostname = (url: string) => {
    try {
      if (!url) return "Source";
      return new URL(url).hostname;
    } catch (e) {
      return url || "Source";
    }
  };

  const sentimentColor = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case "positive": return "text-green-400 bg-green-400/10 border-green-400/20";
      case "negative": return "text-red-400 bg-red-400/10 border-red-400/20";
      default: return "text-slate-400 bg-slate-400/10 border-slate-700/50";
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-10 max-w-7xl mx-auto">
      {/* Navigation & Actions */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
      >
        <button 
          onClick={() => router.push('/user-dashboard/reputation-reports')}
          className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
        >
          <div className="p-3 rounded-md bg-[#1e293b]/50 border border-slate-800 group-hover:bg-blue-500/10 group-hover:border-blue-500/50 group-hover:text-blue-500 transition-all shadow-xl">
            <ArrowLeft size={18} />
          </div>
          <span className="text-xl">Exit Report View</span>
        </button>

    
      </motion.div>

      {/* Hero Analytics Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#1e293b]/30 border border-slate-800 rounded-md p-8 md:p-14 relative overflow-hidden group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]"
      >
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full -mr-64 -mt-64 blur-[120px] transition-all group-hover:bg-blue-500/10" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-blue-600/5 rounded-full blur-[80px]" />
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 relative z-10">
            <div className="space-y-6 max-w-2xl">
                <div className="flex flex-wrap items-center gap-4">
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-md text-blue-500 shadow-xl">
                        <ShieldCheck size={32} />
                    </div>
                    <div className="space-y-1">
                        <div className="px-4 py-1.5 rounded-md bg-slate-800/80 border border-slate-700 text-slate-400 flex items-center gap-2">
                            <Calendar size={14} />
                            Report Generated {new Date(report.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
                        </div>
                        <div className="text-blue-500/70  ml-1">Enterprise Grade Scanning</div>
                    </div>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-4xl text-white leading-[1.2] font-medium">
                    {report.userQuery}
                </h1>
                <div className="p-6 md:p-8 rounded-md bg-white/3 border border-white/5 backdrop-blur-sm relative">
                    <div className="absolute top-4 left-4 text-blue-500/20  text-6xl">&ldquo;</div>
                    <p className="text-[16px] indent-4">
                        {finalReport.verdict}
                    </p>
                </div>
            </div>

            <div className="shrink-0 flex flex-col items-center justify-center p-10 rounded-md bg-linear-to-b from-white/[0.07] to-transparent border border-white/10 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] relative mx-auto lg:mx-0">
                <div className="relative w-56 h-56 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" className="text-white/5" />
                        <motion.circle 
                            initial={{ strokeDashoffset: 628 }}
                            animate={{ strokeDashoffset: 628 - (628 * (finalReport.reputation_score || 0)) / 100 }}
                            transition={{ duration: 2, ease: "circOut" }}
                            cx="112" cy="112" r="100" stroke="currentColor" strokeWidth="16" fill="transparent" strokeDasharray={628}
                            className={`${scoreColor(finalReport.reputation_score || 0)} transition-all filter drop-shadow-[0_0_12px_rgba(0,0,0,0.5)]`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-7xl font-black text-white tracking-tighter">{finalReport.reputation_score}</span>
                        <span className="text-[10px] font-black text-slate-500 tracking-[0.4em] uppercase mt-2">Score</span>
                    </div>
                </div>
                <div className="mt-8">
                    <span className={`px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-[0.2em] border shadow-2xl ${scoreBg(finalReport.reputation_score || 0)}`}>
                        {finalReport.reputation_score >= 80 ? 'Excellent Status' : finalReport.reputation_score >= 50 ? 'Moderate Alert' : 'Critical Risk'}
                    </span>
                </div>
            </div>
        </div>
      </motion.div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Analytics Column */}
        <div className="lg:col-span-8 space-y-10">
            {/* Strengths and Risks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-[#1e293b]/20 border border-slate-800 rounded-md p-10 space-y-8 shadow-xl"
                >
                    <div className="flex items-center gap-3 text-green-400 text-md">
                        <div className="p-2 bg-green-400/10 rounded-xl"><CheckCircle2 size={18} /></div>
                        Positive Attributes
                    </div>
                    <div className="space-y-4">
                        {finalReport.strengths?.map((s: string, i: number) => (
                        <div key={i} className="p-5 rounded-3xl bg-green-400/3 border border-green-400/10 text-sm text-slate-300 flex items-start gap-4 transition-all hover:bg-green-400/[0.05] hover:border-green-400/20 group">
                            <div className="w-2 h-2 rounded-full bg-green-400 mt-1.5 shrink-0 shadow-[0_0_12px_rgba(34,197,94,0.8)] group-hover:scale-125 transition-transform" />
                            <span className="font-medium leading-relaxed">{s}</span>
                        </div>
                        ))}
                        {(!finalReport.strengths || finalReport.strengths.length === 0) && (
                            <div className="p-8 text-center bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
                                <p className="text-slate-500 text-xs italic font-medium">No positive signals detected in public data.</p>
                            </div>
                        )}
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-[#1e293b]/20 border border-slate-800 rounded-md p-10 space-y-8 shadow-xl"
                >
                    <div className="flex items-center gap-3 text-red-400 text-md">
                        <div className="p-2 bg-red-400/10 rounded-xl"><AlertCircle size={18} /></div>
                        Risk Assessment
                    </div>
                    <div className="space-y-4">
                        {finalReport.risks?.map((r: string, i: number) => (
                        <div key={i} className="p-5 rounded-3xl bg-red-400/[0.03] border border-red-400/10 text-sm text-slate-300 flex items-start gap-4 transition-all hover:bg-red-400/[0.05] hover:border-red-400/20 group">
                            <div className="w-2 h-2 rounded-full bg-red-400 mt-1.5 shrink-0 shadow-[0_0_12px_rgba(239,68,68,0.8)] group-hover:scale-125 transition-transform" />
                            <span className="font-medium leading-relaxed">{r}</span>
                        </div>
                        ))}
                        {(!finalReport.risks || finalReport.risks.length === 0) && (
                            <div className="p-8 text-center bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
                                <p className="text-slate-500 text-xs italic font-medium">No immediate risks identified in current scan.</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Themes / Sentiment Analysis */}
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl text-white flex items-center gap-4">
                        <BarChart size={28} className="text-blue-500" />
                        Key Themes & Sentiment
                    </h3>
                    <div className="h-px flex-1 bg-slate-800 mx-6 hidden md:block" />
                    <span className="text-sm font-medium">AI Sentiment Engine v2.4</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {finalReport.themes?.map((theme: any, i: number) => (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + (i * 0.1) }}
                        key={i} 
                        className="p-10 rounded-md bg-[#1e293b]/20 border border-slate-800 space-y-6 group hover:bg-slate-800/40 hover:border-blue-500/30 transition-all shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-xs text-white group-hover:text-blue-400 transition-colors uppercase tracking-widest">{theme.label}</h4>
                        <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] border ${sentimentColor(theme.sentiment)}`}>
                            {theme.sentiment}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed font-medium line-clamp-3">{theme.summary}</p>
                      <div className="space-y-3 pt-4 border-t border-slate-800/50">
                        {theme.supporting_evidence?.map((url: string, j: number) => (
                          <a key={j} href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[11px] text-blue-500 hover:text-blue-400 transition-all font-bold">
                            <div className="p-1.5 bg-blue-500/5 rounded-lg group-hover:bg-blue-500/10"><ExternalLink size={12} /></div>
                            <span className="truncate max-w-[200px]">{getHostname(url)}</span>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
            </div>
        </div>

        {/* Intelligence Column */}
        <div className="lg:col-span-4 space-y-10">
            {/* Meta Data Sidebar */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-blue-600 rounded-md p-10 text-white relative overflow-hidden group shadow-[0_40px_80px_-15px_rgba(59,130,246,0.25)]"
            >
                <div className="absolute inset-0 bg-linear-to-br from-white/20 to-transparent opacity-50" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                
                <div className="relative z-10 space-y-8">
                    <h3 className="text-xl flex items-center font-medium gap-3 ">
                        <Info size={24} />
                        Metadata Analysis
                    </h3>
                    <div className="space-y-5">
                        <div className="flex justify-between items-center py-4 border-b border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-blue-50 group-hover:translate-x-1 transition-transform">
                            <span className="opacity-70">AI Confidence</span>
                            <span className="bg-white/10 px-3 py-1 rounded-lg text-xs leading-none">{(finalReport.confidence * 100).toFixed(0)}%</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-blue-50 group-hover:translate-x-1 transition-transform">
                            <span className="opacity-70">Security Stage</span>
                            <span className="bg-white/10 px-3 py-1 rounded-lg text-xs leading-none">{report.step}</span>
                        </div>
                        <div className="flex justify-between items-center py-4 border-b border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-blue-50 group-hover:translate-x-1 transition-transform border-none">
                            <span className="opacity-70">Network Scope</span>
                            <span className="bg-white/10 px-3 py-1 rounded-lg text-xs leading-none">{report.availablePlatforms?.length || 0} Platforms</span>
                        </div>
                    </div>
                    <div className="p-6 rounded-md bg-black/10 border border-white/5 backdrop-blur-md">
                        <p className="text-[11px] leading-relaxed text-blue-50 font-medium italic">
                            &ldquo;{finalReport.model_notes}&rdquo;
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Evidence Source Tracking */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-[#1e293b]/20 border border-slate-800 rounded-md p-10 space-y-8 shadow-2xl shadow-black/20"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl  text-white flex items-center gap-3">
                    <FileText size={22} className="text-blue-500" />
                    Evidence Log
                </h3>
                <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500">{finalReport.sources?.length || 0}</span>
              </div>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {finalReport.sources?.map((source: any, i: number) => (
                    <a
                      key={i}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-6 rounded-md bg-[#0b1220]/60 border border-slate-800 hover:border-blue-500/40 hover:bg-[#0b1220] transition-all block group/src shadow-inner"
                    >
                      <h4 className="text-[11px] font-black text-white group-hover/src:text-blue-400 transition-colors mb-3 uppercase tracking-wider leading-relaxed">{source.title}</h4>
                      <p className="text-[10px] text-slate-500 font-medium leading-relaxed mb-6 line-clamp-3 indent-2 border-l-2 border-slate-800 group-hover/src:border-blue-500/30 pl-3">
                        {source.relevance}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/80">
                        <div className="flex items-center gap-2">
                             <div className="w-5 h-5 rounded-md bg-slate-800 flex items-center justify-center text-[8px] font-black text-slate-500">{i + 1}</div>
                             <span className="text-[9px] font-black text-slate-600 truncate max-w-[140px] uppercase tracking-[0.1em]">{getHostname(source.url)}</span>
                        </div>
                        <div className="p-2 rounded-xl bg-slate-800/50 text-slate-500 group-hover/src:text-blue-400 group-hover/src:bg-blue-400/5 transition-all">
                            <ExternalLink size={12} />
                        </div>
                      </div>
                    </a>
                  ))}
              </div>
            </motion.div>
        </div>
      </div>
  
    </div>
  );
};

export default ReputationReportDetailsPage;