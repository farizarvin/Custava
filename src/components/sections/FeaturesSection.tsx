"use client";

import { motion } from "framer-motion";
import { Sparkles, CircleCheck, Palette, Zap } from "lucide-react";

const features = [
    {
        icon: Sparkles,
        title: "Slider Budget",
        description: "Tentuin budget sesuai kantong, tetap dapet hasil maksimal",
        color: "#9CA3AF",
    },
    {
        icon: CircleCheck,
        title: "Terima Beres",
        description: "Tinggal kasih akses, kita yang urus semuanya sampai selesai",
        color: "#6B7280",
    },
    {
        icon: Palette,
        title: "Manual Curated",
        description: "Bukan bot! Setiap styling dipilih manual sama expert stylist",
        color: "#9CA3AF",
    },
    {
        icon: Zap,
        title: "W Rizz Guaranteed",
        description: "Dijamin avatar kamu bakal jadi pusat perhatian di lobby",
        color: "#6B7280",
    },
];

export default function FeaturesSection() {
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
                    <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "1rem" }}>Kenapa Pilih CUSTAVA?</h2>
                    <p style={{ color: "#6B7280", fontSize: "1.125rem" }}>Service terbaik untuk avatar Roblox kamu</p>
                </motion.div>

                <div className="grid-features">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8, scale: 1.02 }}
                                style={{
                                    background: "white",
                                    borderRadius: "1rem",
                                    padding: "1.5rem",
                                    boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                                    border: "1px solid rgba(0,0,0,0.05)",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                <motion.div
                                    initial={{ scale: 1 }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    style={{
                                        width: "3rem",
                                        height: "3rem",
                                        borderRadius: "0.75rem",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: "1rem",
                                        backgroundColor: `${feature.color}20`,
                                    }}
                                >
                                    <Icon style={{ width: "1.5rem", height: "1.5rem", color: feature.color }} />
                                </motion.div>
                                <h3 style={{ fontSize: "1.125rem", fontWeight: 700, marginBottom: "0.5rem" }}>{feature.title}</h3>
                                <p style={{ color: "#6B7280", fontSize: "0.875rem" }}>{feature.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
