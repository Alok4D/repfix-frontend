"use client";

import Image from "next/image";
import React from "react";

interface Attachment {
  id: string;
  url: string;
  name: string;
  type: string;
}

interface ChatBubbleProps {
  sender: string;
  time: string;
  message: string;
  isMe?: boolean;
  attachments?: Attachment[];
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  sender,
  time,
  message,
  isMe,
  attachments,
}) => (
  <div className={`flex gap-3 ${isMe ? "flex-row-reverse" : "flex-row"}`}>
    <div
      className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold border ${
        isMe
          ? "bg-blue-900/40 border-[#319EF6]/50 text-[#319EF6]"
          : "bg-amber-900/40 border-amber-500/50 text-amber-500"
      }`}
    >
      {sender.charAt(0)}
    </div>
    <div className={`max-w-[75%] ${isMe ? "text-right" : "text-left"}`}>
      <p className="text-[13px] font-semibold text-white mb-2 tracking-tight">
        {sender}
      </p>
      <div
        className={`p-4 rounded-2xl text-[14px] leading-relaxed shadow-sm space-y-3 ${
          isMe
            ? "bg-white/5 text-gray-200 rounded-tr-none border border-white/5"
            : "bg-[#1e293b] text-blue-100 rounded-tl-none border border-white/5"
        }`}
      >
        {message && <p>{message}</p>}

        {attachments && attachments.length > 0 && (
          <div
            className={`flex flex-wrap gap-2 ${isMe ? "justify-end" : "justify-start"}`}
          >
            {attachments.map((file) => (
              <div key={file.id} className="group relative">
                {file.type.startsWith("image/") ? (
                  <div className="relative rounded-lg overflow-hidden border border-white/10 max-w-50">
                    <Image
                      src={file.url}
                      alt={file.name}
                      width={200}
                      height={200}
                      unoptimized
                      className="w-full h-auto"
                    />
                    <a
                      href={file.url}
                      download={file.name}
                      className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs underline"
                    >
                      Download
                    </a>
                  </div>
                ) : (
                  <a
                    href={file.url}
                    download={file.name}
                    className="flex items-center gap-2 p-2 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 text-xs text-blue-400 underline transition-colors"
                  >
                    <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center">
                      <span className="text-[8px] font-bold uppercase">
                        {file.name.split(".").pop()}
                      </span>
                    </div>
                    <span className="truncate max-w-30">{file.name}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="text-[11px] text-gray-500 mt-2 font-medium uppercase tracking-tighter opacity-60">
        {time}
      </p>
    </div>
  </div>
);

export default ChatBubble;
