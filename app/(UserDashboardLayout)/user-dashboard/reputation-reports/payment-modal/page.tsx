"use client";

import { ArrowLeft, CheckCircle2, Wallet } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetOrderByIdQuery } from "@/lib/feature/order/orderApi";
import { Loader, AlertCircle } from "lucide-react";
import { Suspense } from "react";
import { useCreateCheckoutSessionMutation } from "@/lib/feature/payment/paymentApi";
import { toast } from "sonner";


function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { data, isLoading, isError } = useGetOrderByIdQuery(orderId as string, {
    skip: !orderId,
  });
  const [createCheckoutSession, { isLoading: isProcessing }] = useCreateCheckoutSessionMutation();

  const handleConfirmOrder = async () => {
    if (!orderId) {
      toast.error("Order ID is missing");
      return;
    }

    try {
      const response = await createCheckoutSession({ orderId }).unwrap();
      if (response.success && response.data) {
        // Redirect to Stripe checkout URL
        window.location.href = response.data;
      } else {
        toast.error("Failed to create checkout session");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Something went wrong during checkout");
    }
  };
  console.log(data)
  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-500">
          <Loader className="h-10 w-10 animate-spin text-sky-500" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em]">Loading Order Details...</p>
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Order Fetch Failed</h2>
          <p className="text-slate-500 font-medium text-sm">We couldn't retrieve the details for this order.</p>
        </div>
        <Link 
          href="/user-dashboard/reputation-reports"
          className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-2xl font-bold transition-all active:scale-95 shadow-xl"
        >
          Back to Reports
        </Link>
      </div>
    );
  }

  const order = data.data;

  return (
    <div className="w-full max-w-3xl mx-auto animate-in slide-in-from-bottom-6 duration-700 text-slate-300">
      <button
        onClick={() => router.back()}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-sky-500 transition-colors hover:text-sky-400"
      >
        <ArrowLeft size={14} />
        Back
      </button>

      <h1 className="mb-8 text-2xl font-bold text-white md:text-3xl">
        Payment Confirmation
      </h1>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#161d2f] shadow-2xl ring-1 ring-white/5">
        <div className="border-b border-slate-800/50 bg-linear-to-b from-sky-500/5 to-transparent p-10 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
            <Wallet className="text-sky-400" size={24} />
          </div>
          <h2 className="mb-1 text-xl font-bold text-white md:text-2xl">
            {order.serviceName || order.workflow?.userQuery}
          </h2>
          <p className="text-xs text-slate-500">
            Order ID: {order.orderId}
          </p>
        </div>

        <div className="space-y-6 p-8">
          <Card title="Order Summary">
            <Row
              label="Service"
              value={order.serviceName || order.workflow?.userQuery}
              valueClassName="text-sky-400"
            />
            <Row
              label="User Query"
              value={order.workflow?.userQuery}
              valueClassName="text-slate-500 italic break-all text-right"
            />
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="text-sm font-bold text-white">Total Price</span>
              <span className="text-2xl font-bold text-sky-500">
                ${order.amount}
              </span>
            </div>
          </Card>

       

   
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <button
              onClick={() => router.back()}
              className="rounded-md border border-slate-700 py-3.5 text-center text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmOrder}
              disabled={isProcessing}
              className="rounded-md bg-sky-500 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-sky-400 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  Processing...
                </>
              ) : (
                "Confirm & Place Order"
              )}
            </button>
          </div>

          <p className="px-10 text-center text-[10px] leading-relaxed text-slate-500">
            By confirming this order, you agree to our Terms of Service.
            Completion times are estimates.
          </p>
        </div>
      </section>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 rounded-xl border border-slate-800 bg-[#0b0f1a]/50 p-6">
      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
        {title}
      </p>
      {children}
    </div>
  );
}

function Row({
  label,
  value,
  valueClassName = "text-slate-300",
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 text-xs font-medium">
      <span className="text-slate-400">{label}</span>
      <span className={valueClassName}>{value}</span>
    </div>
  );
}

export default function PaymentModalPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader className="animate-spin text-sky-500" /></div>}>
      <PaymentContent />
    </Suspense>
  );
}
