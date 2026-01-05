"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PortfolioCarousel from "../PortfolioCarousel";

export default function PortfolioSection() {
    return (
        <section className="container-section" style={{ padding: "5rem 1rem", background: "white" }}>
            <div className="container-content" style={{ maxWidth: "80rem" }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: "center", marginBottom: "4rem" }}
                >
                    <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "1rem" }}>Portfolio Styling Kami</h2>
                    <p style={{ color: "#6B7280", fontSize: "1.125rem" }}>Lihat hasil karya terbaik dari tim CUSTAVA</p>
                </motion.div>

                <div style={{ overflow: "hidden" }}>
                    <PortfolioCarousel />
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: "center", marginTop: "3rem" }}
                >
                    <Link href="/portfolio">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: "1rem 2rem",
                                background: "white",
                                color: "black",
                                fontWeight: 700,
                                borderRadius: "0.75rem",
                                border: "2px solid #d1d5db",
                                cursor: "pointer",
                                transition: "all 0.3s ease",
                            }}
                        >
                            Lihat Semua Portfolio →
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
