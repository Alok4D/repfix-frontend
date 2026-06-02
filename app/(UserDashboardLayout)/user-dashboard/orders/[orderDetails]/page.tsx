"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Clock,
  Download,
  FileIcon,
  FileText,
  ImageIcon,
  Paperclip,
  Send,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useGetOrderByIdQuery } from "@/lib/feature/order/orderApi";
import { Loader, AlertCircle } from "lucide-react";

interface Attachment {
  name: string;
  type: "image" | "file";
  url: string;
}

interface Message {
  id: string;
  sender: string;
  role: "user" | "support";
  text: string;
  time: string;
  avatar: string;
  attachments: Attachment[];
}

import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { SupportChat } from "@/components/admin/SupportChat";

const OrderDetails = () => {
  const params = useParams();
  const orderId = params.orderDetails as string;
  const { data, isLoading, isError } = useGetOrderByIdQuery(orderId);
  const { data: userData } = useGetMeQuery(undefined);
  const order = data?.data;
  const currentUser = userData?.data;

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-500">
          <Loader className="h-12 w-12 animate-spin text-blue-500" />
          <p className="text-xs font-black uppercase tracking-[0.3em]">Loading Order Details...</p>
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Failed to load order</h2>
        <p className="text-slate-500 font-medium text-sm">We couldn't find the order you're looking for.</p>
      </div>
    );
  }

  const status = order.status.charAt(0).toUpperCase() + order.status.slice(1).toLowerCase().replace('_', ' ');
  const finalReport = order.workflow?.finalReport ? JSON.parse(order.workflow.finalReport) : null;

  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start mb-8 gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Order Details
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-slate-400">
                Order ID:{" "}
                <span className="text-slate-200 font-mono">#{order.orderId || order.id}</span>
              </span>
              <span className={`px-2 py-0.5 rounded border font-bold uppercase text-[10px] ${
                order.status === 'PENDING' ? 'border-slate-500/30 bg-slate-500/10 text-slate-400' :
                order.status === 'COMPLETED' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' :
                'border-blue-500/30 bg-blue-500/10 text-blue-400'
              }`}>
                {status}
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">
              Submission Date:{" "}
              <span className="text-slate-300">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </p>
            <p className="text-sm text-slate-500">
              Last Update:{" "}
              <span className="text-slate-300">
                {order.updatedAt ? new Date(order.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}
              </span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-7 space-y-6">
            {/* Order Summary Card */}
            <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6 text-blue-400">
                <FileText size={20} />
                <h2 className="text-white font-bold">Order Summary</h2>
              </div>
              <div className="space-y-6">
                <div className="flex justify-between flex-wrap gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                      Service Type
                    </p>
                    <p className="text-slate-200">{order.serviceName || order.workflow?.userQuery || 'Custom Service'}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                      Payment Amount
                    </p>
                    <p className="text-white font-bold">${order.amount}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                    Submitted URL / Query
                  </p>
                  <p className="text-blue-400 text-sm hover:underline cursor-pointer break-all">
                    {order.workflow?.userQuery || 'No data provided'}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">
                    Order Verdict / Summary
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {finalReport?.verdict || 'No verdict available yet.'}
                  </p>
                </div>
                <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    <span className="text-blue-400 font-bold">
                      Service Notes:
                    </span>{" "}
                    Legal team will review within 24 hours and contact the
                    publisher.
                  </p>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-[#1e293b]/30 border border-slate-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-8 text-blue-400">
                <Clock size={20} />
                <h2 className="text-white font-bold">Order Timeline</h2>
              </div>
              <div className="space-y-0 ml-2">
                <div className="relative pl-8 pb-10 border-l border-slate-700">
                  <div className="absolute -left-2.25 top-0 bg-[#0b1120]">
                    <CheckCircle2
                      size={18}
                      fill="currentColor"
                      className="text-emerald-500 bg-[#0b1120] rounded-full"
                    />
                  </div>
                  <p className="text-sm text-slate-200 font-bold">
                    Order Placed
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                {order.status !== 'COMPLETED' && (
                  <div className="relative pl-8 pb-10 border-l border-slate-700">
                    <div className={`absolute -left-2.25 top-0 bg-[#0b1120] ${order.status === 'PENDING' ? 'text-amber-500' : 'text-blue-500'}`}>
                      <Clock size={18} fill="currentColor" />
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm text-slate-200 font-bold">
                          {status}
                        </p>
                        <p className="text-xs text-slate-500">
                          Last Updated: {new Date(order.updatedAt).toLocaleString()}
                        </p>
                        <p className="text-xs text-blue-400 mt-2">
                          {order.status === 'PENDING' ? 'Awaiting assignment...' : 'Processing your request...'}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="relative pl-8">
                  <div className={`absolute -left-2.25 top-0 bg-[#0b1120] ${order.status === 'COMPLETED' ? 'text-emerald-500' : 'text-slate-700'}`}>
                    {order.status === 'COMPLETED' ? <CheckCircle2 size={18} fill="currentColor" /> : <Circle size={18} />}
                  </div>
                  <p className={`text-sm font-bold ${order.status === 'COMPLETED' ? 'text-slate-200' : 'text-slate-500'}`}>Completed</p>
                  {order.status === 'COMPLETED' && (
                    <p className="text-xs text-slate-500">
                      {new Date(order.updatedAt).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Chat */}
          <div className="col-span-12 lg:col-span-5 h-[600px] lg:h-[700px] overflow-hidden sticky top-24">
            {currentUser && (
              <SupportChat 
                orderId={order.orderId || order.id} 
                currentUser={{
                  id: currentUser.id,
                  name: currentUser.name,
                  role: currentUser.role
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
