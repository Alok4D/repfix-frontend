"use client";

import React, { useState } from 'react';
import { ArrowLeft, Upload } from 'lucide-react';
import OrderPlacedSuccessfully from '../components/OrderPlaceSuccessfully';

const OrderCheckout = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    if (isSubmitted) {
        return <OrderPlacedSuccessfully />;
    }

    return (
        <div className="text-slate-300 font-sans">
            <div className="w-full">
                {/* Header */}
                <div className="mb-8">
                    <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm mb-4">
                        <ArrowLeft size={16} /> Back
                    </button>
                    <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">Order — Article Removal</h1>
                    <p className="text-slate-400 text-sm">Provide required information to begin processing</p>
                </div>

                {/* Form Container */}
                <div className="bg-[#1e293b]/30 border border-slate-800 rounded-2xl p-8 space-y-8 shadow-xl">
                    <h2 className="text-xl font-bold text-white">Service Information</h2>

                    {/* Input Fields */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">
                                Article URL <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="https://example.com/article"
                                className="w-full bg-[#0b1120]/50 border border-slate-700 rounded-lg py-3 px-4 text-slate-200 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">
                                Reason for Removal <span className="text-rose-500">*</span>
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Explain why this article should be removed"
                                className="w-full bg-[#0b1120]/50 border border-slate-700 rounded-lg py-3 px-4 text-slate-200 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-300">Additional Notes</label>
                            <textarea
                                rows={5}
                                placeholder="Any additional context or information"
                                className="w-full bg-[#0b1120]/50 border border-slate-700 rounded-lg py-3 px-4 text-slate-200 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                            />
                        </div>
                    </div>

                    {/* Upload Section */}
                    <div className="space-y-4">
                        <label className="text-sm font-medium text-slate-300">Supporting Documents</label>
                        <div className="border-2 border-dashed border-slate-700 bg-[#0b1120]/30 rounded-xl p-10 flex flex-col items-center justify-center text-center space-y-4">
                            <div className="p-3 bg-slate-800 rounded-full">
                                <Upload size={24} className="text-slate-400" />
                            </div>
                            <div>
                                <p className="text-slate-200 font-medium">Upload supporting evidence</p>
                                <p className="text-xs text-slate-500 mt-1">PDF, DOC, DOCX, JPG, PNG up to 10MB</p>
                            </div>
                            <button className="bg-slate-800 hover:bg-slate-700 text-blue-400 border border-blue-500/30 px-6 py-2 rounded-lg text-sm font-bold transition-all">
                                Choose file
                            </button>
                        </div>
                        <p className="text-[11px] text-blue-500/80 leading-relaxed">
                            Upload any documentation that supports your removal request (court orders, trademark certificates, proof of inaccuracy, etc.)
                        </p>
                    </div>

                    {/* Order Summary Box */}
                    <div className="bg-[#0b1120]/50 border border-slate-700 rounded-xl p-6 space-y-4">
                        <h3 className="text-lg font-bold text-white">Order Summary</h3>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-500">Service</span>
                                <span className="text-slate-200 font-medium">Article Removal</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-slate-800 pb-3">
                                <div className="space-y-1">
                                    <span className="text-slate-500 block">Price</span>
                                    <span className="text-slate-500 text-xs">Estimated Delivery</span>
                                    <span className="text-slate-300 text-xs block font-medium">7-14 business days</span>
                                </div>
                                <span className="text-2xl md:text-3xl font-bold text-blue-500 tracking-tight">$299</span>
                            </div>
                            <div className="flex justify-between items-center pt-1">
                                <span className="text-slate-500">Wallet Balance</span>
                                <span className="text-slate-200 font-bold">$2,500</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsSubmitted(true)}
                            className="w-full bg-[#3b82f6] hover:bg-blue-600 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-blue-500/20 active:scale-[0.99] mt-2"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderCheckout;