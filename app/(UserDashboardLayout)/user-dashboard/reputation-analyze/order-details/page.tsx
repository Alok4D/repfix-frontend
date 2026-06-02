"use client";

import {
  CheckCircle2,
  Clock,
  FileText,
  Paperclip,
  Send,
  User,
} from "lucide-react";

const order = {
  id: "#342156",
  status: "In Review",
  submissionDate: "February 17, 2026",
  estimatedCompletion: "February 27, 2026",
  serviceType: "Article Removal Service",
  paymentAmount: "$350.00",
  url: "https://newsdaily.com/2024/company-criticism-customer-service",
  reason: "Content contains factually inaccurate statements.",
};

const timeline = [
  { title: "Order Placed", time: "Feb 17, 2026 - 2:30 PM", state: "done" },
  {
    title: "Assigned to Employee",
    time: "Feb 17, 2026 - 3:15 PM",
    state: "done",
  },
  { title: "In Review", time: "Feb 17, 2026 - 4:00 PM", state: "current" },
  { title: "In Progress", time: "Pending", state: "pending" },
  { title: "Completed", time: "Pending", state: "pending" },
] as Array<{
  title: string;
  time: string;
  state: "done" | "current" | "pending";
}>;

const chatMessages = [
  {
    id: "chat-1",
    role: "user" as const,
    author: "Sarah Mitchell",
    time: "Feb 17, 2026 - 4:15 PM",
    text: "Thank you! Do you need any additional documentation from my side?",
  },
  {
    id: "chat-2",
    role: "support" as const,
    author: "Customer Care",
    time: "Feb 17, 2026 - 4:32 PM",
    text: "Hello! I've been assigned to your Article Removal case. I've reviewed your submission and the supporting evidence looks strong. I'll be reaching out to the publisher today.",
  },
  {
    id: "chat-3",
    role: "user" as const,
    author: "Sarah Mitchell",
    time: "Feb 17, 2026 - 4:45 PM",
    text: "No, the documentation you provided is sufficient for now. Please keep me updated on the publisher's response.",
  },
];

export default function Page() {
  return (
    <div className="w-full text-slate-300 font-sans">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="mb-2 text-2xl font-bold text-white md:text-3xl">
            Order Details
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-slate-400">
              Order ID:{" "}
              <span className="font-mono text-slate-200">{order.id}</span>
            </span>
            <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold uppercase text-blue-400">
              {order.status}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Submission Date: {order.submissionDate}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-xl border border-slate-800 bg-[#161d2f] p-6">
            <div className="mb-6 flex items-center gap-2 font-semibold text-white">
              <FileText className="h-5 w-5 text-sky-400" />
              <h2>Order Summary</h2>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
              <SummaryItem label="Service Type" value={order.serviceType} />
              <SummaryItem
                label="Payment Amount"
                value={order.paymentAmount}
                alignRight
              />
              <div className="col-span-2">
                <SummaryItem
                  label="Submitted URL"
                  value={order.url}
                  valueClassName="break-all text-sky-400"
                />
              </div>
              <div className="col-span-2">
                <SummaryItem
                  label="Removal Reason"
                  value={order.reason}
                  valueClassName="leading-relaxed"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-xs uppercase tracking-widest text-slate-500">
                Uploaded Files
              </p>
              <div className="flex flex-wrap gap-2">
                {["evidence-document.pdf", "screenshot.png"].map((file) => (
                  <span
                    key={file}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#0f172a] px-3 py-2 text-sm text-slate-300"
                  >
                    <Paperclip className="h-3.5 w-3.5 text-slate-500" />
                    {file}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-blue-500/20 bg-blue-500/5 p-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="font-bold text-blue-400">Service Notes:</span>{" "}
                Legal team will review within 24 hours and contact the
                publisher.
              </p>
            </div>
          </section>

          <section className="rounded-xl border border-slate-800 bg-[#161d2f] p-6">
            <div className="mb-8 flex items-center gap-2 font-semibold text-white">
              <Clock className="h-5 w-5 text-sky-400" />
              <h2>Order Timeline</h2>
            </div>

            <div>
              {timeline.map((item, index) => (
                <TimelineItem
                  key={item.title}
                  title={item.title}
                  time={item.time}
                  state={item.state}
                  last={index === timeline.length - 1}
                />
              ))}
            </div>
          </section>
        </div>

        <section
          className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#161d2f] lg:col-span-5"
          style={{ minHeight: 560 }}
        >
          <div className="border-b border-slate-800 p-6">
            <h2 className="font-semibold text-white">Order Chat</h2>
            <p className="text-xs text-slate-500">Order {order.id}</p>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            {chatMessages.map((message) => (
              <ChatBubble key={message.id} {...message} />
            ))}
          </div>

          <div className="border-t border-slate-800 bg-[#0f1627] p-4">
            <div className="flex items-center gap-3 rounded-xl border border-slate-700 bg-[#0b1220] px-4 py-3">
              <Paperclip className="h-4 w-4 shrink-0 text-slate-500" />
              <input
                type="text"
                readOnly
                placeholder="Type your message..."
                className="flex-1 bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-600"
              />
              <button className="rounded-lg bg-sky-500 p-2 text-white transition-colors hover:bg-sky-400">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-6 text-xs text-slate-500">
        Estimated Completion: {order.estimatedCompletion}
      </div>
    </div>
  );
}

function SummaryItem({
  label,
  value,
  alignRight = false,
  valueClassName = "text-slate-200",
}: {
  label: string;
  value: string;
  alignRight?: boolean;
  valueClassName?: string;
}) {
  return (
    <div className={alignRight ? "text-right" : ""}>
      <p className="mb-1 text-xs uppercase tracking-wider text-slate-500">
        {label}
      </p>
      <p className={`text-sm ${valueClassName}`}>{value}</p>
    </div>
  );
}

function TimelineItem({
  title,
  time,
  state,
  last,
}: {
  title: string;
  time: string;
  state: "done" | "current" | "pending";
  last?: boolean;
}) {
  const tone =
    state === "done"
      ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-500"
      : state === "current"
        ? "border-amber-500/40 bg-amber-500/20 text-amber-500"
        : "border-slate-700 bg-slate-900 text-slate-600";

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={`flex h-6 w-6 items-center justify-center rounded-full border ${tone}`}
        >
          {state === "done" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <Clock className="h-4 w-4" />
          )}
        </div>
        {!last && <div className="mt-1 h-12 w-px bg-slate-800" />}
      </div>

      <div className="pb-6 pt-0.5">
        <div className="flex items-center gap-3">
          <h3
            className={`text-sm font-medium ${state === "pending" ? "text-slate-500" : "text-white"}`}
          >
            {title}
          </h3>
          {state === "current" && (
            <span className="rounded bg-sky-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
              Current
            </span>
          )}
        </div>
        <p className="mt-1 text-xs text-slate-500">{time}</p>
      </div>
    </div>
  );
}

function ChatBubble({
  role,
  author,
  time,
  text,
}: {
  role: "user" | "support";
  author: string;
  time: string;
  text: string;
}) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${isUser ? "border-amber-500/20 bg-amber-500/10 text-amber-400" : "border-sky-500/20 bg-sky-500/10 text-sky-400"}`}
      >
        <User className="h-4 w-4" />
      </div>

      <div className={`max-w-[82%] ${isUser ? "text-right" : "text-left"}`}>
        <p className="mb-1 text-[11px] font-semibold text-slate-500">
          {author}
        </p>
        <div
          className={`rounded-2xl p-3 text-sm leading-relaxed ${isUser ? "rounded-tr-none border border-sky-500/20 bg-sky-500/20 text-slate-100" : "rounded-tl-none border border-slate-800 bg-slate-900/80 text-slate-300"}`}
        >
          {text}
        </div>
        <p className="mt-2 text-[10px] text-slate-500">{time}</p>
      </div>
    </div>
  );
}
