"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trash2, AlertTriangle, Loader2, Loader } from "lucide-react";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
  title?: string;
  message?: string;
}

/**
 * DeleteConfirmationModal component
 * A premium, themed confirmation dialog for destructive actions.
 */
export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
  title = "Delete Report?",
  message = "This action cannot be undone. All data associated with this analysis will be permanently removed from our secure servers.",
}: DeleteConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#0b1220] border border-white/10 rounded-md w-full max-w-md p-10 relative overflow-hidden shadow-xl"
        >
          {/* Decorative Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-red-500/10 rounded-full blur-[60px]" />
          
          <div className="relative z-10 flex flex-col items-center text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-lg shadow-red-500/5">
                <AlertTriangle className="h-10 w-10 text-red-500" />
            </div>

            <div className="space-y-2">
                <h3 className="text-2xl font-medium text-white uppercase tracking-tighter">{title}</h3>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                    {message}
                </p>
            </div>

            <div className="flex flex-col w-full gap-3 pt-4">
                <button
                    onClick={onConfirm}
                    disabled={isLoading}
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-md text-sm tracking-[0.2em] transition-all active:scale-95 shadow-lg shadow-red-500/20 flex items-center justify-center gap-2"
                >
                    {isLoading ? <Loader className="h-4 w-4 animate-spin text-white" /> : <Trash2 size={16} />}
                    Confirm Deletion
                </button>
                <button
                    onClick={onClose}
                    disabled={isLoading}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-md font-bold text-sm tracking-[0.2em] transition-all active:scale-95 border border-slate-700"
                >
                    Keep Report
                </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
