"use client";

import {
  ArrowLeft,
  Upload,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';

const ArticleRemovalService = () => {
  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">

        {/* Back Button & Title */}
        <button className="flex items-center gap-2 text-sky-500 hover:text-sky-400 transition-colors mb-6 text-sm font-medium">
          <ArrowLeft size={16} />
          Back
        </button>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-10">Article Removal Service</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT COLUMN: Service Info & Form */}
          <div className="lg:col-span-2 space-y-8">

            {/* Service Overview Card */}
            <section className="bg-[#161d2f] border border-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-xl font-semibold text-white mb-6">Service Overview</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-100 mb-2">What this service does</h3>
                  <p className="text-sm leading-relaxed text-slate-400">
                    Our legal team works directly with publishers, website administrators, and content platforms to request the removal or de-indexing of articles, blog posts, and online publications that contain defamatory, outdated, or inaccurate information about you or your organization.
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-100 mb-2">When it works</h3>
                  <ul className="space-y-2">
                    {['Content contains factually inaccurate statements', 'Articles violate platform terms of service', 'Information is defamatory or libelous', 'Content is outdated and no longer relevant', 'Publication violates privacy or copyright laws'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-slate-400">
                        <div className="w-1 h-1 bg-sky-500 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Limitations Box */}
                <div className="bg-orange-500/5 border border-orange-500/20 rounded-lg p-5 flex gap-4">
                  <AlertTriangle className="text-orange-500 shrink-0" size={20} />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Limitations</span>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      This service does not guarantee content removal. Success depends on publisher cooperation, legal jurisdiction, and the specific circumstances of each case. Content protected by free speech or journalistic privilege may not be removable. We will provide detailed status updates throughout the process.
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-4 border-t border-slate-800">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Estimated Timeline</p>
                    <p className="text-lg text-white font-semibold">7-14 business days</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Service Price</p>
                    <p className="text-2xl md:text-3xl text-sky-500 font-bold">$299</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Required Information Form */}
            <section className="bg-[#161d2f] border border-slate-800 rounded-xl p-8 shadow-xl">
              <h2 className="text-xl font-semibold text-white mb-8">Required Information</h2>

              <div className="space-y-8">
                {/* URL Input */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300">Article URL <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    defaultValue="https://newsdaily.com/2024/company-criticism-customer-service"
                    className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                  />
                  <p className="text-[11px] text-sky-500 font-medium">The full URL of the article you want removed</p>
                </div>

                {/* Reason Textarea */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300">Detailed Reason for Removal <span className="text-red-500">*</span></label>
                  <textarea
                    placeholder="Provide a detailed explanation of why this content should be removed, including specific inaccuracies, legal violations, or other relevant factors..."
                    rows={5}
                    className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50 resize-none"
                  />
                  <p className="text-[11px] text-sky-500 font-medium">Be specific and provide as much detail as possible to strengthen your case</p>
                </div>

                {/* Upload Section */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300">Supporting Documents</label>
                  <div className="border-2 border-dashed border-slate-700 bg-[#0b0f1a] rounded-xl p-10 flex flex-col items-center justify-center text-center group hover:border-sky-500/50 transition-colors">
                    <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-sky-500/10 transition-colors">
                      <Upload size={24} className="text-slate-400 group-hover:text-sky-500" />
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">Upload supporting evidence</p>
                    <p className="text-xs text-slate-500 mb-4 tracking-tighter">PDF, DOC, DOCX, JPG, PNG up to 10MB</p>
                    <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg text-xs font-semibold transition-colors">
                      Choose file
                    </button>
                  </div>
                  <p className="text-[11px] text-sky-500 font-medium">Upload any documentation that supports your removal request (court orders, trademark certificates, proof of inaccuracy, etc.)</p>
                </div>

                {/* Additional Notes */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-slate-300">Additional Notes</label>
                  <textarea
                    placeholder="Any additional context or special considerations..."
                    className="w-full bg-[#0b0f1a] border border-slate-700 rounded-lg py-3 px-4 text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/50 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-end pt-4">
                  <Link href="http://localhost:3000/user-dashboard/dashboard-overview/reputation-scan/reputation-analysis-progress/reputation-scan-result/payment-confirmation">
                    <button className="bg-sky-500 hover:bg-sky-400 text-white px-10 py-3 rounded-xl font-bold shadow-[0_0_20px_rgba(14,165,233,0.3)] transition-all">
                      Proceed to Payment
                    </button>
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Context Summary Sidebar */}
          <div className="space-y-6">
            <aside className="bg-[#161d2f] border border-slate-800 rounded-xl p-6 shadow-xl sticky top-8">
              <h2 className="text-lg font-semibold text-white mb-6">Context Summary</h2>

              <div className="space-y-6">
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">Content Type</p>
                  <span className="px-3 py-1 bg-sky-500/10 border border-sky-500/30 rounded-full text-xs text-sky-400 font-medium">
                    News Article
                  </span>
                </div>

                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">URL</p>
                  <p className="text-xs text-slate-300 break-all leading-relaxed">
                    https://newsdaily.com/2024/company-criticism-customer-service
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">Sentiment</p>
                  <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 rounded-full text-xs text-red-400 font-medium">
                    Negative
                  </span>
                </div>

                <div className="pt-6 border-t border-slate-800 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Scan Reference ID</span>
                    <span className="text-white font-mono uppercase">SCAN-2026-001</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Service Fee</span>
                    <span className="text-white font-bold">$299</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Payment Method</span>
                    <span className="text-sky-500 font-medium hover:underline cursor-pointer">Wallet Balance</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticleRemovalService;