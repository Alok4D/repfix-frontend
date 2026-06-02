"use client";

import {
  Building2,
  Lightbulb,
  MapPin,
  ScanSearch,
  Search,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const ReputationScanForm = () => {
  // State to track which tab is active: 'individual' or 'business'
  const [activeTab, setActiveTab] = useState("individual");

  return (
    <div className="flex items-center justify-center">
      {/* Main Modal Container */}
      <div className="w-full max-w-2xl bg-[#1e293b]/50 border border-slate-700/50 rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
        {/* Toggle Selection */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {/* Individual Button */}
          <button
            onClick={() => setActiveTab("individual")}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
              activeTab === "individual"
                ? "border-slate-600 bg-slate-800/40"
                : "border-slate-700/50 bg-transparent hover:bg-slate-800/30"
            }`}
          >
            <div
              className={`p-2 rounded-lg ${activeTab === "individual" ? "bg-slate-700" : "bg-slate-800/50"}`}
            >
              <User
                size={20}
                className={
                  activeTab === "individual"
                    ? "text-slate-300"
                    : "text-slate-500"
                }
              />
            </div>
            <div>
              <p
                className={`font-semibold ${activeTab === "individual" ? "text-white" : "text-slate-400"}`}
              >
                Individual
              </p>
              <p
                className={`text-xs ${activeTab === "individual" ? "text-slate-400" : "text-slate-500"}`}
              >
                Personal reputation scan
              </p>
            </div>
          </button>

          {/* Business Button */}
          <button
            onClick={() => setActiveTab("business")}
            className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
              activeTab === "business"
                ? "border-slate-600 bg-slate-800/40"
                : "border-slate-700/50 bg-transparent hover:bg-slate-800/30"
            }`}
          >
            <div
              className={`p-2 rounded-lg ${activeTab === "business" ? "bg-slate-700" : "bg-slate-800/50"}`}
            >
              <Building2
                size={20}
                className={
                  activeTab === "business" ? "text-slate-300" : "text-slate-500"
                }
              />
            </div>
            <div>
              <p
                className={`font-semibold ${activeTab === "business" ? "text-white" : "text-slate-400"}`}
              >
                Business
              </p>
              <p
                className={`text-xs ${activeTab === "business" ? "text-slate-400" : "text-slate-500"}`}
              >
                Company reputation scan
              </p>
            </div>
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-6">
          {/* Full Name / Company Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              {activeTab === "individual" ? "Full Name" : "Company Name"}{" "}
              <span className="text-red-500">*</span>
            </label>
            <div className="relative group">
              {activeTab === "individual" ? (
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  size={18}
                />
              ) : (
                <Building2
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  size={18}
                />
              )}
              <input
                type="text"
                placeholder={
                  activeTab === "individual"
                    ? "e.g., John Davidson"
                    : "e.g., TechCorp Solutions"
                }
                className="w-full bg-slate-800/30 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
          </div>

          {/* URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              {activeTab === "individual"
                ? "Enter your url"
                : "Enter company url"}{" "}
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />
              <input
                type="text"
                placeholder={
                  activeTab === "individual"
                    ? "https://facebook.com/username"
                    : "https://www.company.com"
                }
                className="w-full bg-slate-800/30 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
          </div>

          {/* Keywords */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Additional Keywords
            </label>
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />
              <input
                type="text"
                placeholder={
                  activeTab === "individual"
                    ? "e.g., CEO, Tech Entrepreneur"
                    : "e.g., SaaS, Retail, Logistics"
                }
                className="w-full bg-slate-800/30 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
            <p className="text-xs text-slate-500">
              Add relevant terms to refine search results
            </p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">
              Location (Optional)
            </label>
            <div className="relative">
              <MapPin
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={18}
              />
              <input
                type="text"
                placeholder="e.g., San Francisco, CA"
                className="w-full bg-slate-800/30 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 flex gap-4 p-5 bg-slate-800/40 border border-slate-700/50 rounded-xl">
          <Lightbulb className="text-slate-300 shrink-0" size={22} />
          <div>
            <h4 className="text-sm font-semibold text-white mb-1">
              What happens next?
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our AI will scan thousands of online sources to analyze your{" "}
              {activeTab === "individual" ? "personal" : "business"} reputation.
              This typically takes 3-5 minutes. You&apos;ll receive a
              comprehensive report with actionable insights and recommendations.
            </p>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <Link href="/user-dashboard/dashboard-overview">
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors">
              <X size={18} />
              <span>Cancel</span>
            </button>
          </Link>
          <Link href="/user-dashboard/dashboard-overview/reputation-scan/reputation-analysis-progress">
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-400 transition-all shadow-[0_0_15px_rgba(14,165,233,0.4)]">
              <ScanSearch size={18} />
              <span>Start Reputation Scan</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ReputationScanForm;
