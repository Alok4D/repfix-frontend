"use client";
import { Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { useUpdateOrderMutation } from "@/lib/feature/adminOrder/adminOrderApi";
import { toast } from "sonner";

interface InternalNotesProps {
    orderId: string;
    initialNote?: string;
}

export const InternalNotes = ({ orderId, initialNote }: InternalNotesProps) => {
    const [note, setNote] = useState(initialNote || "");
    const [updateOrder, { isLoading }] = useUpdateOrderMutation();

    useEffect(() => {
        if (initialNote) {
            setNote(initialNote);
        }
    }, [initialNote]);

    const handleSave = async () => {
        if (!orderId) return;

        try {
            await updateOrder({
                id: orderId,
                body: { adminNote: note }
            }).unwrap();
            toast.success("Internal note saved successfully");
        } catch (error: any) {
            toast.error(error?.data?.message || "Failed to save note");
        }
    };

    return (
        <div className="bg-[#1e293b]/60 border border-slate-700/50 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
                <Shield className="h-4 w-4 text-amber-500" />
                <h2 className="font-semibold text-white text-sm">Internal Notes (Admin Only)</h2>
            </div>

            <div className="space-y-4">
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full bg-[#0f172a] border border-slate-700/50 rounded-lg p-4 text-sm text-white placeholder:text-gray-500 min-h-[120px] outline-none focus:border-slate-500 transition-colors"
                    placeholder="Add private notes about this order..."
                ></textarea>

                <div className="flex justify-end">
                    <button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="bg-[#3b82f6] hover:bg-blue-600 disabled:opacity-50 text-white px-5 py-2.5 rounded text-sm font-medium transition-colors"
                    >
                        {isLoading ? "Saving..." : "Save Note"}
                    </button>
                </div>
            </div>
        </div>
    );
};

