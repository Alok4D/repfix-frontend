"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BasicInfo } from './basic-info';
import { InfoBlock } from './info-block';
import { RefundSection } from './RefundSection';
import { Modal } from "@/components/common/Modal";
import ModalContent from "./ModalContent";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import ConfirmRefundContent from "./ConfirmRefundContent";
import { TransactionData } from '@/lib/types/transaction';
import { useGetPaymentByIdQuery, useRefundPaymentMutation } from "@/lib/feature/payment/paymentApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { PermissionNotice } from "@/components/common/PermissionNotice";

export default function PaymentDetails() {
    const params = useParams();
    const id = params.id as string;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const router = useRouter();
    const {
        data: meData,
        isLoading: isMeLoading,
        isFetching: isMeFetching,
    } = useGetMeQuery(undefined);
    const normalizedRole = meData?.data?.role?.trim().toUpperCase();
    const isRestrictedRole = normalizedRole === "EMPLOYEE" || normalizedRole === "MANAGER";
    const canViewTransactions = Boolean(meData?.data?.permissions?.payments?.viewTransactions);
    const canRefundPayments = isRestrictedRole
        ? Boolean(meData?.data?.permissions?.payments?.refundPayments)
        : true;
    const isCheckingPermission = isMeLoading || isMeFetching;

    const { data, isLoading, error } = useGetPaymentByIdQuery(id, {
        skip: isCheckingPermission || !canViewTransactions,
    });
    const payment = data?.data;
    const refundableBalance = payment ? Number((payment.amount - (payment.refundedAmount || 0)).toFixed(2)) : 0;
    const isAlreadyRefunded = payment?.paymentStatus === "REFUNDED";
    const refundRestrictionReason = isRestrictedRole && !canRefundPayments
        ? "You do not have permission to process refunds."
        : undefined;

    const [selectedRefundAmount, setSelectedRefundAmount] = useState<number>(0);
    const [selectedRefundType, setSelectedRefundType] = useState<'full' | 'partial'>('full');
    const [refundPayment, { isLoading: isRefunding }] = useRefundPaymentMutation();

    const handleInitiateRefund = () => {
        if (!canRefundPayments) {
            toast.error("You do not have permission to process refunds.");
            return;
        }

        if (isAlreadyRefunded) {
            toast.info("This transaction is already refunded.");
            return;
        }

        setIsModalOpen(true);
        setConfirmOpen(false);
    };

    const handleConfirmStep = (amount: number, type: 'full' | 'partial') => {
        if (!canRefundPayments) {
            toast.error("You do not have permission to process refunds.");
            return;
        }

        if (isAlreadyRefunded) {
            toast.info("This transaction is already refunded.");
            return;
        }

        if (!amount || amount <= 0) {
            toast.error("Refund amount must be greater than 0.");
            return;
        }

        if (amount > refundableBalance) {
            toast.error("Refund amount exceeds refundable balance.");
            return;
        }

        setSelectedRefundAmount(amount);
        setSelectedRefundType(type);
        setConfirmOpen(true);
    };

    const handleRefundConfirm = async () => {
        if (!canRefundPayments) {
            toast.error("You do not have permission to process refunds.");
            return;
        }

        if (isAlreadyRefunded) {
            toast.info("This transaction is already refunded.");
            return;
        }

        if (
            selectedRefundType === "partial" &&
            (!selectedRefundAmount || selectedRefundAmount <= 0 || selectedRefundAmount > refundableBalance)
        ) {
            toast.error("Please provide a valid refund amount.");
            return;
        }

        try {
            await refundPayment({
                paymentId: id,
                amount: selectedRefundType === 'partial' ? selectedRefundAmount : undefined
            }).unwrap();

            setIsModalOpen(false);
            toast.success("Refund processed successfully!");
        } catch (err: unknown) {
            const message =
                typeof err === "object" &&
                err !== null &&
                "data" in err &&
                typeof (err as { data?: { message?: string } }).data?.message === "string"
                    ? (err as { data?: { message?: string } }).data?.message
                    : "Failed to process refund";
            toast.error(message);
        }
    };

    if (isCheckingPermission || isLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full rounded-lg" />
                <Skeleton className="h-[400px] w-full rounded-lg" />
                <Skeleton className="h-[200px] w-full rounded-lg" />
            </div>
        );
    }

    if (!canViewTransactions) {
        return (
            <PermissionNotice
                title="Transaction Details Access Restricted"
                description="You do not have permission to view transaction details. Please contact your administrator."
            />
        );
    }

    if (error || !payment) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mb-4 opacity-50" />
                <h2 className="text-xl font-semibold text-white mb-2">Failed to load payment details</h2>
                <button onClick={() => router.back()} className="mt-4 text-[#319EF6] hover:underline">
                    Go Back
                </button>
            </div>
        );
    }

    const transactionData: TransactionData = {
        id: payment.id,
        status: (payment.paymentStatus.charAt(0) + payment.paymentStatus.slice(1).toLowerCase()) as "Completed" | "Pending" | "Failed",
        type: 'Payment',
        user: {
            name: payment.user.name,
            email: payment.user.email
        },
        originalAmount: payment.amount,
        refundedAmount: payment.refundedAmount || 0,
        refundableBalance: Number((payment.amount - (payment.refundedAmount || 0)).toFixed(2)),
        orderId: payment.order.orderId,
        createdAt: new Date(payment.createdAt).toLocaleString('en-US', {
            month: 'long', day: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit',
            hour12: false
        }),
        paymentMethod: payment.gateway,
        gatewayRef: payment.transactionId || 'N/A',
        description: payment.order.serviceName
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Transaction Details</h1>
                    <p className="text-slate-400 text-sm font-mono mt-1">ID: {transactionData.id}</p>
                </div>
                <div className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold",
                    payment.paymentStatus === "COMPLETED"
                        ? "text-emerald-400 bg-emerald-400/5 border-emerald-400/20"
                        : payment.paymentStatus === "REFUNDED"
                            ? "text-rose-400 bg-rose-400/5 border-rose-400/20"
                            : "text-amber-400 bg-amber-400/5 border-amber-400/20"
                )}>
                    {payment.paymentStatus === "COMPLETED" ? <CheckCircle2 size={18} /> : payment.paymentStatus === "REFUNDED" ? <AlertCircle size={18} /> : <Clock size={18} />}
                    <span className="capitalize">{payment.paymentStatus.toLowerCase()}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content Area (Left 2 columns) */}
                <div className="lg:col-span-2 space-y-6">
                    <BasicInfo data={transactionData} />

                    {/* Metadata Card */}
                    <Card className="bg-[#111827] border-slate-800/60 shadow-none rounded-xl overflow-hidden">
                        <CardHeader className="bg-slate-800/20 border-b border-slate-800/50 py-4 px-6">
                            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                                Technical Metadata
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <InfoBlock label="Payment Gateway">
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="h-2 w-2 rounded-full bg-blue-500" />
                                        <span className="text-slate-300 text-sm font-medium">
                                            {transactionData.paymentMethod}
                                        </span>
                                    </div>
                                </InfoBlock>

                                <InfoBlock label="Gateway Transaction ID">
                                    <div className="mt-1">
                                        <code className="bg-[#1f2937] px-3 py-1.5 rounded text-[12px] text-blue-400 font-mono border border-slate-700/50">
                                            {transactionData.gatewayRef}
                                        </code>
                                    </div>
                                </InfoBlock>

                                <InfoBlock label="Transaction Narrative" className="col-span-1 sm:col-span-2">
                                    <div className="mt-1 bg-slate-800/30 p-4 rounded-lg border border-slate-800/50">
                                        <p className="text-slate-400 text-sm font-normal leading-relaxed italic">
                                            &quot;{transactionData.description}&quot;
                                        </p>
                                    </div>
                                </InfoBlock>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar area (Right 1 column) */}
                <div className="space-y-6">
                    <Card className="bg-[#111827] border-slate-800/60 shadow-none rounded-xl overflow-hidden">
                        <CardHeader className="bg-slate-800/20 border-b border-slate-800/50 py-4 px-6">
                            <CardTitle className="text-sm font-bold text-slate-200 uppercase tracking-widest">
                                Financial Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            <div className="flex justify-between items-center py-2 border-b border-slate-800/50">
                                <span className="text-slate-400 text-sm">Original Amount</span>
                                <span className="text-white font-bold">${transactionData.originalAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 border-b border-slate-800/50">
                                <span className="text-slate-400 text-sm">Total Refunded</span>
                                <span className="text-rose-400 font-bold">-${transactionData.refundedAmount.toFixed(2)}</span>
                            </div>
                        
                        </CardContent>
                    </Card>

                    <RefundSection
                        balance={transactionData.refundableBalance}
                        isRefunded={isAlreadyRefunded}
                        isDisabled={!canRefundPayments}
                        disabledReason={refundRestrictionReason}
                        onInitiate={handleInitiateRefund}
                    />
                </div>
            </div>

            <Modal
                open={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setConfirmOpen(false);
                }}
                title="Process Refund"
                description="Manage transaction refunds securely"
                className="max-w-xl"
            >
                {!confirmOpen ? (
                    <ModalContent
                        onClose={() => setIsModalOpen(false)}
                        onConfirmStep={handleConfirmStep}
                        originalAmount={transactionData.originalAmount}
                        alreadyRefundedAmount={transactionData.refundedAmount}
                        refundableAmount={transactionData.refundableBalance}
                    />
                ) : (
                    <ConfirmRefundContent
                        amount={selectedRefundAmount}
                        txnId={transactionData.id}
                        type={selectedRefundType === 'full' ? 'Full' : 'Partial'}
                        onCancel={() => setConfirmOpen(false)}
                        onConfirm={handleRefundConfirm}
                        isLoading={isRefunding}
                    />
                )}
            </Modal>
        </div>
    );
}
