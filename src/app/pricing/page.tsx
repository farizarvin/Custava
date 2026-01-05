import { Metadata } from "next";
import { Check, Zap, Crown, Shield, Clock, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Pricing - CUSTAVA Jasa Styling Avatar Roblox",
    description: "Harga jasa styling avatar Roblox CUSTAVA mulai dari Rp10k. Lihat detail paket dan add-ons!",
};

const packages = [
    {
        name: "Basic",
        price: "Rp10k",
        description: "Perfect buat yang mau styling simple tapi tetap keren",
        features: [
            "Konsultasi style via DM",
            "3 pilihan item recommendation",
            "1x revisi",
            "Selesai dalam 24 jam",
        ],
        highlight: false,
    },
    {
        name: "Pro",
        price: "Rp20k",
        description: "Buat yang mau full makeover dengan items premium",
        features: [
            "Semua fitur Basic",
            "5 pilihan item recommendation",
            "Items limiteds included",
            "2x revisi",
            "Selesai dalam 12 jam",
            "Priority response",
        ],
        highlight: true,
    },
    {
        name: "Ultimate",
        price: "Rp50k",
        description: "Full experience dengan semua benefit maksimal",
        features: [
            "Semua fitur Pro",
            "10 pilihan item recommendation",
            "Premium & rare items",
            "Unlimited revisi",
            "Selesai dalam 6 jam",
            "VIP support 24/7",
            "Style guide PDF",
        ],
        highlight: false,
    },
];

const addons = [
    { icon: Crown, name: "Premium Items", price: "+Rp10k", desc: "Termasuk items limiteds & premium" },
    { icon: Zap, name: "Express Delivery", price: "+Rp5k", desc: "Selesai dalam 6 jam" },
    { icon: Sparkles, name: "Extra Revision", price: "+Rp3k", desc: "Tambahan 1x revisi" },
];

const guarantees = [
    { icon: Shield, title: "100% Aman", desc: "Kita cuma styling, bukan minta password" },
    { icon: Clock, title: "On-Time Delivery", desc: "Telat? Revisi gratis!" },
    { icon: Check, title: "Satisfaction Guarantee", desc: "Gak puas? Money back!" },
];

export default function PricingPage() {
    return (
        <>
            {/* Hero */}
            <section style={{
                paddingTop: "8rem",
                paddingBottom: "4rem",
                paddingLeft: "1.5rem",
                paddingRight: "1.5rem",
                background: "linear-gradient(to bottom, #f9fafb, #ffffff)",
            }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
                    <h1 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 900, color: "black", marginBottom: "1rem" }}>
                        Pricing <span style={{ background: "linear-gradient(135deg, #000000 0%, #4B5563 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Plans</span> 💰
                    </h1>
                    <p style={{ fontSize: "1.125rem", color: "#6B7280", maxWidth: "42rem", margin: "0 auto" }}>
                        Pilih paket yang sesuai budget. Semua include hasil yang W Rizz!
                    </p>
                </div>
            </section>

            {/* Pricing Cards */}
            <section style={{ padding: "4rem 1.5rem" }}>
                <div style={{ maxWidth: "72rem", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
                    {packages.map((pkg) => (
                        <div
                            key={pkg.name}
                            style={{
                                position: "relative",
                                padding: "2rem",
                                borderRadius: "1.5rem",
                                border: pkg.highlight ? "2px solid black" : "2px solid #e5e7eb",
                                background: "white",
                                boxShadow: pkg.highlight ? "0 20px 60px -15px rgba(0,0,0,0.15)" : "0 10px 40px -10px rgba(0,0,0,0.1)",
                                transform: pkg.highlight ? "scale(1.05)" : "scale(1)",
                            }}
                        >
                            {pkg.highlight && (
                                <div style={{
                                    position: "absolute",
                                    top: "-1rem",
                                    left: "50%",
                                    transform: "translateX(-50%)",
                                }}>
                                    <span style={{
                                        padding: "0.5rem 1rem",
                                        background: "black",
                                        color: "white",
                                        fontSize: "0.875rem",
                                        fontWeight: 700,
                                        borderRadius: "9999px",
                                    }}>
                                        MOST POPULAR ⭐
                                    </span>
                                </div>
                            )}

                            <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "black", marginBottom: "0.5rem" }}>{pkg.name}</h3>
                            <p style={{ color: "#6B7280", fontSize: "0.875rem", marginBottom: "1rem" }}>{pkg.description}</p>
                            <p style={{ fontSize: "3rem", fontWeight: 900, color: "black", marginBottom: "1.5rem" }}>{pkg.price}</p>

                            <ul style={{ marginBottom: "2rem" }}>
                                {pkg.features.map((feature) => (
                                    <li key={feature} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                                        <div style={{
                                            width: "1.25rem",
                                            height: "1.25rem",
                                            background: "#dcfce7",
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            flexShrink: 0,
                                        }}>
                                            <Check style={{ width: "0.75rem", height: "0.75rem", color: "#16a34a" }} />
                                        </div>
                                        <span style={{ color: "#374151" }}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="/order"
                                style={{
                                    display: "block",
                                    width: "100%",
                                    padding: "1rem",
                                    textAlign: "center",
                                    fontWeight: 700,
                                    borderRadius: "9999px",
                                    textDecoration: "none",
                                    background: pkg.highlight ? "black" : "#f3f4f6",
                                    color: pkg.highlight ? "white" : "black",
                                }}
                            >
                                Pilih {pkg.name}
                            </a>
                        </div>
                    ))}
                </div>
            </section>

            {/* Add-ons */}
            <section style={{ padding: "4rem 1.5rem", background: "#f9fafb" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: 700, textAlign: "center", marginBottom: "3rem" }}>Add-ons ➕</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
                        {addons.map((addon) => (
                            <div key={addon.name} style={{
                                padding: "1.5rem",
                                background: "white",
                                borderRadius: "1rem",
                                border: "1px solid rgba(0,0,0,0.1)",
                                boxShadow: "0 10px 40px -10px rgba(0,0,0,0.1)",
                                textAlign: "center",
                            }}>
                                <addon.icon style={{ width: "2.5rem", height: "2.5rem", margin: "0 auto 1rem", color: "#374151" }} />
                                <h3 style={{ fontWeight: 700, color: "black", marginBottom: "0.25rem" }}>{addon.name}</h3>
                                <p style={{ fontSize: "1.5rem", fontWeight: 900, color: "black", marginBottom: "0.5rem" }}>{addon.price}</p>
                                <p style={{ fontSize: "0.875rem", color: "#6B7280" }}>{addon.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Guarantees */}
            <section style={{ padding: "4rem 1.5rem" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto" }}>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: 700, textAlign: "center", marginBottom: "3rem" }}>Our Guarantee 🛡️</h2>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
                        {guarantees.map((item) => (
                            <div key={item.title} style={{ textAlign: "center" }}>
                                <div style={{
                                    width: "4rem",
                                    height: "4rem",
                                    margin: "0 auto 1rem",
                                    background: "black",
                                    color: "white",
                                    borderRadius: "1rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>
                                    <item.icon style={{ width: "2rem", height: "2rem" }} />
                                </div>
                                <h3 style={{ fontWeight: 700, color: "black", marginBottom: "0.5rem" }}>{item.title}</h3>
                                <p style={{ color: "#6B7280" }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: "4rem 1.5rem", background: "black", color: "white" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
                    <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 900, marginBottom: "1rem" }}>
                        Ready to Glow Up? 🔥
                    </h2>
                    <p style={{ color: "#9CA3AF", marginBottom: "2rem" }}>
                        Jangan tunda lagi! Avatar keren cuma Rp10k.
                    </p>
                    <a
                        href="/order"
                        style={{
                            display: "inline-block",
                            padding: "1.25rem 3rem",
                            background: "white",
                            color: "black",
                            fontWeight: 700,
                            fontSize: "1.125rem",
                            borderRadius: "9999px",
                            textDecoration: "none",
                        }}
                    >
                        ORDER SEKARANG 🚀
                    </a>
                </div>
            </section>

            <Footer />
        </>
    );
}
