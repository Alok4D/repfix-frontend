"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, Paperclip, ImageIcon, FileIcon, X, Download, Loader2 } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Message {
    id: string;
    conversationId: string;
    senderId: string;
    content: string;
    createdAt: string;
    sender: {
        id: string;
        name: string;
        profilePicture?: string;
    };
}

interface SupportChatProps {
    orderId: string;
    targetUserId?: string; // Used by admins to start a chat
    currentUser: {
        id: string;
        name: string;
        role: string;
    };
}

import { useGetChatMessagesQuery, useGetConversationsQuery, useGetConversationByOrderIdQuery, chatApi } from "@/lib/feature/chat/chatApi";
import { useDispatch } from "react-redux";

export function SupportChat({ orderId, targetUserId, currentUser }: SupportChatProps) {
    const dispatch = useDispatch();
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState("");
    const [conversationId, setConversationId] = useState<string | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const socketRef = useRef<Socket | null>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    const conversationIdRef = useRef<string | null>(null);
    const typingTimeoutRef = useRef<any>(null);

    // Sync ref with state
    useEffect(() => {
        conversationIdRef.current = conversationId;
    }, [conversationId]);

    // 1. Fetch conversation for this specific order (Guide Step 2.1)
    const { data: convData, refetch: refetchConv, isFetching: isFetchingConv } = useGetConversationByOrderIdQuery(orderId, {
        skip: !orderId,
        pollingInterval: conversationId ? 0 : 5000,
        refetchOnMountOrArgChange: true
    });
    
    useEffect(() => {
        if (orderId) {
            console.log("Chat component checking history for order:", orderId);
        }
    }, [orderId]);

    useEffect(() => {
        if (convData?.success && convData.data) {
            const found = convData.data;
            if (found.id !== conversationId) {
                console.log("Chat conversation identified successfully:", found.id);
                setConversationId(found.id);
                if (socketRef.current?.connected) {
                    socketRef.current.emit("join_conversation", { conversationId: found.id });
                }
            }
        }
    }, [convData, orderId, conversationId]);

    // Force refetch when orderId changes significantly
    useEffect(() => {
        if (orderId) {
            refetchConv();
        }
    }, [orderId, refetchConv]);

    // 2. Fetch initial message history if conversationId is available (Guide Step 2.3)
    const { data: historyData } = useGetChatMessagesQuery(conversationId || "", {
        skip: !conversationId,
        refetchOnMountOrArgChange: true
    });

    useEffect(() => {
        if (historyData?.data) {
            console.log("Loaded chat history:", historyData.data.length, "messages");
            setMessages(historyData.data);
        }
    }, [historyData]);

    // Socket connection setup (Guide Step 1)
    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        if (!token) {
            console.error("Chat Error: No access token found in localStorage");
            return;
        }

        console.log("Chat Session Debug:", {
            currentUserId: currentUser.id,
            userName: currentUser.name,
            role: currentUser.role,
            orderId: orderId,
            tokenPrefix: token.substring(0, 20) + "..."
        });

        const socketUrl = process.env.NEXT_PUBLIC_API_URL?.replace("/api/v1", "") || "http://206.162.244.134:8321";
        
        const socket = io(socketUrl, {
            auth: {
                token: token 
            },
            transports: ["polling", "websocket"],
            reconnectionAttempts: 5
        });

        socketRef.current = socket;

        socket.on("connect", () => {
            console.log("Socket connected successfully!");
            setIsConnected(true);
            
            if (conversationIdRef.current) {
                socket.emit("join_conversation", { conversationId: conversationIdRef.current });
            }
        });

        socket.on("connect_error", (err) => {
            console.error("Socket connection error details:", {
                message: err.message,
                description: (err as any).description,
                context: (err as any).context
            });
            setIsConnected(false);
        });

        socket.on("joined_conversation", ({ conversationId: id }: { conversationId: string }) => {
            console.log("Successfully joined room confirmed:", id);
        });

        socket.on("disconnect", (reason) => {
            console.warn("Socket disconnected. Reason:", reason);
            setIsConnected(false);
        });

        socket.on("new_message", (message: Message) => {
            console.log("Socket: New message received:", message.content);
            
            setMessages((prev) => {
                // 1. If we already have this exact ID, ignore
                if (prev.find(m => m.id === message.id)) return prev;

                // 2. Handle optimistic replacement
                const optimisticIndex = prev.findLastIndex(m => 
                    m.id.startsWith("temp-") && 
                    m.content === message.content
                );
                
                if (optimisticIndex !== -1) {
                    const newMessages = [...prev];
                    newMessages[optimisticIndex] = message; 
                    return newMessages;
                }

                return [...prev, message];
            });
            
            // If this is a new conversation
            if (!conversationIdRef.current && message.conversationId) {
                console.log("New conversation detected via message:", message.conversationId);
                setConversationId(message.conversationId);
                socket.emit("join_conversation", { conversationId: message.conversationId });
                dispatch(chatApi.util.invalidateTags(["Chat"]));
            }
        });

        // Step 3.3: Global Admin Notifications
        socket.on("admin_new_message", (message: Message) => {
            console.log("Admin Global: New message received", message);
            // Refresh conversation data if it matches this order but we don't have a chat open yet
            if (!conversationIdRef.current) {
                dispatch(chatApi.util.invalidateTags(["Chat"]));
            }
        });

        socket.on("error", (err: any) => {
            console.error("Socket Error Event:", err);
            toast.error(err.message || "An error occurred while sending the message");
        });

        socket.on("typing", ({ userId }: { userId: string }) => {
            if (userId !== currentUser.id) {
                console.log("Typing event received from user:", userId);
                setIsTyping(true);
            }
        });

        socket.on("stop_typing", ({ userId }: { userId: string }) => {
            if (userId !== currentUser.id) setIsTyping(false);
        });

        return () => {
            console.log("Cleaning up socket connection...");
            socket.disconnect();
        };
    }, [currentUser.id]);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    // 4. Mark messages as read when conversation is active
    useEffect(() => {
        if (socketRef.current?.connected && conversationId) {
            socketRef.current.emit("mark_read", { conversationId });
        }
    }, [conversationId, messages.length]);

    const handleSend = () => {
        if (!newMessage.trim() || !socketRef.current || !socketRef.current.connected) {
            console.error("Cannot send message: Socket not connected or empty message");
            return;
        }

        const currentConvId = conversationIdRef.current;
        const tempId = `temp-${Date.now()}`;
        const content = newMessage.trim();

        const payload: any = {
            content: content
        };

        if (currentConvId) {
            payload.conversationId = currentConvId;
        } else {
            payload.orderId = orderId;
        }

        // Optimistic update for instant feedback
        const optimisticMsg: Message = {
            id: tempId,
            conversationId: currentConvId || "",
            senderId: currentUser.id,
            content: content,
            createdAt: new Date().toISOString(),
            sender: {
                id: currentUser.id,
                name: currentUser.name
            }
        };
        setMessages(prev => [...prev, optimisticMsg]);

        console.log("Sending message with payload (Order Based):", payload);
        socketRef.current.emit("send_message", payload);
        setNewMessage("");
        
        if (currentConvId) {
            socketRef.current.emit("stop_typing", { conversationId: currentConvId });
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        } else if (socketRef.current?.connected && conversationId) {
            // As per backend snippet, typing indicators use conversationId
            const typingPayload = { conversationId };

            socketRef.current.emit("typing", typingPayload);
            
            // Debounce stop_typing
            if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
            
            typingTimeoutRef.current = setTimeout(() => {
                socketRef.current?.emit("stop_typing", typingPayload);
            }, 2000);
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#1e293b]/30 border border-slate-800 rounded-xl overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-white/2 flex justify-between items-center">
                <div>
                    <h2 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
                        Order Support Chat
                        {isConnected ? (
                            <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                        ) : (
                            <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        )}
                    </h2>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">
                        Order #{orderId}
                    </p>
                </div>
            </div>

            {/* Messages Area */}
            <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth no-scrollbar"
                style={{ scrollbarWidth: 'none' }}
            >
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 text-center px-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-3">
                            <Loader2 className="h-6 w-6 text-blue-500/50" />
                        </div>
                        <p className="text-xs font-medium">No messages yet.</p>
                        <p className="text-[10px] uppercase tracking-wider mt-1 opacity-60">Send a message to start the conversation.</p>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {messages.map((msg) => {
                        const isMe = msg.senderId === currentUser.id;
                        return (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={cn(
                                    "flex flex-col gap-1",
                                    isMe ? "items-end" : "items-start"
                                )}
                            >
                                <div className={cn(
                                    "flex items-center gap-2 mb-1",
                                    isMe ? "flex-row" : "flex-row-reverse"
                                )}>
                                    <span className="text-[10px] font-bold text-slate-400">
                                        {msg.sender.name}
                                    </span>
                                    <div className={cn(
                                        "w-6 h-6 rounded-full flex items-center justify-center border text-[10px] font-bold",
                                        isMe 
                                            ? "bg-blue-500/20 border-blue-500/50 text-blue-400" 
                                            : "bg-amber-500/20 border-amber-500/50 text-amber-400"
                                    )}>
                                        {msg.sender.profilePicture ? (
                                            <img src={msg.sender.profilePicture} alt="" className="w-full h-full object-cover rounded-full" />
                                        ) : (
                                            <User size={12} />
                                        )}
                                    </div>
                                </div>

                                <div className={cn(
                                    "max-w-[85%] px-3 py-2 rounded-2xl text-[13px] leading-relaxed shadow-sm",
                                    isMe
                                        ? "bg-blue-600/20 border border-blue-500/30 text-slate-100 rounded-tr-none"
                                        : "bg-slate-800 border border-slate-700 text-slate-300 rounded-tl-none"
                                )}>
                                    <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                                </div>
                                <span className="text-[9px] text-slate-600 font-bold uppercase tracking-widest px-1">
                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2 text-slate-500"
                    >
                        <div className="flex gap-1">
                            <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1 h-1 bg-slate-500 rounded-full animate-bounce"></span>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Support is typing...</span>
                    </motion.div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-slate-800 bg-white/2 space-y-3">
                <div className="flex items-center gap-2 bg-[#0b1120]/60 border border-slate-700/80 rounded-xl px-3 py-2 focus-within:border-blue-500/50 transition-all shadow-inner">
                    <button
                        type="button"
                        className="p-1.5 text-slate-500 hover:text-blue-400 transition-colors"
                        title="Attach file"
                    >
                        <Paperclip size={18} />
                    </button>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent text-sm focus:outline-none text-slate-200 placeholder:text-slate-600 py-1"
                    />
                    <button
                        type="button"
                        onClick={handleSend}
                        disabled={!newMessage.trim() || !isConnected}
                        className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:scale-95 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        <Send size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}
