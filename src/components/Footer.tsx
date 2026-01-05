"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            icon: Instagram,
            label: "Instagram",
            href: "https://instagram.com/custava",
            color: "#E4405F",
        },
        {
            icon: MessageCircle,
            label: "WhatsApp",
            href: "https://wa.me/6281234567890",
            color: "#25D366",
        },
        {
            icon: Mail,
            label: "Email",
            href: "mailto:custava@example.com",
            color: "#6B7280",
        },
    ];

    return (
        <footer style={{
            background: "linear-gradient(to bottom right, #f3f4f6, #ffffff)",
            borderTop: "1px solid #e5e7eb",
            padding: "3rem 1rem",
        }}>
            <div className="container-content">
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "2rem",
                    marginBottom: "2rem",
                }}>
                    {/* Brand */}
                    <div>
                        <h3 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: "1rem" }}>CUSTAVA</h3>
                        <p style={{ color: "#6B7280" }}>
                            Jasa styling avatar Roblox profesional. Transform your avatar, elevate your presence.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontWeight: 700, marginBottom: "1rem" }}>Quick Links</h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                            {[
                                { label: "Home", href: "/" },
                                { label: "Portfolio", href: "/portfolio" },
                                { label: "Pricing", href: "/pricing" },
                                { label: "Order", href: "/order" },
                            ].map((link) => (
                                <li key={link.label} style={{ marginBottom: "0.5rem" }}>
                                    <Link
                                        href={link.href}
                                        style={{ color: "#6B7280", textDecoration: "none" }}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 style={{ fontWeight: 700, marginBottom: "1rem" }}>Connect With Us</h4>
                        <div style={{ display: "flex", gap: "1rem" }}>
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        style={{
                                            width: "2.5rem",
                                            height: "2.5rem",
                                            background: "white",
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                            border: "1px solid #e5e7eb",
                                        }}
                                        title={social.label}
                                    >
                                        <Icon style={{ width: "1.25rem", height: "1.25rem", color: social.color }} />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div style={{
                    paddingTop: "2rem",
                    borderTop: "1px solid #e5e7eb",
                    textAlign: "center",
                }}>
                    <p style={{ color: "#6B7280" }}>
                        © {currentYear} CUSTAVA. All rights reserved. Made with 💜 for Roblox community
                    </p>
                </div>
            </div>
        </footer>
    );
}
