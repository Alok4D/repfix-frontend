"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Paperclip, Search, Send, X, Loader2, Clock, User } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import ChatBubble from "./ChatBubble";
import SidebarItem from "./SidebarItem";
import { useGetConversationsQuery, useGetChatMessagesQuery, TConversation, TMessage, chatApi } from "@/lib/feature/chat/chatApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { io, Socket } from "socket.io-client";
import { useDispatch } from "react-redux";

const SupportInbox: React.FC = () => {
  const dispatch = useDispatch();
  const [search, setSearch] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("All");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [inputMsg, setInputMsg] = useState("");
  const [messages, setMessages] = useState<TMessage[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: userData } = useGetMeQuery(undefined);
  const currentUser = userData?.data;

  const { data: convsData, isLoading: isConvsLoading } = useGetConversationsQuery();
  const conversations = convsData?.data || [];

  const { data: historyData, isLoading: isHistoryLoading } = useGetChatMessagesQuery(selectedTicketId || "", {
    skip: !selectedTicketId
  });

  useEffect(() => {
    if (historyData?.data) {
      setMessages(historyData.data);
    }
  }, [historyData]);

  // Socket connection
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) return;

    const socketUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") || "http://206.162.244.134:8321";
    const socket = io(socketUrl, {
      auth: { token },
      transports: ["polling", "websocket"]
    });

    socketRef.current = socket;

    socket.on("new_message", (message: TMessage) => {
      if (message.conversationId === selectedTicketId) {
        setMessages((prev) => {
          // 1. If we already have this exact ID, ignore
          if (prev.find(m => m.id === message.id)) return prev;

          // 2. If it's from me, look for an optimistic counterpart to replace
          if (message.senderId === currentUser?.id) {
            const optimisticIndex = prev.findLastIndex(m => 
                m.senderId === currentUser?.id && 
                m.id.startsWith("temp-") && 
                m.content === message.content
            );
            
            if (optimisticIndex !== -1) {
                const newMessages = [...prev];
                newMessages[optimisticIndex] = message; // Replace with real one from server
                return newMessages;
            }
          }

          return [...prev, message];
        });
      }

      const convExists = conversations.some(c => c.id === message.conversationId);
      if (!convExists) {
        dispatch(chatApi.util.invalidateTags(["Chat"]));
      }
    });

    if (selectedTicketId) {
      socket.emit("join_conversation", { conversationId: selectedTicketId });
      socket.emit("mark_read", { conversationId: selectedTicketId });
    }

    return () => {
      socket.disconnect();
    };
  }, [selectedTicketId, conversations.length, currentUser?.id]);

  const selectedTicket = useMemo(
    () => conversations.find((t) => t.id === selectedTicketId),
    [selectedTicketId, conversations],
  );

  const filteredTickets = useMemo(() => {
    return conversations.filter((ticket) => {
      const participantName = ticket.otherParticipant?.name || "User";
      const matchesSearch =
        participantName.toLowerCase().includes(search.toLowerCase()) ||
        (ticket.orderId && ticket.orderId.includes(search.toLowerCase()));
      
      // In real data we don't have status/tag easily available for tabs yet,
      // so we just support "All" for now or filter by order type
      const matchesTab = activeTab === "All" || (ticket.order?.status === activeTab.toUpperCase());
      
      return matchesSearch && matchesTab;
    });
  }, [search, activeTab, conversations]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedTicketId]);

  const handleSendMessage = () => {
    if (!inputMsg.trim() || !selectedTicketId || !socketRef.current) return;

    const content = inputMsg.trim();
    const tempId = `temp-${Date.now()}`;

    // Optimistic update
    const optimisticMsg: TMessage = {
        id: tempId,
        conversationId: selectedTicketId,
        senderId: currentUser?.id || "",
        content: content,
        createdAt: new Date().toISOString(),
        sender: {
            id: currentUser?.id || "",
            name: currentUser?.name || "Admin",
            profilePicture: currentUser?.profilePicture
        }
    };
    setMessages((prev) => [...prev, optimisticMsg]);

    socketRef.current.emit("send_message", {
      conversationId: selectedTicketId,
      content: content
    });

    setInputMsg("");
  };

  return (
    <div className="h-full flex flex-col p-4 lg:p-0">
      <header className="mb-4 lg:mb-8">
        <h1 className="text-3xl font-semibold text-white tracking-tight">
          Support Inbox
        </h1>
        <p className="text-gray-400 mt-1 text-sm font-medium opacity-80">
          All user support messages in one place
        </p>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start h-[calc(100vh-200px)] xl:h-[calc(100vh-250px)]">
        {/* Left Sidebar */}
        <aside className={`${selectedTicketId ? 'hidden xl:flex' : 'flex'} xl:col-span-4 bg-white/5 rounded-xl border border-white/5 flex-col overflow-hidden shadow-xl h-full min-h-0`}>
          <div className="p-5 space-y-5 shrink-0">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-[#319EF6] transition-colors" />
              <Input
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-11 h-12 bg-white/5 border-[#319EF666] rounded-xl text-gray-300 placeholder:text-gray-500 focus-visible:ring-1 focus-visible:ring-[#319EF6] focus-visible:ring-offset-0 outline-none transition-all"
              />
            </div>

            <div className="flex gap-2">
              {["All", "Pending", "Completed"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`h-9 rounded-full px-5 text-xs font-bold transition-all border border-[#319EF6] cursor-pointer ${
                    activeTab === tab
                      ? "bg-[#319EF6] text-white shadow-lg shadow-blue-500/20"
                      : "bg-transparent text-white hover:bg-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <ScrollArea className="flex-1 overflow-y-auto">
            <div className="flex flex-col">
              {isConvsLoading ? (
                <div className="flex flex-col items-center justify-center p-12 space-y-4">
                   <Loader2 className="animate-spin text-blue-500" size={24} />
                   <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Loading Chats...</p>
                </div>
              ) : filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    onClick={() => setSelectedTicketId(ticket.id)}
                  >
                    <SidebarItem
                      orderId={ticket.order?.orderId}
                      name={ticket.otherParticipant?.name || "User"}
                      time={new Date(ticket.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      tag={ticket.order?.serviceName || "General"}
                      status={ticket.order?.status || "Open"}
                      lastMsg={ticket.lastMessage || "No messages yet"}
                      active={ticket.id === selectedTicketId}
                    />
                  </div>
                ))
              ) : (
                <div className="p-10 text-center opacity-40">
                  <Search size={32} className="mx-auto mb-4 text-slate-600" />
                  <p className="text-sm font-medium">No conversations found</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>

        {/* Right Chat */}
        <main className={`${!selectedTicketId ? 'hidden xl:flex' : 'flex'} xl:col-span-8 bg-white/5 border border-[#319EF666] rounded-xl flex-col overflow-hidden h-full min-h-0`}>
          {selectedTicket ? (
            <>
              <div className="p-4 xl:p-6 border-b border-white/5 shrink-0 bg-white/2">
                <div className="flex items-center gap-4">
                  {/* Mobile Back Button */}
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="xl:hidden text-gray-400 hover:text-white"
                    onClick={() => setSelectedTicketId(null)}
                  >
                    <X size={20} />
                  </Button>

                  <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-full border border-[#319EF6]/20 overflow-hidden bg-[#319EF6]/5 flex items-center justify-center shrink-0">
                    {selectedTicket.otherParticipant?.profilePicture ? (
                      <img src={selectedTicket.otherParticipant.profilePicture} className="w-full h-full object-cover" />
                    ) : (
                      <User className="text-[#319EF6]" size={20} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg xl:text-xl font-bold text-white tracking-tight truncate">
                      {selectedTicket.otherParticipant?.name || "User"}
                    </h2>
                    <p className="text-[10px] xl:text-xs text-gray-400 mt-1 font-medium flex items-center gap-2 truncate">
                      <span className="flex h-1 w-1 xl:h-1.5 xl:w-1.5 rounded-full bg-emerald-500 shrink-0" />
                      {selectedTicket.order?.serviceName || "General Support"} 
                    </p>
                  </div>
                </div>
              </div>

              <ScrollArea className="flex-1 min-h-0 p-8">
                <div className="space-y-8 pb-4">
                  {isHistoryLoading ? (
                    <div className="h-full flex flex-col items-center justify-center p-20">
                      <Loader2 className="animate-spin text-[#319EF6] mb-2" />
                      <p className="text-xs font-bold text-gray-600 uppercase tracking-widest">Loading history...</p>
                    </div>
                  ) : messages.length > 0 ? (
                    messages.map((m) => (
                      <ChatBubble
                        key={m.id}
                        sender={m.sender?.name || "User"}
                        time={new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        message={m.content}
                        isMe={m.senderId === currentUser?.id}
                      />
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center p-20 text-center opacity-40">
                      <Clock size={40} className="mb-4 text-gray-600" />
                      <p className="text-sm font-medium text-white">No messages yet</p>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              <div className="p-5 shrink-0 border-t border-white/5 bg-white/1">
                <div className="flex items-center gap-4">
                  <Button
                    variant="ghost"
                    className="p-2 text-gray-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <Paperclip className="w-5 h-5" />
                  </Button>
                  <div className="flex-1 relative">
                    <Input
                      value={inputMsg}
                      onChange={(e) => setInputMsg(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                      placeholder="Type your message..."
                      className="h-12 bg-white/5 border-[#319EF666] rounded-xl px-5 focus-visible:ring-1 focus-visible:ring-[#319EF6] focus-visible:ring-offset-0"
                    />
                  </div>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMsg.trim()}
                    className="bg-[#319EF6] hover:bg-[#319EF6]/90 h-11 w-11 p-0 rounded-xl transition-all shadow-lg shadow-blue-500/20"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 opacity-40">
              <div className="w-16 h-16 bg-white/3 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                <Search className="text-gray-500" size={24} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">No Conversation Selected</h2>
              <p className="text-gray-400 text-sm max-w-[320px]">
                Select a user from the sidebar to view messages or respond to support requests.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SupportInbox;
