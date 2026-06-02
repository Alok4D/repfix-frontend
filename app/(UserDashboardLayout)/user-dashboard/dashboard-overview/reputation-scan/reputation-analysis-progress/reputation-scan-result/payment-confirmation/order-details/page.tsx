import {
  CheckCircle2,
  Clock,
  FileText,
  Info,
  Loader2,
  Paperclip,
  Send,
  User,
} from "lucide-react";

type TimelineStatus = "complete" | "current" | "pending";

interface TimelineItemProps {
  status: TimelineStatus;
  title: string;
  time?: string;
  description?: string;
  last?: boolean;
}

interface ChatMessageProps {
  isUser: boolean;
  name: string;
  time: string;
  message: string;
}

const OrderDetailsPage = () => {
  return (
    <div className="text-slate-300 font-sans">
      <div className="w-full">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Order Details
            </h1>
            <div className="flex items-center gap-3">
              <span className="text-slate-400">Order ID: #342156</span>
              <span className="px-3 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs">
                In Review
              </span>
            </div>
            <p className="text-slate-500 text-sm mt-2">
              Submission Date: February 17, 2026
            </p>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-sm">
              Estimated Completion:{" "}
              <span className="text-white">February 27, 2026</span>
            </p>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Summary & Timeline */}
          <div className="lg:col-span-7 space-y-6">
            {/* Order Summary Card */}
            <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6">
              <div className="flex items-center gap-2 mb-6 text-white font-semibold">
                <FileText className="w-5 h-5 text-blue-400" />
                <h2>Order Summary</h2>
              </div>

              <div className="grid grid-cols-2 gap-y-6 mb-6">
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                    Service Type
                  </p>
                  <p className="text-slate-200">Article Removal Service</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                    Payment Amount
                  </p>
                  <p className="text-white font-bold">$299</p>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                    Submitted URL
                  </p>
                  <a href="#" className="text-blue-400 hover:underline">
                    https://example.com/article
                  </a>
                </div>
                <div className="col-span-2">
                  <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
                    Removal Reason
                  </p>
                  <p className="text-slate-300">
                    Content contains factually inaccurate statements
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-slate-500 text-xs uppercase tracking-wider">
                  Uploaded Files
                </p>
                <div className="flex flex-wrap gap-2">
                  {["evidence-document.pdf", "screenshot.png"].map((file) => (
                    <div
                      key={file}
                      className="flex items-center gap-2 bg-[#0f172a] border border-slate-700 px-3 py-2 rounded-md text-sm"
                    >
                      <Paperclip className="w-3.5 h-3.5 text-slate-500" />
                      {file}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg flex gap-3">
                <Info className="w-5 h-5 text-blue-400 shrink-0" />
                <p className="text-sm">
                  <span className="text-blue-400 font-semibold">
                    Service Notes:
                  </span>{" "}
                  Legal team will review within 24 hours and contact the
                  publisher.
                </p>
              </div>
            </div>

            {/* Order Timeline Card */}
            <div className="bg-[#1e293b] rounded-xl border border-slate-800 p-6">
              <div className="flex items-center gap-2 mb-8 text-white font-semibold">
                <Clock className="w-5 h-5 text-blue-400" />
                <h2>Order Timeline</h2>
              </div>

              <div className="space-y-0">
                <TimelineItem
                  status="complete"
                  title="Order Placed"
                  time="Feb 17, 2026 - 2:30 PM"
                />
                <TimelineItem
                  status="complete"
                  title="Assigned to Employee"
                  time="Feb 17, 2026 - 3:15 PM"
                />
                <TimelineItem
                  status="current"
                  title="In Review"
                  time="Feb 17, 2026 - 4:00 PM"
                  description="Currently in progress..."
                />
                <TimelineItem status="pending" title="In Progress" />
                <TimelineItem status="pending" title="Completed" last />
              </div>
            </div>
          </div>

          {/* Right Column: Order Chat */}
          <div className="lg:col-span-5 flex flex-col h-full min-h-150 bg-[#1e293b] rounded-xl border border-slate-800">
            <div className="p-6 border-b border-slate-800">
              <h2 className="text-white font-semibold">Order Chat</h2>
              <p className="text-slate-500 text-xs">Order #efined</p>
            </div>

            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <ChatMessage
                isUser={true}
                name="Sarah Mitchell"
                time="Feb 17, 2026 - 4:15 PM"
                message="Thank you! Do you need any additional documentation from my side?"
              />
              <ChatMessage
                isUser={false}
                name="Customer Care"
                time="Feb 17, 2026 - 4:32 PM"
                message="Hello! I've been assigned to your Article Removal case. I've reviewed your submission and the supporting evidence looks strong. I'll be reaching out to the publisher today."
              />
              <ChatMessage
                isUser={true}
                name="Sarah Mitchell"
                time="Feb 17, 2026 - 4:15 PM"
                message="No, the documentation you provided is sufficient for now. I'll keep you updated on the publisher's response. Typically we hear back within 5-7 business days."
              />
            </div>

            <div className="p-4 bg-[#1e293b] border-t border-slate-800">
              <div className="flex items-center gap-3 bg-[#0f172a] rounded-lg px-4 py-2 border border-slate-700">
                <Paperclip className="w-5 h-5 text-slate-500 cursor-pointer" />
                <input
                  type="text"
                  placeholder="Type your message..."
                  className="bg-transparent border-none focus:ring-0 text-sm flex-1 text-slate-200"
                />
                <button className="p-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Component for Timeline
const TimelineItem = ({
  status,
  title,
  time,
  description,
  last,
}: TimelineItemProps) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div
        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 
        ${
          status === "complete"
            ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/50"
            : status === "current"
              ? "bg-amber-500/20 text-amber-500 border border-amber-500/50"
              : "bg-slate-800 text-slate-600 border border-slate-700"
        }`}
      >
        {status === "complete" ? (
          <CheckCircle2 className="w-4 h-4" />
        ) : status === "current" ? (
          <Clock className="w-4 h-4" />
        ) : (
          <Loader2 className="w-4 h-4" />
        )}
      </div>
      {!last && (
        <div
          className={`w-0.5 h-16 ${status === "complete" ? "bg-emerald-500/30" : "bg-slate-800"}`}
        />
      )}
    </div>
    <div className="pb-8 pt-0.5">
      <div className="flex items-center gap-3">
        <h3
          className={`text-sm font-medium ${status === "pending" ? "text-slate-500" : "text-white"}`}
        >
          {title}
        </h3>
        {status === "current" && (
          <span className="text-[10px] bg-blue-500 text-white px-2 py-0.5 rounded uppercase font-bold">
            Current
          </span>
        )}
      </div>
      {time && <p className="text-slate-500 text-xs mt-1">{time}</p>}
      {description && (
        <p className="text-blue-400 text-xs mt-2 italic">{description}</p>
      )}
    </div>
  </div>
);

// Helper Component for Chat Messages
const ChatMessage = ({ isUser, name, time, message }: ChatMessageProps) => (
  <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}>
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 
      ${isUser ? "bg-amber-500/10 text-amber-500 border border-amber-500/30" : "bg-blue-500/10 text-blue-500 border border-blue-500/30"}`}
    >
      <User className="w-4 h-4" />
    </div>
    <div className={`max-w-[80%] ${isUser ? "text-right" : "text-left"}`}>
      <p className="text-white text-xs font-semibold mb-1">{name}</p>
      <div
        className={`p-3 rounded-lg text-sm leading-relaxed ${isUser ? "bg-blue-500/20 text-blue-100 rounded-tr-none" : "bg-slate-800 text-slate-300 rounded-tl-none border border-slate-700"}`}
      >
        {message}
      </div>
      <p className="text-[10px] text-slate-500 mt-2">{time}</p>
    </div>
  </div>
);

export default OrderDetailsPage;
