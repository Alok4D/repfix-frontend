"use client";

import { useState } from "react";
import { User, Building2, Scan } from 'lucide-react'
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export default function ScanPanel() {
  const [activeType, setActiveType] = useState("individual");

  return (
    <div className=" text-white font-sans selection:bg-blue-500/30 ">

      {/* SECTION 1: SCAN FORM */}
      <section className="relative pt-10 pb-16 px-6 flex justify-center items-center bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent">


        <Card className="z-10 w-full bg-transparent max-w-xl border-gray-400/30 backdrop-blur-sm p-8 rounded-3xl shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] relative overflow-hidden">
          {/* Subtle card internal glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-300 mb-3 block">Scan Type</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setActiveType("individual")}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${activeType === "individual"
                    ? "border-white bg-white text-black"
                    : "border-gray-700 bg-transparent text-gray-400 hover:bg-white/5"
                    }`}
                >
                  <div className={`${activeType === "individual" ? "bg-black text-white" : "bg-gray-800 text-gray-400"} p-2 rounded-lg`}>
                    <User size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Individual</p>
                    <p className="text-[10px] opacity-70">Personal reputation scan</p>
                  </div>
                </button>
                <button
                  onClick={() => setActiveType("business")}
                  className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer ${activeType === "business"
                    ? "border-white bg-white text-black"
                    : "border-gray-700 bg-transparent text-gray-400 hover:bg-white/5"
                    }`}
                >
                  <div className={`${activeType === "business" ? "bg-black text-white" : "bg-gray-800 text-gray-400"} p-2 rounded-lg`}>
                    <Building2 size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Business</p>
                    <p className="text-[10px]">Company reputation scan</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">
                {activeType === "individual" ? "Full Name" : "Business Name"} <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                {activeType === "individual" ? (
                  <User className="absolute left-3 top-3 text-gray-500" size={18} />
                ) : (
                  <Building2 className="absolute left-3 top-3 text-gray-500" size={18} />
                )}
                <Input
                  placeholder={activeType === "individual" ? "e.g., John Davidson" : "e.g., Acme Corp"}
                  className="pl-10 bg-transparent border-gray-700 h-12 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Enter your url <span className="text-red-500">*</span></label>
              <Input placeholder="https://rakibulislam/facebook.com/" className="bg-transparent border-gray-700 h-12 focus:ring-blue-500" />
            </div>


            <Button asChild className="w-full h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold text-lg flex gap-2">
              <Link href="/login">
                <Scan size={22} /> Start Reputation Scan
              </Link>
            </Button>

          </div>
        </Card>
      </section>
    </div>
  )
}
