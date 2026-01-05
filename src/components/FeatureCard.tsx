"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    index: number;
}

export default function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group p-8 bg-white rounded-2xl border border-black/5 shadow-smoky hover:shadow-smoky-lg transition-all duration-300"
        >
            <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-gray-100 to-white flex items-center justify-center border border-black/5 group-hover:border-black/10 transition-colors">
                <Icon className="w-7 h-7 text-gray-700 group-hover:text-black transition-colors" />
            </div>

            <h3 className="text-xl font-bold text-black mb-3">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{description}</p>
        </motion.div>
    );
}
