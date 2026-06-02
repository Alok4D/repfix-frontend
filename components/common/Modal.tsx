"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    children: ReactNode;
    className?: string;
}

export const Modal = ({
    open,
    onClose,
    title,
    description,
    children,
    className,
}: ModalProps) => {
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/40 backdrop-blur-md backdrop-saturate-150 transition-opacity"
            />

            {/* Modal Box */}
            <div
                className={cn(
                    "relative z-10 w-full max-w-lg bg-[#0b1220] border border-slate-700 rounded-xl shadow-xl p-6 animate-fadeIn",
                    className
                )}
            >
                {/* Header */}
                {(title || description) && (
                    <div className="mb-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-white">{title}</h2>
                            <button
                                onClick={onClose}
                                className="text-slate-400 hover:text-white transition"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        {description && (
                            <p className="text-sm text-slate-400 mt-1">{description}</p>
                        )}
                    </div>
                )}

                {/* Body */}
                <div>{children}</div>
            </div>
        </div>
    );
};
