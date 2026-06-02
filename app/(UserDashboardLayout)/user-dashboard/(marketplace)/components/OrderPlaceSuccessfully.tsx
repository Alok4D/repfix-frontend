
import { CheckCircle2 } from 'lucide-react';

const OrderPlacedSuccessfully = () => {
  return (
    <div className="flex items-center justify-center font-sans">
      <div className="w-full max-w-xl">
        {/* Success Icon & Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <CheckCircle2 size={40} className="text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Order Placed Successfully</h1>
          <p className="text-slate-400">Your order has been received and is being processed</p>
        </div>

        {/* Order Brief Card */}
        <div className="bg-[#1e293b]/40 border border-slate-800 rounded-xl overflow-hidden mb-6">
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Order ID:</span>
              <span className="text-slate-200 font-mono font-bold">GIK48999</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Service Type:</span>
              <span className="text-slate-200">Article Removal</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Status:</span>
              <span className="px-2 py-0.5 rounded border border-amber-600/50 bg-amber-600/10 text-amber-500 text-[10px] font-bold uppercase">
                Pending
              </span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500 font-medium">Estimated Completion:</span>
              <span className="text-slate-200">February 27, 2026</span>
            </div>
          </div>
        </div>

        {/* What Happens Next Card */}
        <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-6 mb-8">
          <h2 className="text-white font-bold mb-4">What Happens Next?</h2>
          <ul className="space-y-4">
            {[
              "Our team will review your order within 24 hours",
              "You'll receive updates via email and in your order dashboard",
              "An assigned specialist will reach out via order chat if additional information is needed",
              "Track progress and communicate with our team through the order details page"
            ].map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <p className="text-sm text-slate-400 leading-relaxed">{step}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 bg-[#3b82f6] hover:bg-blue-600 text-white py-3 rounded-lg font-bold text-sm transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
            Go to Order Details
          </button>
          <button className="flex-1 bg-[#1e293b] border border-slate-700 text-slate-300 hover:bg-slate-800 py-3 rounded-lg font-bold text-sm transition-colors">
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPlacedSuccessfully;