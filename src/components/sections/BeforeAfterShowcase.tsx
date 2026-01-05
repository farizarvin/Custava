"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const showcaseData = [
    {
        id: 1,
        before: "Default Roblox noob look",
        after: "Sleek cyberpunk aesthetic",
    },
    {
        id: 2,
        before: "Basic starter outfit",
        after: "Premium streetwear drip",
    },
    {
        id: 3,
        before: "Plain avatar style",
        after: "Elite VIP presence",
    },
];

export default function BeforeAfterShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="container-section" style={{ padding: "5rem 1rem", background: "white" }}>
            <div className="container-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                    <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "1rem" }}>Transformasi Glow-Up Avatar Kamu</h2>
                    <p style={{ color: "#6B7280", fontSize: "1.125rem" }}>Dari basic jadi W Rizz dalam sekejap</p>
                </motion.div>

                <div className="grid-showcase">
                    {showcaseData.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            onHoverStart={() => setActiveIndex(index)}
                            style={{ cursor: "pointer" }}
                        >
                            <div style={{
                                background: "linear-gradient(to bottom right, #f3f4f6, white)",
                                borderRadius: "1rem",
                                padding: "1.5rem",
                                boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                                border: "1px solid rgba(0,0,0,0.05)",
                                overflow: "hidden",
                            }}>
                                {/* Before State */}
                                <div style={{ marginBottom: "1.5rem" }}>
                                    <div style={{
                                        background: "#e5e7eb",
                                        borderRadius: "0.75rem",
                                        height: "8rem",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: "0.75rem",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}>
                                        <span style={{ color: "#6B7280", fontWeight: 700, fontSize: "1.125rem" }}>BEFORE</span>
                                    </div>
                                    <p style={{ color: "#6B7280", textAlign: "center", fontSize: "0.875rem" }}>{item.before}</p>
                                </div>

                                {/* Arrow */}
                                <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem" }}>
                                    <motion.div
                                        animate={{ y: [0, 5, 0] }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                        style={{ color: "#9CA3AF", fontSize: "1.5rem" }}
                                    >
                                        ↓
                                    </motion.div>
                                </div>

                                {/* After State */}
                                <div>
                                    <div style={{
                                        background: "black",
                                        borderRadius: "0.75rem",
                                        height: "8rem",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: "0.75rem",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}>
                                        <span style={{ color: "white", fontWeight: 700, fontSize: "1.125rem" }}>AFTER</span>
                                    </div>
                                    <p style={{ textAlign: "center", fontWeight: 500, fontSize: "0.875rem" }}>{item.after}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
