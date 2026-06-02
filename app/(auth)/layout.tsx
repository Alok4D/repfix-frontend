"use client"

import { motion } from 'framer-motion'

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-4 font-manrope">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-[480px]"
            >
                {children}
            </motion.div>
        </div>
    )
}
