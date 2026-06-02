"use client";

import { AnimatePresence, motion } from "framer-motion";
import { User } from "lucide-react";
import { useState } from "react";
import DeleteModal from "./_components/DeleteModal";
import Profile from "./_components/Profile";

export default function SettingsPage() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  return (
    <div className="w-full space-y-8 relative">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Profile
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Manage your account information
        </p>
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
