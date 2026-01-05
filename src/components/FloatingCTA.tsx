"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FloatingCTA() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="fixed bottom-8 right-8 z-50 hidden md:block"
        >
            <Link href="/order">
                <motion.button
                    whileHover={{ scale: 1.1, rotate: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-4 bg-black text-white font-black text-lg rounded-full shadow-2xl shadow-black/30 hover:shadow-black/50 transition-shadow"
                    style={{
                        animation: "pulse-glow 2s ease-in-out infinite",
                    }}
                >
                    💰 Rp10k Only
                </motion.button>
            </Link>
        </motion.div>
    );
}
