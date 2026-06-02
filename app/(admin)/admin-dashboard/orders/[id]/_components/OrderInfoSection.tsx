"use client";
import { useState, useRef } from "react";
import { FileText, MessageSquare, Paperclip, Send, User } from "lucide-react";
import { TOrder } from "@/lib/types/adminOrders";
import { TWorkflow } from "@/lib/types/adminSingleOrder";

const INITIAL_MESSAGES = [
    {
        id: 1,
        sender: "admin",
        senderLabel: "Customer Care",
        text: "Thank you! Do you need any additional documentation from my side?",
        time: "Feb 17, 2026 - 4:15 PM",
    },
    {
        id: 2,
        sender: "client",
        senderName: "Sarah Mitchell",
        text: "Hello! I've been assigned to your Article Removal post. I've reviewed your submission and the supporting evidence looks strong. I'll be reaching out to the publisher soon.",
        time: "Feb 17, 2026 - 4:30 PM",
    },
    {
        id: 3,
        sender: "admin",
        senderLabel: "Customer Care",
        text: "Yes, the documentation you provided is sufficient for now. I'll keep you updated on the publisher's response. Typically we hear back within 3-5 business days.",
        time: "Feb 17, 2026 - 4:55 PM",
    },
];

interface OrderInfoSectionProps {
    order?: TOrder & { workflow: TWorkflow | null };
}

export const OrderInfoSection = ({ order }: OrderInfoSectionProps) => {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState("");
    const chatEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Parse finalReport if it exists to get more details
    let reportData = null;
    try {
        if (order?.workflow?.finalReport) {
            reportData = JSON.parse(order.workflow.finalReport);
        }
    } catch (e) {
        console.error("Failed to parse final report JSON", e);
    }

    const openFileExplorer = () => {
        fileInputRef.current?.click();
    };

    const sendMessage = () => {
        const text = input.trim();
        if (!text) return;
        setMessages((prev) => [
            ...prev,
            {
                id: prev.length + 1,
                sender: "admin",
                senderLabel: "Customer Care",
                text,
                time: new Date().toLocaleString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                }),
            },
        ]);
        setInput("");
        setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    };

    return (
        <div className="space-y-6">
            {/* Hidden File Input */}
            <input type="file" ref={fileInputRef} className="hidden" multiple />

            {/* Order Details Card */}
            <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-lg p-6 shadow-xl">
                <div className="flex items-center gap-2 mb-6">
                    <FileText className="h-4 w-4 text-dashboard-primary font-bold" />
                    <h2 className="font-semibold text-white text-sm">Order Details</h2>
                </div>

                {/* Service Type + Payment Amount */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <p className="text-gray-400 text-xs mb-1.5 font-medium uppercase tracking-wider">Service Type</p>
                        <p className="text-gray-200 text-sm font-semibold">{order?.serviceName || "N/A"}</p>
                    </div>
                    <div>
                        <p className="text-gray-400 text-xs mb-1.5 font-medium uppercase tracking-wider">Payment Amount</p>
                        <p className="text-gray-200 text-sm font-semibold">${order?.amount || 0}</p>
                    </div>
                </div>

                {/* Submitted URL / User Query */}
                <div className="mb-6">
                    <p className="text-gray-400 text-xs mb-1.5 font-medium uppercase tracking-wider">Target URL / Query</p>
                    {reportData?.discovered_accounts?.[0]?.profile_url ? (
                        <a href={reportData.discovered_accounts[0].profile_url} target="_blank" rel="noopener noreferrer" className="text-dashboard-primary text-sm hover:underline break-all">
                            {reportData.discovered_accounts[0].profile_url}
                        </a>
                    ) : (
                        <p className="text-gray-200 text-sm">{order?.workflow?.userQuery || "N/A"}</p>
                    )}
                </div>

                {/* Client Information */}
                <div className="mb-6">
                    <p className="text-gray-400 text-xs mb-1.5 font-medium uppercase tracking-wider">Client Email</p>
                    <p className="text-dashboard-primary/90 text-sm font-medium">{order?.user?.email || "N/A"}</p>
                </div>

                {/* Uploaded Files (Static for now, but ready for integration) */}
                <div className="mb-6">
                    <p className="text-gray-400 text-xs mb-2 font-medium uppercase tracking-wider">Attached Evidence</p>
                    <div className="flex flex-wrap gap-3">
                        <div
                            onClick={openFileExplorer}
                            className="flex items-center gap-2 bg-[#0f172a] px-3 py-2 rounded border border-slate-700/50 text-xs text-gray-300 cursor-pointer hover:border-dashboard-primary/30 transition-all hover:-translate-y-0.5"
                        >
                            <Paperclip className="h-3.5 w-3.5 text-dashboard-primary" />
                            order-brief.pdf
                        </div>
                    </div>
                </div>

                {/* Service Notice */}
                <div className="bg-[#172554]/30 border border-dashboard-primary/30 rounded-md p-4 mt-2">
                    <p className="text-sm text-gray-300">
                        <span className="text-dashboard-primary font-bold mr-1">Status Note:</span>
                        {order?.status === "PENDING" ? "Waiting for internal review process." : "Order is currently being handled."}
                    </p>
                </div>
            </div>
        </div>
    );
};