"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";

const features = [
    "Konsultasi style gratis",
    "Manual curated by expert",
    "Unlimited revisi",
    "Fast response 24/7",
    "Setup langsung ke akun",
    "Garansi kepuasan 100%",
];

export default function PricingSection() {
    return (
        <section className="container-section" style={{ padding: "5rem 1rem", background: "linear-gradient(to bottom right, #f3f4f6, #ffffff)" }}>
            <div className="container-content">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                    <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "1rem" }}>Harga Super Terjangkau</h2>
                    <p style={{ color: "#6B7280", fontSize: "1.125rem" }}>Styling premium tanpa bikin dompet nangis</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="container-narrow"
                >
                    <div style={{
                        background: "white",
                        borderRadius: "1.5rem",
                        padding: "2rem",
                        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                        border: "2px solid black",
                        position: "relative",
                        overflow: "hidden",
                    }}>
                        {/* Decorative element */}
                        <motion.div
                            style={{
                                position: "absolute",
                                top: 0,
                                right: 0,
                                width: "10rem",
                                height: "10rem",
                                background: "linear-gradient(to bottom right, #e5e7eb, transparent)",
                                borderRadius: "50%",
                                marginRight: "-5rem",
                                marginTop: "-5rem",
                            }}
                            animate={{
                                scale: [1, 1.1, 1],
                                opacity: [0.3, 0.5, 0.3],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        />

                        <div style={{ position: "relative", zIndex: 10 }}>
                            {/* Badge */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                style={{ marginBottom: "1.5rem" }}
                            >
                                <span style={{
                                    display: "inline-block",
                                    padding: "0.5rem 1rem",
                                    background: "black",
                                    color: "white",
                                    borderRadius: "9999px",
                                    fontSize: "0.875rem",
                                    fontWeight: 700,
                                }}>
                                    🔥 Most Popular
                                </span>
                            </motion.div>

                            {/* Price */}
                            <div style={{ marginBottom: "2rem" }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.5rem" }}>
                                    <span style={{ color: "#9CA3AF", textDecoration: "line-through", fontSize: "1.125rem" }}>Rp 25.000</span>
                                    <span style={{
                                        padding: "0.25rem 0.5rem",
                                        background: "#fee2e2",
                                        color: "#dc2626",
                                        borderRadius: "0.25rem",
                                        fontSize: "0.875rem",
                                        fontWeight: 700,
                                    }}>
                                        -60%
                                    </span>
                                </div>
                                <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem" }}>
                                    <span style={{ fontSize: "3rem", fontWeight: 900 }}>Rp 10k</span>
                                    <span style={{ color: "#6B7280" }}>/styling</span>
                                </div>
                            </div>

                            {/* Features */}
                            <div style={{ marginBottom: "2rem" }}>
                                {features.map((feature, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}
                                    >
                                        <div style={{
                                            width: "1.25rem",
                                            height: "1.25rem",
                                            borderRadius: "50%",
                                            background: "black",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}>
                                            <Check style={{ width: "0.75rem", height: "0.75rem", color: "white" }} />
                                        </div>
                                        <span style={{ color: "#374151" }}>{feature}</span>
                                    </motion.div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <Link href="/order" style={{ display: "block" }}>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        width: "100%",
                                        background: "black",
                                        color: "white",
                                        padding: "1rem",
                                        borderRadius: "0.75rem",
                                        border: "none",
                                        cursor: "pointer",
                                        fontWeight: 700,
                                        fontSize: "1.125rem",
                                        boxShadow: "0 10px 30px -5px rgba(0,0,0,0.2)",
                                    }}
                                >
                                    Order Sekarang
                                </motion.button>
                            </Link>

                            <p style={{ textAlign: "center", color: "#9CA3AF", marginTop: "1rem", fontSize: "0.875rem" }}>
                                💯 Sudah 500+ avatar ter-styling
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
