"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const portfolioItems = [
    {
        id: 1,
        style: "Cyberpunk Elite",
        budget: "50k",
        tags: ["Neon", "Futuristic", "Premium"],
    },
    {
        id: 2,
        style: "Streetwear King",
        budget: "30k",
        tags: ["Hypebeast", "Urban", "Fresh"],
    },
    {
        id: 3,
        style: "Aesthetic Dreamy",
        budget: "25k",
        tags: ["Pastel", "Soft", "Cute"],
    },
    {
        id: 4,
        style: "Dark Academia",
        budget: "35k",
        tags: ["Classy", "Vintage", "Elegant"],
    },
    {
        id: 5,
        style: "Y2K Vibe",
        budget: "40k",
        tags: ["Retro", "Colorful", "Bold"],
    },
    {
        id: 6,
        style: "Minimalist Clean",
        budget: "20k",
        tags: ["Simple", "Modern", "Sleek"],
    },
];

export default function PortfolioCarousel() {
    return (
        <div className="w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                spaceBetween={24}
                slidesPerView={1}
                pagination={{ clickable: true }}
                navigation
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
                className="portfolio-swiper !overflow-visible"
            >
                {portfolioItems.map((item, index) => (
                    <SwiperSlide key={item.id}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className="group pb-2"
                        >
                            <div className="bg-gradient-to-br from-gray-100 to-white rounded-2xl p-6 shadow-lg shadow-black/5 border border-gray-200 hover:border-gray-300 transition-all duration-300 h-80">
                                {/* Image placeholder */}
                                <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl h-40 mb-4 overflow-hidden relative">
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent opacity-0 group-hover:opacity-100"
                                        transition={{ duration: 0.3 }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-white/80 text-sm font-medium">Portfolio #{item.id}</span>
                                    </div>
                                </div>

                                {/* Info */}
                                <h3 className="text-lg font-bold mb-2">{item.style}</h3>
                                <p className="text-gray-600 mb-3 text-sm">Budget: Rp {item.budget}</p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {item.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 bg-gray-100 rounded-full text-gray-700 text-xs font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>{`
        .portfolio-swiper {
          padding-bottom: 50px;
          padding-left: 4px;
          padding-right: 4px;
        }
        .portfolio-swiper .swiper-pagination-bullet {
          background: #9CA3AF;
          opacity: 0.5;
        }
        .portfolio-swiper .swiper-pagination-bullet-active {
          background: #000000;
          opacity: 1;
        }
        .portfolio-swiper .swiper-button-next,
        .portfolio-swiper .swiper-button-prev {
          color: #000000;
          background: white;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .portfolio-swiper .swiper-button-next:after,
        .portfolio-swiper .swiper-button-prev:after {
          font-size: 16px;
          font-weight: bold;
        }
      `}</style>
        </div>
    );
}
