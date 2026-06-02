"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Loader2,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Upload,
  User,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";


interface MessageAttachment {
  name: string;
  type: string;
  url: string;
  size: string;
}

interface SupportMessage {
  id: number;
  sender: string;
  content: string;
  time: string;
  isUser: boolean;
  attachment?: MessageAttachment;
}

import { useGetConversationsQuery, useGetChatMessagesQuery, TConversation, TMessage, chatApi } from "@/lib/feature/chat/chatApi";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { io, Socket } from "socket.io-client";
import { useDispatch } from "react-redux";

const SupportCenter = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All Conversations");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [messages, setMessages] = useState<TMessage[]>([]);
  const socketRef = useRef<Socket | null>(null);

  const { data: userData } = useGetMeQuery(undefined);
  const currentUser = userData?.data;

  const { data: convsData, isLoading: isConvsLoading } = useGetConversationsQuery();
  const conversations = convsData?.data || [];

  const { data: historyData, isLoading: isHistoryLoading } = useGetChatMessagesQuery(selectedId || "", {
    skip: !selectedId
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
      if (message.conversationId === selectedId) {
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
                newMessages[optimisticIndex] = message; // Replace with real one
                return newMessages;
            }
          }

          return [...prev, message];
        });
      }

      // 2. Check if this conversation exists in our list
      const convExists = conversations.some(c => c.id === message.conversationId);
      if (!convExists) {
        console.log("New conversation detected! Invalidating cache...");
        // This will trigger getConversations to re-run
        dispatch(chatApi.util.invalidateTags(["Chat"]));
      }
    });

    if (selectedId) {
      console.log("Joining conversation & marking read:", selectedId);
      socket.emit("join_conversation", { conversationId: selectedId });
      socket.emit("mark_read", { conversationId: selectedId });
    }

    return () => {
      socket.disconnect();
    };
  }, [selectedId, currentUser?.id, conversations.length]);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedId || !socketRef.current) return;

    const content = messageInput.trim();
    const tempId = `temp-${Date.now()}`;

    // Optimistic update
    const optimisticMsg: TMessage = {
        id: tempId,
        conversationId: selectedId,
        senderId: currentUser?.id || "",
        content: content,
        createdAt: new Date().toISOString(),
        sender: {
            id: currentUser?.id || "",
            name: currentUser?.name || "User",
            profilePicture: currentUser?.profilePicture
        }
    };
    setMessages((prev) => [...prev, optimisticMsg]);

    socketRef.current.emit("send_message", {
      conversationId: selectedId,
      content: content
    });

    setMessageInput("");
  };

  const filteredConversations = conversations.filter((chat) => {
    const participantName = chat.otherParticipant?.name || "Support";
    const orderId = chat.orderId || chat.order?.orderId || "";
    const serviceName = chat.order?.serviceName || "";
    
    const searchLower = searchQuery.toLowerCase();
    
    const matchesSearch = 
      participantName.toLowerCase().includes(searchLower) ||
      orderId.toLowerCase().includes(searchLower) ||
      serviceName.toLowerCase().includes(searchLower);
      
    return matchesSearch;
  });

  const categories = [
    "All Conversations",
    "Billing",
    "Wallet",
    "Service Inquiry",
    "Technical",
  ];

  const currentConversation = conversations.find((c) => c.id === selectedId);

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedId]);

  return (
    <div className="text-slate-300 font-sans">
      {/* Header */}
      <div className="w-full flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-white">Support Center</h1>
          <p className="text-slate-400 mt-1">
            Contact our team regarding billing, services, or account issues
          </p>
        </div>

      </div>

      <div className="w-full flex flex-col xl:flex-row gap-8 h-[calc(100vh-180px)] xl:h-[calc(100vh-220px)]">
        {/* Sidebar / Conversation List */}
        <div className={`${selectedId ? 'hidden xl:flex' : 'flex'} w-full xl:w-112.5 bg-[#111827]/40 rounded-3xl border border-white/5 flex-col overflow-hidden backdrop-blur-xl`}>
          <div className="p-6 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                size={16}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations by order Id"
                className="w-full bg-[#0B0F1A]/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-blue-500/50 transition-colors placeholder:text-slate-600 text-white font-medium"
              />
            </div>
            {/* Filter Dropdown */}
            {/* <div className="relative">
              <div
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`w-full bg-[#0B0F1A]/50 border ${isFilterOpen ? "border-blue-500/50" : "border-white/5"} rounded-xl py-3.5 px-4 text-sm flex justify-between items-center cursor-pointer hover:border-white/10 transition-colors shadow-inner`}
              >
                <span
                  className={
                    filterCategory === "All Conversations"
                      ? "text-slate-500"
                      : "text-white font-medium"
                  }
                >
                  {filterCategory}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-slate-500 transition-transform ${isFilterOpen ? "rotate-180" : ""}`}
                />
              </div>

              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-0 right-0 top-full mt-2 bg-[#0F172A] border border-white/10 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden"
                  >
                    {categories.map((cat) => (
                      <div
                        key={cat}
                        onClick={() => {
                          setFilterCategory(cat);
                          setIsFilterOpen(false);
                        }}
                        className={`px-5 py-3 text-sm cursor-pointer transition-colors hover:bg-blue-500/10 hover:text-blue-400 font-medium ${filterCategory === cat ? "bg-blue-500/5 text-blue-500" : "text-slate-400"}`}
                      >
                        {cat}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div> */}
          </div>

          {/* List Scroll Area */}
          <div className="flex-1 overflow-y-auto custom-scrollbar px-2 pb-6">
            {isConvsLoading ? (
              <div className="flex flex-col items-center justify-center p-12 space-y-4">
                 <Loader2 className="animate-spin text-blue-500" size={24} />
                 <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Loading Chats...</p>
              </div>
            ) : filteredConversations.length > 0 ? (
              filteredConversations.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setSelectedId(chat.id)}
                  className={`p-5 rounded-2xl mx-2 mb-2 cursor-pointer transition-all duration-200 group relative border
                                        ${
                                          selectedId === chat.id
                                            ? "bg-blue-500/5 border-blue-500/20 shadow-lg"
                                            : "hover:bg-white/5 border-transparent"
                                        }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3
                      className={`font-semibold transition-colors ${selectedId === chat.id ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                    >
                      {chat.order?.serviceName || "General Support"}
                    </h3>
                  </div>
                  <div className="flex gap-2 mb-3">
                    {chat.orderId && (
                        <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-1 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-400">
                            Order #{chat.orderId}
                        </span>
                    )}
                    <span
                      className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-lg border text-blue-400 border-blue-400/20 bg-blue-400/5 flex items-center gap-1.5`}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
                      Active
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 line-clamp-1 leading-relaxed italic font-medium">
                    {chat.lastMessage || "No messages yet"}
                  </p>
                  <p className="text-[10px] text-slate-600 mt-3 font-semibold flex items-center gap-1.5">
                    <Clock size={10} />
                    {new Date(chat.updatedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>

                  {selectedId === chat.id && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-blue-500 rounded-r-full shadow-[2px_0_12px_rgba(59,130,246,0.6)]" />
                  )}
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center opacity-40">
                <Search size={32} className="mb-4 text-slate-600" />
                <p className="text-sm font-medium">No conversations found</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Content / Chat Window */}
        <div className={`${!selectedId ? 'hidden xl:flex' : 'flex'} flex-1 bg-[#111827]/40 rounded-3xl border border-white/5 flex-col overflow-hidden backdrop-blur-xl`}>
          <AnimatePresence mode="wait">
            {selectedId ? (
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col h-full"
              >
                {/* Chat Header */}
                <div className="p-4 xl:p-6 border-b border-white/5 bg-white/2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       {/* Mobile Back Button */}
                       <button 
                         onClick={() => setSelectedId(null)}
                         className="xl:hidden p-2 text-slate-500 hover:text-white transition-colors"
                       >
                         <X size={20} />
                       </button>

                       <div className="w-10 h-10 rounded-full border border-blue-500/20 overflow-hidden shrink-0">
                          {currentConversation?.otherParticipant?.profilePicture ? (
                             <img src={currentConversation.otherParticipant.profilePicture} className="w-full h-full object-cover" />
                          ) : (
                             <div className="w-full h-full flex items-center justify-center bg-blue-500/10 text-blue-500">
                                <User size={20} />
                             </div>
                          )}
                       </div>
                       <div>
                          <h2 className="text-lg font-semibold text-white mb-0.5">
                            {currentConversation?.order?.serviceName || currentConversation?.otherParticipant?.name || "Support Team"}
                          </h2>
                          <div className="flex items-center gap-2 text-xs text-slate-500 font-bold uppercase tracking-wider">
                            {currentConversation?.orderId && (
                                <span className="text-blue-500">Order #{currentConversation.orderId}</span>
                            )}
                            <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 ml-1" />
                            <span>Online</span>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Messages Area */}
                <div
                  ref={chatContainerRef}
                  className="flex-1 overflow-y-auto p-4 xl:p-8 space-y-8 custom-scrollbar"
                >
                  {isHistoryLoading ? (
                     <div className="h-full flex flex-col items-center justify-center">
                        <Loader2 className="animate-spin text-blue-500 mb-2" />
                        <p className="text-xs font-bold text-slate-600 uppercase tracking-widest">Loading history...</p>
                     </div>
                  ) : messages.length > 0 ? (
                    messages.map((msg) => {
                      const isMe = msg.senderId === currentUser?.id;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                        >
                          <div className="flex items-center gap-2 mb-2">
                            {!isMe && (
                              <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 overflow-hidden">
                                {msg.sender.profilePicture ? <img src={msg.sender.profilePicture} /> : <User size={14} />}
                              </div>
                            )}
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-tighter">
                              {msg.sender.name}
                            </span>
                            {isMe && (
                              <div className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                                <User size={14} />
                              </div>
                            )}
                          </div>
                          <div
                            className={`max-w-[70%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg
                                                      ${
                                                        isMe
                                                          ? "bg-blue-600/20 text-blue-50 border border-blue-500/20 rounded-tr-none"
                                                          : "bg-white/3 text-slate-300 border border-white/10 rounded-tl-none"
                                                      }`}
                          >
                            {msg.content}
                          </div>
                          <span className="text-[10px] text-slate-600 mt-2 font-medium">
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 rounded-3xl bg-white/2 border border-white/5 flex items-center justify-center mb-6 shadow-2xl">
                        <Paperclip size={32} className="text-slate-700" />
                      </div>
                      <h3 className="text-white font-bold mb-2">
                        No messages here yet
                      </h3>
                      <p className="text-sm text-slate-500 max-w-60 leading-relaxed font-medium">
                        Start the conversation by typing a message below.
                      </p>
                    </div>
                  )}
                  <div />
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-white/5 bg-white/1">
                  {selectedFile && (
                    <div className="mb-4 flex items-center gap-3 bg-[#0B0F1A]/80 border border-white/10 rounded-2xl p-3 pl-4 animate-in slide-in-from-bottom-2">
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                        {selectedFile.type.startsWith("image/") ? (
                          <Upload size={18} />
                        ) : (
                          <FileText size={18} />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-bold text-white max-w-75 truncate">
                          {selectedFile.name}
                        </div>
                        <div className="text-[10px] text-slate-500 uppercase font-bold">
                          {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedFile(null)}
                        className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center hover:bg-red-500/20 transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-4 bg-[#0B0F1A]/80 border border-white/10 rounded-2xl p-2 pl-4 shadow-inner">
                    <input
                      type="file"
                      id="chat-file-upload"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setSelectedFile(file);
                      }}
                    />
                    <label
                      htmlFor="chat-file-upload"
                      className="p-2 text-slate-500 hover:text-white transition-colors cursor-pointer"
                    >
                      <Paperclip size={20} />
                    </label>
                    <input
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={(e) =>
                        e.key === "Enter" && handleSendMessage()
                      }
                      placeholder="Type your message..."
                      className="flex-1 bg-transparent border-none py-3 text-sm focus:outline-none text-white placeholder:text-slate-600"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageInput.trim() && !selectedFile}
                      className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-all shadow-lg shadow-blue-500/20"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-12"
              >
                <div className="w-16 h-16 bg-white/3 rounded-2xl flex items-center justify-center mb-10 border border-white/5 shadow-2xl">
                  <Search className="text-slate-500" size={24} />
                </div>
                <h2 className="text-xl font-bold text-white mb-4">
                  No Conversation Selected
                </h2>
                <p className="text-slate-400 text-sm max-w-[320px] leading-relaxed">
                  Select a conversation to view details or start a new request
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SupportCenter;
