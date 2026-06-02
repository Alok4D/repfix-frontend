"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle } from "lucide-react";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DeleteModal({ isOpen, onClose }: DeleteModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: 20 }}
                        className="relative w-full max-w-md bg-[#131B2D] border border-white/10 rounded-3xl p-8 shadow-2xl"
                    >
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20">
                                <AlertCircle className="h-8 w-8 text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Delete Account</h3>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                                This action cannot be undone. All your data, orders, and wallet balance will be permanently deleted.
                            </p>

                            <div className="w-full space-y-4">
                                <div className="text-left space-y-1.5">
                                    <label className="text-xs font-medium text-gray-400">
                                        Enter your <span className="text-red-500">email</span> to confirm delete
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="eg., mohammadroulani@gmail.com"
                                        className="w-full bg-[#0B0F1A] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/50 transition-colors"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-3 border border-white/5 text-gray-400 rounded-xl font-medium text-sm hover:bg-white/5 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button className="px-6 py-3 bg-[#319EF6] text-white rounded-xl font-medium text-sm hover:bg-[#319EF6]/90 transition-all">
                                        Delete Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}