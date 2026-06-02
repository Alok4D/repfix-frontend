"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Loader } from "lucide-react";

interface DeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useDeleteMyAccountMutation, useGetMeQuery, useLogoutMutation } from "@/lib/feature/auth/authApi";
import { Loader2 } from "lucide-react";
import Cookies from "js-cookie";

export default function DeleteModal({ isOpen, onClose }: DeleteModalProps) {
    const [confirmEmail, setConfirmEmail] = useState("");
    const router = useRouter();
    const { data: me, isLoading: isMeLoading } = useGetMeQuery(undefined);
    const [deleteAccount, { isLoading: isDeleting }] = useDeleteMyAccountMutation();
    const [logout] = useLogoutMutation();

    const userEmail = me?.data?.email || "";

    useEffect(() => {
        if (userEmail) {
            setConfirmEmail(userEmail);
        }
    }, [userEmail]);

    const handleDelete = async () => {
        if (confirmEmail === userEmail && me?.data?.id) {
            try {
                await deleteAccount(me.data.id).unwrap();
                toast.success("Account deleted successfully");
                await logout(undefined).unwrap();
                
                // 1. Clear LocalStorage
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
                localStorage.removeItem("user");
                
                // 2. Clear Cookies for Middleware
                Cookies.remove("accessToken", { path: '/' });
                
                // 3. Force hard refresh and redirect to home
                // This clears all Redux state and prevents ghost profiles
                onClose();
                window.location.href = "/";
            } catch (error: any) {
                toast.error(error?.data?.message || "Failed to delete account");
            }
        }
    };
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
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
                            <h3 className="text-2xl font-medium text-white mb-2">Delete Account</h3>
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
                                        placeholder={isMeLoading ? "Loading..." : `eg., ${userEmail}`}
                                        disabled={isMeLoading}
                                        value={confirmEmail}
                                        onChange={(e) => setConfirmEmail(e.target.value)}
                                        className="w-full bg-[#0B0F1A] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500/50 transition-colors disabled:opacity-50"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-2">
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-3 border border-white/5 text-gray-400 rounded-md font-medium text-sm hover:bg-white/5 transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        disabled={confirmEmail !== userEmail || isDeleting}
                                        className={`px-6 py-3 bg-[#319EF6] text-white rounded-md font-medium text-sm transition-all flex items-center justify-center gap-2 ${confirmEmail === userEmail && !isDeleting ? "hover:bg-[#319EF6]/90" : "opacity-50 cursor-not-allowed"
                                            }`}
                                    >
                                        {isDeleting ? (
                                            <>
                                                <Loader className="h-4 w-4 animate-spin" />
                                                Deleting...
                                            </>
                                        ) : (
                                            "Delete Account"
                                        )}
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