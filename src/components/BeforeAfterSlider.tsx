"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface BeforeAfterSliderProps {
    className?: string;
    
}

export default function BeforeAfterSlider({ className = "" }: BeforeAfterSliderProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={`flex items-center justify-center gap-4 md:gap-8 ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Before Avatar */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
            >
                <motion.div
                    animate={{
                        scale: isHovered ? 0.95 : 1,
                        opacity: isHovered ? 0.7 : 1
                    }}
                    className="relative w-36 h-36 md:w-48 md:h-48 rounded-2xl overflow-hidden border-4 border-gray-300 bg-gradient-to-br from-gray-200 to-gray-100 shadow-smoky"
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl md:text-7xl grayscale opacity-60">🤖</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 py-2 bg-gray-800/90 text-white text-center font-bold text-sm">
                        BEFORE
                    </div>
                </motion.div>

                {/* Sad indicator */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute -top-3 -right-3 w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center text-xl shadow-lg"
                >
                    😐
                </motion.div>
            </motion.div>

            {/* Arrow Animation */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="flex flex-col items-center gap-2"
            >
                <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-black"
                >
                    <ArrowRight size={32} strokeWidth={3} />
                </motion.div>
                <span className="text-xs font-bold text-gray-500">GLOW UP</span>
            </motion.div>

            {/* After Avatar */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative"
            >
                <motion.div
                    animate={{
                        scale: isHovered ? 1.05 : 1,
                        boxShadow: isHovered
                            ? "0 0 40px rgba(0,0,0,0.3), 0 0 80px rgba(0,0,0,0.1)"
                            : "0 20px 60px -15px rgba(0, 0, 0, 0.15)"
                    }}
                    className="relative w-36 h-36 md:w-48 md:h-48 rounded-2xl overflow-hidden border-4 border-black bg-gradient-to-br from-white to-gray-50 shadow-smoky-lg"
                >
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl md:text-7xl">✨</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 py-2 bg-black text-white text-center font-black text-sm tracking-wide">
                        AFTER
                    </div>

                    {/* Glow effect */}
                    <motion.div
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent"
                    />
                </motion.div>

                {/* Fire indicator */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ delay: 0.6, rotate: { duration: 0.5, repeat: Infinity, repeatDelay: 2 } }}
                    className="absolute -top-3 -right-3 w-10 h-10 bg-black rounded-full flex items-center justify-center text-xl shadow-lg"
                >
                    🔥
                </motion.div>
            </motion.div>
        </div>
    );
}
