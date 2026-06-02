"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function OrderSuccessfullyPage() {
  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-8 text-slate-300 font-sans">
      <div className="w-full max-w-4xl rounded-2xl border border-slate-800 bg-[#161d2f] px-6 py-8 shadow-2xl sm:px-8 sm:py-10">
        <div className="text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>

          <h1 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
            Order Placed Successfully
          </h1>
          <p className="text-sm text-slate-400">
            Your order has been received and is being processed
          </p>
        </div>

        <div className="mt-6 rounded-xl bg-[#0b1220]/60 p-5">
          <div className="space-y-4 text-sm">
            <DetailRow label="Order ID:" value="GIK48999" />
            <DetailRow label="Service Type" value="Article Removal" />
            <DetailRow label="Status" value="Pending" badge />
            <DetailRow label="Estimated Completion" value="February 27, 2026" />
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#0b1220]/50 p-5">
          <h2 className="mb-4 text-sm font-semibold text-white">
            What Happens Next?
          </h2>
          <ul className="space-y-3 text-xs leading-relaxed text-slate-400">
            <BulletItem text="Our team will review your order within 24 hours" />
            <BulletItem text="You'll receive updates via email and in your order dashboard" />
            <BulletItem text="An assigned specialist will reach out via order chat if additional information is needed" />
            <BulletItem text="Track progress and communicate with our team through the order details page" />
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/user-dashboard/reputation-analyze/order-details"
            className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#3da2ff] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#49a9ff]"
          >
            Go to Order Details
          </Link>
          <Link
            href="/user-dashboard/dashboard-overview"
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-700 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  badge = false,
}: {
  label: string;
  value: string;
  badge?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-400">{label}</span>
      {badge ? (
        <span className="rounded border border-amber-500/50 bg-amber-500/10 px-3 py-0.5 text-xs font-medium text-amber-500">
          {value}
        </span>
      ) : (
        <span className="font-medium text-slate-200">{value}</span>
      )}
    </div>
  );
}

function BulletItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3da2ff]" />
      <span>{text}</span>
    </li>
  );
}
