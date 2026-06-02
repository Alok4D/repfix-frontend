import React from 'react';
import { Download, Printer } from 'lucide-react';

const InvoiceView = () => {
  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">
        {/* Page Title */}
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-white">Invoice</h1>
            <p className="text-slate-400 mt-1">Invoice #INV-01234567</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1e293b] border border-slate-700 rounded-lg text-sm hover:bg-slate-800 transition-colors">
              <Printer size={16} /> Print
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#3b82f6] text-white rounded-lg text-sm hover:bg-blue-600 transition-colors">
              <Download size={16} /> Download
            </button>
          </div>
        </div>

        {/* Main Invoice Card */}
        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="p-8 space-y-8">
            {/* Top Section: Company Info & Meta */}
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4">Invoice</h2>
                <div className="text-sm space-y-1">
                  <p className="font-bold text-slate-200">ReputationAI Enterprise</p>
                  <p className="text-blue-400">123 Business District</p>
                  <p className="text-blue-400">New York, NY 10001</p>
                  <p className="text-blue-400">United States</p>
                  <p>Tax ID: XX-XXXXXXX</p>
                  <p className="text-blue-400">billing@reputationai.com</p>
                </div>
              </div>

              <div className="text-right space-y-4">
                <span className="inline-block px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase">
                  Paid
                </span>
                <div className="text-xs space-y-1">
                  <p><span className="text-slate-500">Invoice #:</span> <span className="text-slate-200 font-bold">INV-01234567</span></p>
                  <p><span className="text-slate-500">Issue Date:</span> <span className="text-slate-200">17/02/2026</span></p>
                  <p><span className="text-slate-500">Due Date:</span> <span className="text-slate-200">17/02/2026</span></p>
                  <p><span className="text-slate-500">Payment Date:</span> <span className="text-slate-200">17/02/2026 14:32</span></p>
                </div>
              </div>
            </div>

            {/* Bill To Section */}
            <div className="bg-[#334155]/10 border border-blue-500/20 rounded-lg p-6">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Bill To</p>
              <h3 className="text-white font-bold text-lg">John Davidson</h3>
              <p className="text-sm text-slate-400">john.davidson@email.com</p>
              <p className="text-sm text-slate-400">Account ID: ACC-2024-00123</p>
            </div>

            {/* Related Order Link */}
            <div className="py-3 px-4 bg-[#334155]/10 border border-blue-500/20 rounded-lg text-sm">
              <span className="text-slate-400">Related Order: </span>
              <span className="text-blue-400 hover:underline cursor-pointer">ORD-1708289342156</span>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-4 pb-4 border-b border-slate-700 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <div className="col-span-2">Service Description</div>
              <div className="text-right">Service Type</div>
              <div className="text-right">Amount</div>
            </div>

            {/* Table Item */}
            <div className="grid grid-cols-4 py-4 text-sm items-center">
              <div className="col-span-2 text-slate-300">
                Professional removal of negative article from search results and source website
              </div>
              <div className="text-right text-slate-300">Article Removal Service</div>
              <div className="text-right text-white font-bold">$299.00</div>
            </div>

            {/* Total Section */}
            <div className="flex justify-end pt-4 border-t border-slate-700">
              <div className="flex gap-12 text-sm">
                <span className="text-blue-400 font-medium">Subtotal:</span>
                <span className="text-blue-400 font-bold">$299.00</span>
              </div>
            </div>

            {/* Payment Information Box */}
            <div className="p-6 border border-emerald-500/20 bg-emerald-500/5 rounded-lg space-y-3">
              <p className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-widest">Payment Information</p>
              <div className="grid grid-cols-1 gap-1 text-sm">
                <p><span className="text-slate-500">Payment Status:</span> <span className="text-white">Paid in Full</span></p>
                <p><span className="text-slate-500">Transaction ID:</span> <span className="text-white">708301234567</span></p>
                <p><span className="text-slate-500">Payment Method:</span> <span className="text-white">Wallet Balance</span></p>
              </div>
            </div>

            {/* Footer Note */}
            <div className="text-center space-y-1">
              <p className="text-[10px] text-slate-500">This is a computer-generated invoice and does not require a signature.</p>
              <p className="text-[10px] text-slate-500">For questions about this invoice, please contact <span className="text-blue-400">billing@reputationai.com</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceView;