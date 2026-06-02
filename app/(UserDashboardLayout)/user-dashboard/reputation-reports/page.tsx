"use client";

import { useGetReputationWorkflowsQuery, useDeleteReputationWorkflowMutation } from "@/lib/feature/reputation/reputationApi";
import { useCreateOrderMutation } from "@/lib/feature/order/orderApi";
import { toast } from "sonner";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { 
  FileText, 
  Trash2, 
  Calendar, 
  ShieldCheck, 
  Search,
  Loader2,
  Loader,
  Eye,
  Share2,
} from "lucide-react";
import { DeleteConfirmationModal } from "@/components/reputation/DeleteConfirmationModal";
import Link from "next/link";
import { useRef } from "react";
import { ShareCard } from "@/components/reputation/ShareCard";

const ReputationReportsPage = () => {
  const router = useRouter();
  const { data, isLoading } = useGetReputationWorkflowsQuery();
  const [deleteReport, { isLoading: isDeleting }] = useDeleteReputationWorkflowMutation();
  const [createOrder, { isLoading: isCreating }] = useCreateOrderMutation();
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [sharingReport, setSharingReport] = useState<{ subject: string; score: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const reports = data?.data || [];

  const handleDeleteClick = (id: string) => {
    setReportToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!reportToDelete) return;
    try {
      await deleteReport(reportToDelete).unwrap();
      toast.success("Report deleted successfully");
      setIsDeleteModalOpen(false);
      setReportToDelete(null);
    } catch (err) {
      toast.error("Failed to delete report");
    }
  };

  const handleOrder = async (workflowId: string) => {
    setLoadingId(workflowId);
    try {
      const response = await createOrder({ workflowId }).unwrap();
      if (response.success) {
        toast.success("Order created successfully!");
        router.push(`/user-dashboard/reputation-reports/payment-modal?orderId=${response.data.id}`);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create order");
    } finally {
      setLoadingId(null);
    }
  };

  const handleShare = async (report: any, parsedReport: any) => {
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
              <text font-family="Inter, sans-serif" font-size="160" font-weight="700" fill="#ffffff" text-anchor="middle">${parsedReport.reputation_score || 0}</text>
              <text x="110" y="-10" font-family="Inter, sans-serif" font-size="42" font-weight="600" fill="#3da2ff" text-anchor="start">/ 100</text>
            </g>

            <text y="280" font-family="Inter, sans-serif" font-size="32" font-weight="500" fill="#3da2ff" text-anchor="middle">Better than ${Math.floor(((parsedReport.reputation_score || 0) / 100) * 90)}% of profiles</text>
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
      canvas.width = 1000;
      canvas.height = 1000;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not get canvas context");
      
      ctx.drawImage(img, 0, 0, 1000, 1000);
      const dataUrl = canvas.toDataURL("image/png");
      const pngBlob = await (await fetch(dataUrl)).blob();
      const file = new File([pngBlob], `reputation-report-${report.userQuery}.png`, { type: "image/png" });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Reputation Report: ${report.userQuery}`,
          text: `Check out my reputation score on RepFix!`,
        });
        toast.success("Shared successfully!", { id: toastId });
      } else {
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `reputation-report-${report.userQuery}.png`;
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


  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8">
      <div className="w-full space-y-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Reputation Reports</h1>
          <p className="text-slate-400 font-medium tracking-tight">Manage and view your generated reputation analysis reports.</p>
        </div>

        {reports.length === 0 ? (
          <div className="bg-[#1e293b]/30 border border-slate-800 rounded-md p-16 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center text-slate-500 border border-slate-700/50 shadow-inner">
              <FileText size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">No reports found</h3>
              <p className="text-slate-500 text-sm max-w-xs mx-auto">You haven't generated any reputation reports yet. Start by analyzing your online presence.</p>
            </div>
            <Link 
              href="/user-dashboard/reputation-analyze"
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-500/20"
            >
                Start New Analysis
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {reports.map((report: any, i: number) => {
              let parsedFinalReport: any = {};
              try {
                parsedFinalReport = JSON.parse(report.finalReport);
              } catch (e) {}

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={report.id}
                  className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-8 flex flex-col space-y-6 hover:border-blue-500/50 transition-all group relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 transition-all group-hover:bg-blue-500/10 blur-xl" />
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-blue-500/10 rounded-md text-blue-500 border border-blue-500/20 shadow-lg shadow-blue-500/5">
                        <ShieldCheck size={24} />
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800/50 border border-slate-700 text-xs text-slate-400 uppercase">
                        <Calendar size={12} />
                        {new Date(report.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white leading-tight line-clamp-1 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{report.userQuery}</h3>
                      <p className="text-[11px] text-slate-500 font-bold line-clamp-2 leading-relaxed italic">
                        &ldquo;{parsedFinalReport.verdict || "No verdict summary available."}&rdquo;
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-[#0b1220]/50 border border-slate-800 rounded-md">
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-2">Safety Score</p>
                        <div className="flex items-center gap-3">
                          <span className={`text-2xl font-black ${
                            parsedFinalReport.reputation_score >= 80 ? "text-green-500" : 
                            parsedFinalReport.reputation_score >= 50 ? "text-yellow-500" : "text-red-500"
                          }`}>
                            {parsedFinalReport.reputation_score || 0}
                          </span>
                          <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${parsedFinalReport.reputation_score || 0}%` }}
                              transition={{ duration: 1, delay: 0.5 }}
                              className={`h-full rounded-full ${
                                parsedFinalReport.reputation_score >= 80 ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.3)]" : 
                                parsedFinalReport.reputation_score >= 50 ? "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]" : "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                              }`}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="p-4 bg-[#0b1220]/50 border border-slate-800 rounded-md">
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-2">Stage</p>
                        <span className="text-[10px] font-black text-white flex items-center gap-2 uppercase tracking-wider">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse" />
                          {report.step}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* action buttons */}
                  <div className="relative z-10 pt-4 border-t border-slate-800 flex items-center gap-3">
                    <button 
                      onClick={() => handleOrder(report.id)}
                      disabled={isCreating}
                      className="flex-1 h-12 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {loadingId === report.id ? (
                        <>
                          <Loader size={16} className="animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Order Removal Service"
                      )}
                    </button>

                    <Link 
                      href={`/user-dashboard/reputation-reports/${report.id}`}
                      className="p-3.5 bg-blue-500/10 hover:bg-blue-500 text-blue-500 hover:text-white border border-blue-500/20 rounded-md transition-all active:scale-95 group/view"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </Link>
                    <button 
                      onClick={() => handleShare(report, parsedFinalReport)}
                      disabled={isSharing}
                      className="p-3.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-md transition-all active:scale-95 disabled:opacity-50 group/share"
                      title="Share Card"
                    >
                      {isSharing && sharingReport?.subject === report.userQuery ? (
                        <Loader size={16} className="animate-spin" />
                      ) : (
                        <Share2 size={16} />
                      )}
                    </button>
                    <button 
                      onClick={() => handleDeleteClick(report.id)}
                      disabled={isDeleting}
                      className="p-3.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-md transition-all active:scale-95 disabled:opacity-50 group/del"
                      title="Delete Report"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {sharingReport && (
        <ShareCard 
          ref={cardRef} 
          subject={sharingReport.subject} 
          score={sharingReport.score} 
        />
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
            setIsDeleteModalOpen(false);
            setReportToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ReputationReportsPage;