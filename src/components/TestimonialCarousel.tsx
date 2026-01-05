"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

import { testimonialData } from "@/data/testimonials";

export default function TestimonialCarousel() {
    return (
        <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 3 },
            }}
            className="w-full pb-12"
        >
            {testimonialData.map((testimonial, index) => (
                <SwiperSlide key={testimonial.id}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-6 bg-white rounded-2xl border border-black/5 shadow-smoky h-full"
                    >
                        {/* Quote Icon */}
                        <Quote className="w-8 h-8 text-gray-300 mb-4" />

                        {/* Quote */}
                        <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                            &ldquo;{testimonial.quote}&rdquo;
                        </p>

                        {/* Stars */}
                        <div className="flex gap-1 mb-4">
                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>

                        {/* Author */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center text-lg">
                                {testimonial.name[0]}
                            </div>
                            <div>
                                <p className="font-bold text-black">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.username}</p>
                            </div>
                        </div>

                        {/* Style Tag */}
                        <div className="mt-4">
                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                {testimonial.style}
                            </span>
                        </div>
                    </motion.div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
