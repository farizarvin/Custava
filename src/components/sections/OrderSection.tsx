"use client";

import { motion } from "framer-motion";
import OrderForm from "../OrderForm";

export default function OrderSection() {
    return (
        <section id="order-form" className="container-section" style={{ padding: "5rem 1rem", background: "white" }}>
            <div className="container-form">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: "center", marginBottom: "3rem" }}
                >
                    <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "1rem" }}>Mulai Transformasi Avatar Kamu</h2>
                    <p style={{ color: "#6B7280", fontSize: "1.125rem" }}>
                        Isi form di bawah dan tim kami akan segera menghubungi kamu
                    </p>
                </motion.div>

                <OrderForm />
            </div>
        </section>
    );
}
