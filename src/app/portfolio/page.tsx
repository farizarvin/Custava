import { Metadata } from "next";
import PortfolioCard from "@/components/PortfolioCard";
import { portfolioData } from "@/data/portfolio";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Portfolio - CUSTAVA Jasa Styling Avatar Roblox",
    description: "Lihat portfolio hasil styling avatar Roblox dari CUSTAVA. Bukti nyata glow up dari biasa jadi W Rizz!",
};

export default function PortfolioPage() {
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
                        Portfolio <span style={{ background: "linear-gradient(135deg, #000000 0%, #4B5563 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Glow Up</span> 🔥
                    </h1>
                    <p style={{ fontSize: "1.125rem", color: "#6B7280", maxWidth: "42rem", margin: "0 auto" }}>
                        Bukti nyata hasil kerja tim stylist CUSTAVA. Semua real, no cap!
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: "2rem 1.5rem" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "2rem" }}>
                    {[
                        { value: "500+", label: "Orders Completed" },
                        { value: "4.9/5", label: "Customer Rating" },
                        { value: "12", label: "Style Options" },
                    ].map((stat) => (
                        <div key={stat.label} style={{ textAlign: "center" }}>
                            <p style={{ fontSize: "2.25rem", fontWeight: 900, color: "black" }}>{stat.value}</p>
                            <p style={{ color: "#6B7280" }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Gallery */}
            <section style={{ padding: "4rem 1.5rem" }}>
                <div style={{ maxWidth: "80rem", margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
                        {portfolioData.map((item, index) => (
                            <PortfolioCard
                                key={item.id}
                                style={item.style}
                                budget={item.budget}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: "4rem 1.5rem", background: "black", color: "white" }}>
                <div style={{ maxWidth: "56rem", margin: "0 auto", textAlign: "center" }}>
                    <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 900, marginBottom: "1rem" }}>
                        Mau Avatar Lo Kayak Gini? 🔥
                    </h2>
                    <p style={{ color: "#9CA3AF", marginBottom: "2rem" }}>
                        Gas order sekarang! Mulai dari Rp10k aja.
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
