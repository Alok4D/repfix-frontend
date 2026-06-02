"use client";

interface Props {
    onCancel: () => void;
    onConfirm: () => void;
    amount: number;
    txnId: string;
    type?: "Full" | "Partial";
    isLoading?: boolean;
}

export default function ConfirmRefundContent({
    onCancel,
    onConfirm,
    amount,
    txnId,
    type = "Full",
    isLoading = false,
}: Props) {
    return (
        <div className="text-center space-y-4">
            <div className="flex justify-center items-center bg-red-500/15 backdrop-blur-sm w-12 h-12 rounded-full mx-auto border border-red-500/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 16H12.01" stroke="#C63A39" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 8V12" stroke="#C63A39" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15.312 2C15.8424 2.00011 16.351 2.2109 16.726 2.586L21.414 7.274C21.7891 7.64899 21.9999 8.15761 22 8.688V15.312C21.9999 15.8424 21.7891 16.351 21.414 16.726L16.726 21.414C16.351 21.7891 15.8424 21.9999 15.312 22H8.688C8.15761 21.9999 7.64899 21.7891 7.274 21.414L2.586 16.726C2.2109 16.351 2.00011 15.8424 2 15.312V8.688C2.00011 8.15761 2.2109 7.64899 2.586 7.274L7.274 2.586C7.64899 2.2109 8.15761 2.00011 8.688 2H15.312Z" stroke="#C63A39" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <h2 className="text-xl font-semibold text-[#319EF6]">Confirm Refund</h2>

            <p className="text-sm text-white">
                You are about to refund {""}
                <span className="text-blue-400 font-semibold">${amount.toFixed(2)}</span>{" "}
                to this user. This action will be logged and cannot be undone immediately
            </p>

            {/* Info Box */}
            <div className="border border-slate-700 rounded-lg p-3 text-left text-sm bg-[#FFFFFF]/5">
                <div className="flex justify-between">
                    <span className="text-slate-400 font-normal text-base">Transaction ID:</span>
                    <span className="text-blue-400 font-normal text-base truncate ml-4" title={txnId}>{txnId}</span>
                </div>
                <div className="flex justify-between mt-1">
                    <span className="text-slate-400 font-normal text-base">Refund Amount:</span>
                    <span className="text-blue-400 font-medium text-base">${amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mt-1">
                    <span className="text-slate-400 font-normal text-base">Type:</span>
                    <span className="text-blue-400 font-normal text-base">{type}</span>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
                <button 
                    onClick={onCancel} 
                    disabled={isLoading}
                    className="flex-1 py-3 rounded-lg border border-[#319EF6] text-[#319EF6] hover:bg-[#319EF6]/10 transition-colors disabled:opacity-50"
                >
                    Cancel
                </button>
                <button
                    onClick={onConfirm}
                    disabled={isLoading}
                    className="flex-1 py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    {isLoading ? "Processing..." : "Confirm Refund"}
                </button>
            </div>
        </div>
    );
}
