"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import ParticlesBackground from "../ParticlesBackground";

export default function HeroSection() {
    return (
        <section style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
        }}>
            {/* Particles Background */}
            <ParticlesBackground />

            {/* Content */}
            <div style={{
                position: "relative",
                zIndex: 10,
                maxWidth: "64rem",
                margin: "0 auto",
                padding: "0 1rem",
                textAlign: "center",
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            padding: "0.5rem 1rem",
                            background: "rgba(255,255,255,0.8)",
                            backdropFilter: "blur(8px)",
                            borderRadius: "9999px",
                            border: "1px solid #e5e7eb",
                            marginBottom: "2rem",
                            boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                        }}
                    >
                        <Sparkles style={{ width: "1rem", height: "1rem", color: "#6B7280" }} />
                        <span style={{ color: "#374151", fontSize: "0.875rem", fontWeight: 500 }}>Trusted by 500+ Roblox Players</span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", fontWeight: 900, marginBottom: "1.5rem", lineHeight: 1.1 }}
                    >
                        <span style={{ display: "block", marginBottom: "0.5rem" }}>Transform Avatar</span>
                        <span style={{
                            display: "block",
                            background: "linear-gradient(to right, #6B7280, #000000)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                        }}>
                            Jadi W Rizz
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        style={{ fontSize: "clamp(1rem, 3vw, 1.5rem)", color: "#6B7280", marginBottom: "3rem", maxWidth: "42rem", marginLeft: "auto", marginRight: "auto" }}
                    >
                        Jasa styling avatar Roblox profesional. Dari basic noob jadi aesthetic legend cuma <span style={{ color: "black", fontWeight: 700 }}>Rp 10k</span>
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        style={{ display: "flex", flexDirection: "column", gap: "1rem", justifyContent: "center", alignItems: "center" }}
                    >
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
                            <Link href="/order">
                                <motion.button
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: "0.5rem",
                                        padding: "1rem 2rem",
                                        background: "black",
                                        color: "white",
                                        borderRadius: "0.75rem",
                                        border: "none",
                                        cursor: "pointer",
                                        fontWeight: 500,
                                        fontSize: "1rem",
                                        boxShadow: "0 10px 30px -5px rgba(0,0,0,0.2)",
                                    }}
                                >
                                    <span>Mulai Sekarang</span>
                                    <ArrowRight style={{ width: "1.25rem", height: "1.25rem" }} />
                                </motion.button>
                            </Link>

                            <Link href="/portfolio">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        padding: "1rem 2rem",
                                        background: "white",
                                        color: "black",
                                        borderRadius: "0.75rem",
                                        border: "2px solid #d1d5db",
                                        cursor: "pointer",
                                        fontWeight: 500,
                                        fontSize: "1rem",
                                        boxShadow: "0 10px 30px -5px rgba(0,0,0,0.05)",
                                    }}
                                >
                                    Lihat Portfolio
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem" }}
                    >
                        {[
                            { value: "500+", label: "Avatar Styled" },
                            { value: "10k", label: "Starting Price" },
                            { value: "24/7", label: "Fast Response" },
                            { value: "100%", label: "Satisfaction" },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                                style={{ textAlign: "center" }}
                            >
                                <div style={{ fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: 900, marginBottom: "0.25rem" }}>{stat.value}</div>
                                <div style={{ color: "#6B7280", fontSize: "0.875rem" }}>{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
                style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)" }}
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    style={{
                        width: "1.5rem",
                        height: "2.5rem",
                        border: "2px solid #9CA3AF",
                        borderRadius: "9999px",
                        display: "flex",
                        justifyContent: "center",
                        paddingTop: "0.5rem",
                    }}
                >
                    <div style={{ width: "0.25rem", height: "0.5rem", background: "#9CA3AF", borderRadius: "9999px" }} />
                </motion.div>
            </motion.div>
        </section>
    );
}
