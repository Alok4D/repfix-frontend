/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ArrowRight, MessageSquare, Send, ShieldCheck, ShieldAlert, BarChart, FileText, ExternalLink, Info, CheckCircle2, AlertCircle, Loader2, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useChatMutation, useReviewActionMutation } from "@/lib/feature/ai/aiApi";
import { useSaveReputationWorkflowMutation } from "@/lib/feature/reputation/reputationApi";
import { FinalReportModal } from "@/components/reputation/FinalReportModal";
import { toast } from "sonner";

type ChatItem = {
  id: string;
  role: "user" | "assistant" | "system";
  text: string;
  showActionCard?: boolean;
  platforms?: string[];
};

const initialThread = [
  { id: "thread-1", label: "Reputation Analyze" },
  { id: "thread-2", label: "New chat" },
];

const assistantMessages: ChatItem[] = [
  {
    id: "system-1",
    role: "system",
    text: "Type your relevancy keyword",
  },
  {
    id: "assistant-1",
    role: "assistant",
    text: "Here your review content\nMultiple customers have come forward with complaints about the company’s handling of service disputes, raising questions about their commitment to customer satisfaction...\nURL: administrative fee...",
    showActionCard: true,
  },
];

const assistantReply: ChatItem = {
  id: "assistant-reply",
  role: "assistant",
  text: "Here your review content\nMultiple customers have come forward with complaints about the company’s handling of service disputes, raising questions about their commitment to customer satisfaction...\nURL: administrative fee...",
  showActionCard: true,
};

const createMessageId = () => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

export default function Page() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  const [started, setStarted] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [isAssistantTyping, setIsAssistantTyping] = useState(false);
  const [threadId, setThreadId] = useState<string>("");

  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;
  const [chat] = useChatMutation();

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewPayload, setReviewPayload] = useState<any>(null);

  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [finalReportData, setFinalReportData] = useState<any>(null);
  const [reviewAction, { isLoading: isReviewing }] = useReviewActionMutation();
  const [saveWorkflow, { isLoading: isSaving }] = useSaveReputationWorkflowMutation();
  const [completeWorkflowData, setCompleteWorkflowData] = useState<any>(null);

  useEffect(() => {
    if (!started) return;

    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, started]);

  const focusComposer = () => {
    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  const startFreshChat = () => {
    if (replyTimerRef.current) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }

    setStarted(false);
    setMessages([]);
    setIsAssistantTyping(false);
    setDraft("");
    setThreadId("");
    setCompleteWorkflowData(null);
    focusComposer();
  };

  const handleSubmit = async (overrideValue?: any) => {
    const value = (typeof overrideValue === "string" ? overrideValue : draft).trim();
    if (!value) {
      focusComposer();
      return;
    }

    // Removed strict user check to allow guest teaser scans
    // if (!user?.id) {
    //   toast.error("User not found. Please log in again.");
    //   return;
    // }

    setStarted(true);
    setIsAssistantTyping(true);

    // Add user message
    const userMsg: ChatItem = { id: createMessageId(), role: "user", text: value };
    setMessages((prev) => [...prev, userMsg]);
    setDraft("");
    focusComposer();

    try {
      // Format input if it's a list of platforms for the API
      let apiInput = value;
      const availablePlatforms = ["facebook", "instagram", "linkedin", "youtube", "github", "personal_website"];
      const potentialPlatforms = value.split(",").map(p => p.trim().toLowerCase().replace(/\s+/g, "_"));
      const isValidPlatformList = potentialPlatforms.length > 0 && potentialPlatforms.every(p => availablePlatforms.includes(p));

      if (isValidPlatformList) {
        apiInput = `['${potentialPlatforms.join("','")}']`;
      }

      const response = await chat({
        user_id: user?.id || "guest", // Use guest fallback for teaser
        thread_id: threadId,
        user_input: apiInput,
      }).unwrap();

      if (response.status === "success") {
        const data = response.data;

        // Update thread ID
        if (data.thread_id) {
          setThreadId(data.thread_id);
        }

        // Add assistant message
        const assistantMsg: ChatItem = {
          id: createMessageId(),
          role: "assistant",
          text: data.next_question || data.message,
          platforms: data.available_platforms,
          showActionCard: data.is_complete,
        };

        setMessages((prev) => [...prev, assistantMsg]);

        // Trigger review modal if needed
        if (data.review_payload?.ready_for_review) {
          setReviewPayload(data.review_payload);
          setIsReviewModalOpen(true);
        }
      }
    } catch (error: any) {
      console.error("Chat API failed:", error);
      toast.error("Failed to get response from AI. Please try again.");
    } finally {
      setIsAssistantTyping(false);
    }
  };

  const handleSaveReport = async () => {
    if (!completeWorkflowData) return;

    try {
      await saveWorkflow(completeWorkflowData).unwrap();
      toast.success("Report saved successfully!");
      router.push("/user-dashboard/reputation-reports");
    } catch (error: any) {
      console.error("Save report failed:", error);
      toast.error(error?.data?.message || "Failed to save report");
    }
  };

  const handleNewChat = () => {
    startFreshChat();
  };

  const handleOrderRemoval = () => {
    router.push("/user-dashboard/reputation-analyze/payment-confirmation");
  };

  return (
    <div className="h-[calc(100vh-8rem)] w-full overflow-hidden text-slate-200 font-sans">
      <div className="flex h-full min-h-0 overflow-hidden bg-[#111827]">
        {/* ThreadRail was here */}


        <main className="relative flex-1 flex h-full min-h-0 flex-col overflow-hidden bg-[#161d2f] px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6">
          {started ? (
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[24px] bg-[#161d2f]">
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-3 custom-scrollbar">
                <div
                  className="mx-auto flex w-full flex-col gap-8 pb-6 sm:pb-8"
                  style={{ maxWidth: 820 }}
                >
                  {messages.map((item) => (
                    <ChatBubble
                      key={item.id}
                      item={item}
                      onOrderRemovalClick={handleOrderRemoval}
                      onPlatformSelect={(platform) => {
                        setDraft((prev) => {
                          const trimmedPrev = prev.trim();
                          if (!trimmedPrev) return platform;
                          if (trimmedPrev.toLowerCase().includes(platform.toLowerCase())) return prev;
                          return `${trimmedPrev}, ${platform}`;
                        });
                        focusComposer();
                      }}
                    />
                  ))}

                  {isAssistantTyping && <TypingIndicator />}
                  <div ref={endRef} className="h-px w-full" />
                </div>
              </div>

              <div className="mt-auto shrink-0 border-t border-slate-800/80 bg-[#161d2f] pt-4 pb-4">
                <Composer
                  inputRef={inputRef}
                  draft={draft}
                  setDraft={setDraft}
                  onSubmit={handleSubmit}
                  onNewChat={handleNewChat}
                />
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center rounded-[24px] bg-[#161d2f] text-center px-4">
              <div className="max-w-2xl w-full space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold tracking-tight text-white">
                    Reputation <span className="text-blue-500">Analyze</span> with AI
                  </h1>
                  <p className="text-slate-400 text-sm max-w-lg mx-auto font-normal">
                    Deep dive into your online presence across all major platforms with our advanced AI scanner.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 pt-6 pb-12">
                  {[
                    "This is Reptix.ai. We analyze your online reputation from public posts.",
                    "Scan my Facebook and Instagram profiles",
                    "How safe is my LinkedIn reputation?"
                  ].map((text, i) => (
                    <span
                      key={i}
                      onClick={() => {
                        setDraft(text);
                        focusComposer();
                      }}
                      className="rounded-xl border border-slate-700 bg-[#1d2737] px-4 py-3 text-xs md:text-sm text-slate-300 cursor-pointer hover:bg-slate-700 hover:text-white hover:border-blue-500 transition-all active:scale-95 shadow-lg"
                    >
                      {text}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto w-full border-t border-slate-800/80 bg-[#161d2f] pt-6 pb-6">
                <Composer
                  inputRef={inputRef}
                  draft={draft}
                  setDraft={setDraft}
                  onSubmit={handleSubmit}
                  onNewChat={handleNewChat}
                />
              </div>
            </div>
          )}
        </main>
      </div>

      <ProfileReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        payload={reviewPayload}
        isLoading={isReviewing}
        onConfirm={async (updatedProfiles) => {
          // Allow guest users (user.id might be undefined)
          if (!threadId) return;

          try {
            const response = await reviewAction({
              user_id: user?.id || "guest",
              thread_id: threadId,
              collected_profiles: updatedProfiles,
            }).unwrap();

            if (response.status === "success") {
              setCompleteWorkflowData(response.data);
              const report = JSON.parse(response.data.final_report);
              setFinalReportData(report);
              setIsReviewModalOpen(false);
              setIsReportModalOpen(true);
              toast.success("Final report generated successfully!");
            }
          } catch (error) {
            console.error("Review action failed:", error);
            toast.error("Failed to generate final report. Please try again.");
          }
        }}
      />

      <FinalReportModal
        isOpen={isReportModalOpen}
        onClose={() => {
          setIsReportModalOpen(false);
          setFinalReportData(null);
          setCompleteWorkflowData(null);
          startFreshChat();
        }}
        report={finalReportData}
        onSave={handleSaveReport}
        isSaving={isSaving}
        isLocked={!user} // Lock if not logged in
        onUnlock={() => {
          router.push("/login"); // Redirect to login to unlock
          toast.info("Please log in to unlock your full reputation report.");
        }}
      />
    </div>
  );
}

function ChatBubble({
  item,
  onOrderRemovalClick,
  onPlatformSelect,
}: {
  item: ChatItem;
  onOrderRemovalClick: () => void;
  onPlatformSelect: (platform: string) => void;
}) {
  if (item.role === "system") {
    return (
      <div className="w-fit rounded-lg border border-slate-500 px-6 py-2.5 text-[11px] text-slate-200">
        {item.text}
      </div>
    );
  }

  if (item.role === "user") {
    return (
      <div className="flex w-full justify-end">
        <div
          className="rounded-2xl rounded-tr-none bg-[#3da2ff] px-4 py-3 text-sm leading-relaxed text-white shadow-[0_4px_15px_rgba(61,162,255,0.2)]"
          style={{ maxWidth: 520 }}
        >
          {item.text}
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full rounded-2xl border border-slate-500/50 bg-[#1a2231] px-4 py-4 text-sm leading-relaxed text-slate-200 shadow-[0_4px_15px_rgba(0,0,0,0.1)]"
      style={{ maxWidth: 520 }}
    >
      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300">
        {item.text}
      </p>

      {item.showActionCard && (
        <button
          type="button"
          onClick={onOrderRemovalClick}
          className="mt-3 inline-flex w-fit items-center rounded-lg bg-[#3da2ff] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#49a9ff] active:scale-95"
        >
          Order Removal <ArrowRight className="ml-2 h-3.5 w-3.5" />
        </button>
      )}

      {item.platforms && item.platforms.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.platforms.map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => onPlatformSelect(platform)}
              className="rounded-lg border border-sidebar-primary/30 bg-sidebar-primary/10 px-3 py-1.5 text-[10px] font-bold text-white hover:bg-sidebar-primary/20 transition-all active:scale-95"
            >
              {platform.charAt(0).toUpperCase() + platform.slice(1).replace("_", " ")}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="w-full" style={{ maxWidth: 520 }}>
      <div className="flex justify-start">
        <div className="rounded-full border border-slate-500/70 bg-transparent px-4 py-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse [animation-delay:0ms]" />
            <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse [animation-delay:150ms]" />
            <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse [animation-delay:300ms]" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Composer({
  inputRef,
  draft,
  setDraft,
  onSubmit,
  onNewChat,
}: {
  inputRef: React.RefObject<HTMLInputElement | null>;
  draft: string;
  setDraft: (value: string) => void;
  onSubmit: () => void;
  onNewChat: () => void;
}) {
  return (
    <div className="px-4 sm:px-0">
      <div
        className="mx-auto w-full rounded-full border border-slate-700 bg-[#1d2737] px-4 py-2"
        style={{ maxWidth: 720 }}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onNewChat}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1220] text-sky-500"
            aria-label="Start new chat"
          >
            <MessageSquare className="h-3.5 w-3.5" />
          </button>
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onSubmit();
              }
            }}
            placeholder="Enter analyze name"
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={onSubmit}
            className="flex h-6 w-6 items-center justify-center rounded-full text-sky-500 transition-colors hover:bg-sky-500/10 hover:text-sky-400"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}



function ProfileReviewModal({
  isOpen,
  onClose,
  payload,
  isLoading,
  onConfirm,
}: {
  isOpen: boolean;
  onClose: () => void;
  payload: any;
  isLoading: boolean;
  onConfirm: (data: any) => void;
}) {
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    if (payload?.collected_profiles) {
      setProfiles(payload.collected_profiles);
    }
  }, [payload]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#161d2f] border border-white/10 rounded-[32px] w-full max-w-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden"
        >
          {/* Decorative Glow */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/20 rounded-full blur-[80px]" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-[80px]" />

          <div className="p-8 relative z-10">
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">
              Review Collected Profiles
            </h2>
            <p className="text-slate-400 text-sm mb-8 font-medium leading-relaxed">
              We&apos;ve found the following profiles. Please review and edit the details if necessary before we proceed with the deep AI analysis.
            </p>

            <div className="space-y-4 max-h-100 overflow-y-auto pr-2 custom-scrollbar scroll-smooth">
              {profiles.map((profile: any, index: number) => (
                <div
                  key={index}
                  className="bg-[#1f293d]/40 border border-white/5 rounded-2xl p-5 space-y-5 hover:border-white/10 transition-colors group"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 ml-1">
                        Platform
                      </label>
                      <input
                        disabled
                        value={profile.platform}
                        onChange={(e) => {
                          const newProfiles = [...profiles];
                          newProfiles[index] = {
                            ...profile,
                            platform: e.target.value,
                          };
                          setProfiles(newProfiles);
                        }}
                        className="bg-[#0b1220]/60 border  border-white/5 rounded-xl px-4 py-3 w-full text-sm text-slate-200 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 ml-1">
                        Username
                      </label>
                      <input
                        value={profile.username}
                        onChange={(e) => {
                          const newProfiles = [...profiles];
                          newProfiles[index] = {
                            ...profile,
                            username: e.target.value,
                          };
                          setProfiles(newProfiles);
                        }}
                        className="bg-[#0b1220]/60 border border-white/5 rounded-xl px-4 py-3 w-full text-sm text-slate-200 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 ml-1">
                      Full Profile URL
                    </label>
                    <input
                      value={profile.url}
                      onChange={(e) => {
                        const newProfiles = [...profiles];
                        newProfiles[index] = {
                          ...profile,
                          url: e.target.value,
                        };
                        setProfiles(newProfiles);
                      }}
                      className="bg-[#0b1220]/60 border border-white/5 rounded-xl px-4 py-3 w-full text-sm text-slate-200 outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-10">
              <button
                onClick={onClose}
                className="flex-1 h-12 rounded-md border border-white/10 hover:bg-white/5 text-slate-300 font-bold text-sm transition-all active:scale-[0.98]"
              >
                Cancel
              </button>
              <button
                onClick={() => onConfirm(profiles)}
                disabled={isLoading}
                className="flex-1 h-12 rounded-md bg-[#3da2ff] hover:bg-[#3da2ff]/90 disabled:bg-[#3da2ff]/60 text-white font-medium text-sm shadow-[0_10px_20px_-5px_rgba(61,162,255,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                {isLoading && <Loader className="w-4 h-4 animate-spin" />}
                <span>{isLoading ? "Analyzing..." : "AI Analysis"}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
