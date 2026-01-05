"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface PortfolioCardProps {
    style: string;
    budget: string;
    index: number;
}

export default function PortfolioCard({ style, budget, index }: PortfolioCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -6 }}
            className="group p-4 bg-white rounded-2xl border border-black/5 shadow-smoky hover:shadow-smoky-lg transition-all duration-300"
        >
            {/* Before/After Images */}
            <div className="flex items-center justify-center gap-3 mb-4">
                {/* Before */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 bg-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center text-4xl">
                        🤖
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 py-1 bg-gray-800/80 text-white text-[10px] text-center font-medium">
                        Before
                    </div>
                </div>

                {/* Arrow */}
                <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-gray-400"
                >
                    <ArrowRight size={20} />
                </motion.div>

                {/* After */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-black bg-gradient-to-br from-gray-50 to-white">
                    <div className="absolute inset-0 flex items-center justify-center text-4xl">
                        ✨
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 py-1 bg-black text-white text-[10px] text-center font-bold">
                        After
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="text-center">
                <h4 className="font-bold text-black mb-1">{style}</h4>
                <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium">
                    {budget}
                </span>
            </div>
        </motion.div>
    );
}
