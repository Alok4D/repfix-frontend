"use client";

import { motion } from "framer-motion";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { Download, Loader, Loader2, Printer, X } from "lucide-react";
import { useRef, useState } from "react";

interface PaymentData {
  id: string;
  transactionId: string;
  amount: number;
  gateway: string;
  paymentStatus: string;
  createdAt: string;
  user: {
    name: string;
    email: string;
    id: string;
  };
  order: {
    orderId: string;
    serviceName: string;
  };
}

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoice: PaymentData | null;
}

const InvoiceModal = ({ isOpen, onClose, invoice }: InvoiceModalProps) => {
  const printRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen || !invoice) return null;

  const dateObj = new Date(invoice.createdAt);
  const formattedDate = dateObj.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const formattedTime = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!printRef.current || !invoice) return;

    try {
      setIsDownloading(true);
      const element = printRef.current;

      // 1. Create a hidden iframe for isolation
      const iframe = document.createElement('iframe');
      iframe.style.visibility = 'hidden';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '1000px'; // Fixed width for consistent layout
      document.body.appendChild(iframe);

      const destDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!destDoc) throw new Error("Could not create iframe document");

      // 2. Inject basic styles and invoice HTML
      // This avoids global CSS that might have lab() or oklch() colors
      destDoc.open();
      destDoc.write(`
        <html>
          <head>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>
              body { 
                background-color: #0b1120 !important; 
                color: white !important; 
                margin: 0; 
                padding: 40px; 
                font-family: 'Inter', sans-serif;
              }
              .font-mono { font-family: 'JetBrains Mono', monospace !important; }
              * { -webkit-print-color-adjust: exact !important; color-adjust: exact !important; }
            </style>
          </head>
          <body>
            <div class="invoice-container">
              ${element.innerHTML}
            </div>
          </body>
        </html>
      `);
      destDoc.close();

      // 3. Wait for fonts and Tailwind to load
      await new Promise(resolve => setTimeout(resolve, 1000));

      // 4. Capture from iframe
      const canvas = await html2canvas(destDoc.body, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#0b1120",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "p",
        unit: "mm",
        format: "a4",
      });

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`invoice-${invoice.order.orderId}.pdf`);

      // 5. Cleanup
      document.body.removeChild(iframe);
    } catch (error) {
      console.error("PDF Generation Error:", error);
      alert("Could not generate PDF. Please use the 'Print' option and 'Save as PDF' instead.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center p-4">
      <style jsx global>{`
        .premium-scroll::-webkit-scrollbar { width: 5px; }
        .premium-scroll::-webkit-scrollbar-track { background: transparent; }
        .premium-scroll::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
        
        /* Specific styles for PDF capture to avoid unsupported CSS */
        .capturing-pdf {
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
        }

        @media print {
          body * { display: none !important; }
          html, body, .invoice-print-area, .invoice-print-area * { display: block !important; }
          .invoice-print-area {
            position: fixed; left: 0; top: 0; width: 100%; height: auto;
            background: #0b1120 !important; color: white !important;
            padding: 40px !important; margin: 0 !important; z-index: 9999;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0b1120] no-print"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-250 bg-[#0f172a] border border-white/5 rounded-2xl shadow-2xl max-h-[92vh] overflow-y-auto font-sans p-6 premium-scroll z-10"
      >
        <div className="flex justify-between items-center p-8 pb-0 no-print">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-white tracking-tight">Invoice</h1>
            <p className="text-sm text-slate-500 font-medium font-mono">
              Order #{invoice.order.orderId}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              disabled={isDownloading}
              onClick={handleDownload}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm font-medium text-white tracking-widest flex items-center gap-2 transition-all disabled:opacity-50"
            >
              {isDownloading ? <Loader size={16} className="animate-spin" /> : <Download size={16} />}
              Download
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              title="Close"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-8 space-y-10 invoice-print-area pt-12" ref={printRef} style={{ backgroundColor: '#0b1120' }}>
          <div className="rounded-2xl p-10 relative" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <div className="flex justify-between items-start mb-16">
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white">ReputationAI Enterprise</h3>
                  <p className="text-sm text-slate-400 font-medium">123 Business District</p>
                  <p className="text-sm text-slate-400 font-medium underline">United States</p>
                  <p className="text-sm text-blue-400 font-medium font-mono">billing@reputational.com</p>
                </div>
              </div>
              <div className="text-right space-y-6">
                <div className={`inline-block px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest border ${
                  invoice.paymentStatus === 'PAID' ? 'text-emerald-500' : 'text-amber-500'
                }`} style={{ backgroundColor: invoice.paymentStatus === 'PAID' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)', borderColor: invoice.paymentStatus === 'PAID' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)' }}>
                  {invoice.paymentStatus}
                </div>
                <div className="space-y-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                  <p>Order ID: <span className="text-slate-300 ml-2 font-mono">{invoice.order.orderId}</span></p>
                  <p>Date: <span className="text-slate-300 ml-2">{formattedDate}</span></p>
                  <p>Time: <span className="text-slate-300 ml-2">{formattedTime}</span></p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="rounded-xl p-8" style={{ backgroundColor: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">BILL TO</p>
                <h4 className="text-lg font-bold text-white mb-1">{invoice.user.name}</h4>
                <p className="text-sm text-slate-400 mb-1 font-mono">{invoice.user.email}</p>
                <p className="text-sm text-slate-400 font-mono">Account ID: {invoice.user.id.slice(-8).toUpperCase()}</p>
              </div>

              <div className="rounded-xl p-8 flex flex-col justify-center" style={{ backgroundColor: 'rgba(59, 130, 246, 0.05)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">TRANSACTION ID</p>
                <span className="text-blue-500 font-bold text-lg font-mono truncate">
                  {invoice.transactionId}
                </span>
              </div>
            </div>

            <div className="mb-16">
              <div className="flex justify-between pb-4 mb-6" style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">SERVICE DESCRIPTION</p>
                <div className="flex gap-24">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest w-48 text-left">STATUS</p>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest w-24 text-right">AMOUNT</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-sm font-bold py-4">
                <p className="text-slate-300 flex-1 max-w-150 leading-relaxed">
                  {invoice.order.serviceName}
                </p>
                <div className="flex gap-24">
                  <p className="text-slate-500 w-48 text-left uppercase text-xs">{invoice.paymentStatus}</p>
                  <p className="text-slate-300 w-24 text-right">${invoice.amount.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex justify-end pt-8" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                <div className="flex gap-6 items-center">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Paid:</p>
                  <p className="text-3xl font-bold text-blue-500 tracking-tight">${invoice.amount.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-8 space-y-4" style={{ backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">PAYMENT INFORMATION</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-bold">
                <div className="space-y-1">
                  <p className="text-slate-500 uppercase text-[10px] tracking-widest">METHOD</p>
                  <p className="text-slate-200">{invoice.gateway}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 uppercase text-[10px] tracking-widest">CURRENCY</p>
                  <p className="text-slate-200 font-mono uppercase">USD</p>
                </div>
                <div className="space-y-1">
                  <p className="text-slate-500 uppercase text-[10px] tracking-widest">SYSTEM ID</p>
                  <p className="text-slate-200 font-mono">{invoice.id.slice(-8).toUpperCase()}</p>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center space-y-2">
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">COMPUTER GENERATED INVOICE - NO SIGNATURE REQUIRED</p>
              <p className="text-xs text-slate-600 font-medium">For billing inquiries: <span className="text-blue-500/70">billing@reputational.com</span></p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InvoiceModal;
