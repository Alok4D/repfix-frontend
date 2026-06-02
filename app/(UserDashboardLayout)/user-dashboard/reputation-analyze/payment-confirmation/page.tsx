"use client";

import { ArrowLeft, CheckCircle2, Wallet } from "lucide-react";
import Link from "next/link";

const orderSummary = {
  service: "Article Removal",
  url: "https://newsdaily.com/2024/company-criticism-customer-service",
  totalPrice: "$350.00",
  currentBalance: "$1250.00",
  serviceCost: "$350.00",
  remainingBalance: "$900.00",
};

export default function Page() {
  return (
    <div className="w-full max-w-4xl animate-in slide-in-from-bottom-6 duration-700 text-slate-300">
      <Link
        href="/user-dashboard/reputation-analyze"
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-sky-500 transition-colors hover:text-sky-400"
      >
        <ArrowLeft size={14} />
        Back
      </Link>

      <h1 className="mb-8 text-2xl font-bold text-white md:text-3xl">
        Payment Confirmation
      </h1>

      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#161d2f] shadow-2xl ring-1 ring-white/5">
        <div className="border-b border-slate-800/50 bg-linear-to-b from-sky-500/5 to-transparent p-10 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 shadow-[0_0_15px_rgba(14,165,233,0.1)]">
            <Wallet className="text-sky-400" size={24} />
          </div>
          <h2 className="mb-1 text-xl font-bold text-white md:text-2xl">
            {orderSummary.service}
          </h2>
          <p className="text-xs text-slate-500">
            Review your order details and confirm payment
          </p>
        </div>

        <div className="space-y-6 p-8">
          <Card title="Order Summary">
            <Row
              label="Service"
              value={orderSummary.service}
              valueClassName="text-sky-400"
            />
            <Row
              label="URL"
              value={orderSummary.url}
              valueClassName="text-slate-500 italic break-all text-right"
            />
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="text-sm font-bold text-white">Total Price</span>
              <span className="text-2xl font-bold text-sky-500">
                {orderSummary.totalPrice}
              </span>
            </div>
          </Card>

          <Card title="Payment Method">
            <Row
              label="Current Wallet Balance"
              value={orderSummary.currentBalance}
              valueClassName="text-white"
            />
            <Row
              label="Service Cost"
              value={`-${orderSummary.serviceCost}`}
              valueClassName="text-white"
            />
            <div className="flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="text-sm font-bold text-emerald-500">
                Remaining Balance
              </span>
              <span className="text-xl font-bold text-emerald-500">
                {orderSummary.remainingBalance}
              </span>
            </div>
          </Card>

          <div className="flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <CheckCircle2 className="shrink-0 text-emerald-500" size={18} />
            <div className="text-xs">
              <p className="font-bold text-emerald-500">Sufficient Balance</p>
              <p className="mt-1 text-slate-400">
                Your wallet has enough balance to complete this order.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <Link
              href="/user-dashboard/reputation-analyze"
              className="rounded-xl border border-slate-700 py-3.5 text-center text-sm font-bold text-slate-400 transition-colors hover:bg-slate-800"
            >
              Cancel
            </Link>
            <Link
              href="/user-dashboard/reputation-analyze/order-placed-successfully"
              className="rounded-xl bg-sky-500 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-sky-400"
            >
              Confirm & Place Order
            </Link>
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
