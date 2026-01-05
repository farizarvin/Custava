"use client";

import { motion } from "framer-motion";
import TestimonialCarousel from "../TestimonialCarousel";

export default function TestimonialSection() {
    return (
        <section className="py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
                        Apa Kata <span className="gradient-text">Mereka</span>? 💬
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Testimoni real dari customer yang udah glow up!
                    </p>
                </motion.div>

                {/* Carousel */}
                <TestimonialCarousel />
            </div>
        </section>
    );
}
