"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Pricing", href: "/pricing" },
        { label: "Order", href: "/order" },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                transition: "all 0.3s ease",
                background: isScrolled ? "rgba(255,255,255,0.9)" : "transparent",
                backdropFilter: isScrolled ? "blur(12px)" : "none",
                boxShadow: isScrolled ? "0 4px 20px rgba(0,0,0,0.05)" : "none",
                borderBottom: isScrolled ? "1px solid rgba(0,0,0,0.05)" : "none",
            }}
        >
            <div style={{
                maxWidth: "80rem",
                margin: "0 auto",
                padding: "1rem",
            }}>
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}>
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <motion.div whileHover={{ scale: 1.05 }} style={{ cursor: "pointer" }}>
                            <span style={{ fontSize: "1.5rem", fontWeight: 900, color: "black" }}>CUSTAVA</span>
                        </motion.div>
                    </Link>

                    {/* Desktop Menu */}
                    <div style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="desktop-menu">
                        {navItems.map((item) => (
                            <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                                <motion.span
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{ color: "#374151", cursor: "pointer" }}
                                >
                                    {item.label}
                                </motion.span>
                            </Link>
                        ))}
                        <Link href="/order" style={{ textDecoration: "none" }}>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                style={{
                                    padding: "0.5rem 1.5rem",
                                    background: "black",
                                    color: "white",
                                    borderRadius: "0.5rem",
                                    border: "none",
                                    cursor: "pointer",
                                    fontWeight: 500,
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                }}
                            >
                                ORDER Rp10k
                            </motion.button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="mobile-menu-btn"
                        style={{
                            padding: "0.5rem",
                            background: "transparent",
                            border: "none",
                            cursor: "pointer",
                            display: "none",
                        }}
                    >
                        {isMobileMenuOpen ? (
                            <X style={{ width: "1.5rem", height: "1.5rem" }} />
                        ) : (
                            <Menu style={{ width: "1.5rem", height: "1.5rem" }} />
                        )}
                    </motion.button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-menu"
                        style={{
                            marginTop: "1rem",
                            paddingTop: "1rem",
                            borderTop: "1px solid #e5e7eb",
                            display: "none",
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                            {navItems.map((item) => (
                                <Link key={item.href} href={item.href} style={{ textDecoration: "none" }}>
                                    <span
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        style={{ color: "#374151", display: "block", padding: "0.5rem 0" }}
                                    >
                                        {item.label}
                                    </span>
                                </Link>
                            ))}
                            <Link href="/order" style={{ textDecoration: "none" }}>
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem 1.5rem",
                                        background: "black",
                                        color: "white",
                                        borderRadius: "0.5rem",
                                        border: "none",
                                        cursor: "pointer",
                                        fontWeight: 500,
                                        textAlign: "center",
                                    }}
                                >
                                    ORDER Rp10k
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </div>

            <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
          .mobile-menu {
            display: block !important;
          }
        }
      `}</style>
        </motion.nav>
    );
}
