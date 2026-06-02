import React, { useState } from 'react';

interface ModalContentProps {
    onConfirmStep: (amount: number, type: 'full' | 'partial') => void;
    onClose: () => void;
    originalAmount: number;
    alreadyRefundedAmount: number;
    refundableAmount: number;
}

const ModalContent = ({ 
    onConfirmStep, 
    onClose,
    originalAmount,
    alreadyRefundedAmount,
    refundableAmount
}: ModalContentProps) => {
    const [refundType, setRefundType] = useState<'full' | 'partial'>('full');
    const [partialAmount, setPartialAmount] = useState<string>(refundableAmount.toFixed(2));

    const handleConfirm = () => {
        const amount = refundType === 'full' ? refundableAmount : parseFloat(partialAmount);
        onConfirmStep(amount, refundType);
    };

    return (
        <>
            {/* Amount Summary Box */}
            <div className="bg-transparent p-4 rounded-xl border border-[#319EF6]/30 mb-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[#319EF6] text-sm">Original Amount:</span>
                    <span className="text-[#319EF6] text-sm">${originalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-4">
                    <span className="text-[#319EF6] text-sm">Already Refunded:</span>
                    <span className="text-[#319EF6] text-sm">${alreadyRefundedAmount.toFixed(2)}</span>
                </div>

                <hr className="border-[#319EF6]/20 mb-4" />

                <div className="flex justify-between items-center">
                    <span className="text-[#319EF6] font-bold">Refundable Amount:</span>
                    <span className="text-[#319EF6] font-bold">${refundableAmount.toFixed(2)}</span>
                </div>
            </div>

            {/* Refund Type Selector */}
            <div className="mb-6">
                <label className="block text-sm mb-3">Refund Type</label>
                <div className="flex gap-4">
                    <button
                        onClick={() => setRefundType('full')}
                        className={`flex-1 py-3 rounded-lg border transition-all duration-200 ${refundType === 'full'
                            ? 'bg-[#319EF6] border-[#319EF6] text-white shadow-[0_0_10px_rgba(49,158,246,0.4)]'
                            : 'bg-transparent border-[#319EF6] text-[#319EF6]'
                            }`}
                    >
                        Full Refund
                    </button>
                    <button
                        onClick={() => setRefundType('partial')}
                        className={`flex-1 py-3 rounded-lg border transition-all duration-200 ${refundType === 'partial'
                            ? 'bg-[#319EF6] border-[#319EF6] text-white shadow-[0_0_10px_rgba(49,158,246,0.4)]'
                            : 'bg-transparent border-[#319EF6] text-[#319EF6]'
                            }`}
                    >
                        Partial Refund
                    </button>
                </div>
            </div>

            {/* Partial Refund Amount Input */}
            {refundType === 'partial' && (
                <div className="mb-6">
                    <label className="block text-sm mb-2 text-white">
                        Refund Amount <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#319EF6]">$</span>
                        <input
                            type="number"
                            placeholder="Enter amount"
                            value={partialAmount}
                            onChange={(e) => setPartialAmount(e.target.value)}
                            max={refundableAmount}
                            min={1}
                            className="w-full bg-transparent border border-[#319EF6]/50 rounded-lg py-2.5 pl-7 pr-3 text-sm focus:border-[#319EF6] outline-none transition-colors text-white"
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">Maximum refundable: ${refundableAmount.toFixed(2)}</p>
                </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
                <button onClick={onClose} className="flex-1 py-3 rounded-lg border border-[#319EF6] text-[#319EF6] hover:bg-[#319EF6]/10 transition-colors">
                    Cancel
                </button>
                <button
                    onClick={handleConfirm}
                    className="flex-1 py-3 rounded-lg bg-[#319EF6] text-white font-semibold hover:bg-[#2884cc] transition-colors shadow-lg"
                >
                    Confirm
                </button>
            </div>
        </>
    );
};

export default ModalContent;