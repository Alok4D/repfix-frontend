"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import DeleteModal from "./_components/DeleteModal";
import Profile from "./_components/Profile";

export default function SettingsPage() {
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    return (
        <div className="space-y-8 relative">
            <div>
                <h1 className="text-2xl font-bold text-white">Account Settings</h1>
                <p className="text-gray-400 text-sm mt-1">Manage security, notifications, and preferences</p>
            </div>


            {/* Tab Content */}
            <div className="mt-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key="profile"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Profile onRequestDelete={() => setIsDeleteModalOpen(true)} />
                    </motion.div>
                </AnimatePresence>
            </div>

            <DeleteModal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
            />
        </div>
    );
}
