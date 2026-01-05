"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { useState } from "react";

const orderSchema = z.object({
    username: z.string().min(3, "Username minimal 3 karakter"),
    email: z.string().email("Email tidak valid"),
    robloxUsername: z.string().min(3, "Username Roblox minimal 3 karakter"),
    stylePreference: z.string().min(10, "Deskripsikan style yang kamu mau minimal 10 karakter"),
    whatsapp: z.string().min(10, "Nomor WhatsApp tidak valid"),
});

type OrderFormData = z.infer<typeof orderSchema>;

export default function OrderForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [budget, setBudget] = useState(10000);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<OrderFormData>({
        resolver: zodResolver(orderSchema),
    });

    const onSubmit = (data: OrderFormData) => {
        console.log("Order data:", { ...data, budget });
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            reset();
        }, 3000);
    };

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(value);
    };

    const inputStyle: React.CSSProperties = {
        width: "100%",
        padding: "0.75rem 1rem",
        backgroundColor: "#ffffff",
        border: "1px solid #d1d5db",
        borderRadius: "0.75rem",
        fontSize: "1rem",
        outline: "none",
        transition: "all 0.2s ease",
    };

    const labelStyle: React.CSSProperties = {
        display: "block",
        marginBottom: "0.5rem",
        fontWeight: 500,
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
                background: "linear-gradient(to bottom right, #f3f4f6, #ffffff)",
                borderRadius: "1rem",
                padding: "2rem",
                boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                border: "1px solid rgba(0,0,0,0.05)",
            }}
        >
            {isSubmitted ? (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    style={{ textAlign: "center", padding: "3rem 0" }}
                >
                    <div style={{
                        width: "5rem",
                        height: "5rem",
                        background: "black",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 1.5rem",
                    }}>
                        <span style={{ fontSize: "2rem", color: "white" }}>✓</span>
                    </div>
                    <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Order Berhasil Dikirim!</h3>
                    <p style={{ color: "#6B7280" }}>
                        Tim kami akan menghubungi kamu via WhatsApp dalam 1x24 jam
                    </p>
                </motion.div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)}>
                    {/* Nama Kamu */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="username" style={labelStyle}>Nama Kamu</label>
                        <input
                            {...register("username")}
                            id="username"
                            type="text"
                            style={inputStyle}
                            placeholder="Masukkan nama kamu"
                        />
                        {errors.username && (
                            <p style={{ color: "#dc2626", marginTop: "0.25rem", fontSize: "0.875rem" }}>{errors.username.message}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="email" style={labelStyle}>Email</label>
                        <input
                            {...register("email")}
                            id="email"
                            type="email"
                            style={inputStyle}
                            placeholder="email@example.com"
                        />
                        {errors.email && (
                            <p style={{ color: "#dc2626", marginTop: "0.25rem", fontSize: "0.875rem" }}>{errors.email.message}</p>
                        )}
                    </div>

                    {/* Username Roblox */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="robloxUsername" style={labelStyle}>Username Roblox</label>
                        <input
                            {...register("robloxUsername")}
                            id="robloxUsername"
                            type="text"
                            style={inputStyle}
                            placeholder="RobloxUsername123"
                        />
                        {errors.robloxUsername && (
                            <p style={{ color: "#dc2626", marginTop: "0.25rem", fontSize: "0.875rem" }}>{errors.robloxUsername.message}</p>
                        )}
                    </div>

                    {/* WhatsApp */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="whatsapp" style={labelStyle}>Nomor WhatsApp</label>
                        <input
                            {...register("whatsapp")}
                            id="whatsapp"
                            type="tel"
                            style={inputStyle}
                            placeholder="08123456789"
                        />
                        {errors.whatsapp && (
                            <p style={{ color: "#dc2626", marginTop: "0.25rem", fontSize: "0.875rem" }}>{errors.whatsapp.message}</p>
                        )}
                    </div>

                    {/* Budget Slider */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="budget" style={labelStyle}>
                            Budget: <span style={{ fontWeight: 700 }}>{formatRupiah(budget)}</span>
                        </label>
                        <input
                            type="range"
                            id="budget"
                            min="10000"
                            max="100000"
                            step="5000"
                            value={budget}
                            onChange={(e) => setBudget(Number(e.target.value))}
                            style={{
                                width: "100%",
                                height: "0.5rem",
                                background: "#e5e7eb",
                                borderRadius: "0.5rem",
                                appearance: "none",
                                cursor: "pointer",
                            }}
                        />
                        <div style={{ display: "flex", justifyContent: "space-between", color: "#9CA3AF", marginTop: "0.25rem", fontSize: "0.875rem" }}>
                            <span>Rp 10k</span>
                            <span>Rp 100k</span>
                        </div>
                    </div>

                    {/* Style Preference */}
                    <div style={{ marginBottom: "1.5rem" }}>
                        <label htmlFor="stylePreference" style={labelStyle}>Style Preference</label>
                        <textarea
                            {...register("stylePreference")}
                            id="stylePreference"
                            rows={4}
                            style={{
                                ...inputStyle,
                                resize: "none",
                            }}
                            placeholder="Ceritain style yang kamu mau... Cyberpunk? Streetwear? Aesthetic? Atau punya referensi tertentu?"
                        />
                        {errors.stylePreference && (
                            <p style={{ color: "#dc2626", marginTop: "0.25rem", fontSize: "0.875rem" }}>{errors.stylePreference.message}</p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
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
                        Submit Order
                    </motion.button>

                    <p style={{ textAlign: "center", color: "#9CA3AF", marginTop: "1rem", fontSize: "0.875rem" }}>
                        🔒 Data kamu aman dan tidak akan dibagikan
                    </p>
                </form>
            )}
        </motion.div>
    );
}
